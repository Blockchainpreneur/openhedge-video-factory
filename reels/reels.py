#!/usr/bin/env python3
"""Instagram Reels factory (destination = instagram). Extends the YouTube quant-video pipeline without touching it.

State lives ONLY under queue/reels/<job_id>/ (job.json, ledger.jsonl, artifacts). queue/queue.json (YouTube) is read, never written.
Job id = ig_<source_id>_<variant>. Every stage is a checkpoint: it is skipped while its inputs' hash is unchanged, so `run` is
resumable and idempotent. Paid Higgsfield generations go through `hf gate` (budget, retries, existing remote job) and `hf record`
(provider job id saved immediately). Higgsfield runs through its MCP, which only a Claude session can call: the agent stages
(script, storyboard, gen_top, gen_clone) are done by the session following .claude/skills/instagram-reels/SKILL.md.

  reels.py ingest <url> [--first]           # Instagram/other source → queue/reels/sources.json (+ transcript, frames)
  reels.py add <source_id> [--variant a] [--lang es-MX] [--target 15] [--angle ...] [--cta ...]
  reels.py run <job> [--placeholder]        # advance automated stages until an agent stage (or done)
  reels.py status [<job>]                    # one line per job, or the stage table of one job
  reels.py batch --max N [--add K]           # bounded: run up to N jobs (optionally queue K new eligible sources first)
  reels.py storyboard-draft <job>            # scene skeleton from the narration cue markers
  reels.py shots <job>                       # derive shots.json (footage seconds to generate) from the storyboard
  reels.py estimate <job>                    # cost estimate for every paid generation of the job
  reels.py hf gate <job> <shot>              # exit 0 only if a paid submission is allowed right now
  reels.py hf record <job> <shot> --remote-id ID --status S [--est-credits C] [--billed-credits C] [--billed-usd X] [--model M] [--res WxH] [--fps F] [--note ..]
  reels.py hf pending <job>                  # remote jobs that must be checked before any resubmission
  reels.py hf attach <job> <shot> <file>     # register the downloaded footage for a shot
  reels.py reset <job> <stage>               # rerun from a stage (e.g. after a code fix); never discards paid footage
  reels.py approve <job>                     # the user's review step (after watching the MP4); publishing stays manual
"""
import argparse, contextlib, datetime, fcntl, hashlib, importlib.util, json, math, os, pathlib, re, shutil, subprocess, sys, time

ROOT = pathlib.Path(__file__).resolve().parent.parent
CFG_PATH = pathlib.Path(os.environ.get("REELS_CONFIG", ROOT / "reels" / "config.json"))
JOBS = pathlib.Path(os.environ.get("REELS_JOBS_DIR", ROOT / "queue" / "reels"))
YT_QUEUE = ROOT / "queue" / "queue.json"
ITEMS = ROOT / "queue" / "items"
IG_QUEUE = JOBS / "sources.json"      # Instagram (or any non-YouTube) sources: a queue of their own, never mixed into queue.json
IG_SRC = JOBS / "_sources"
STAGES = ["source", "script", "voice", "storyboard", "sound", "gen_top", "gen_clone", "compose", "qc", "package"]
AGENT = {"script", "storyboard", "gen_top", "gen_clone"}
SCENES = ROOT / "remotion" / "src" / "reels" / "scenes"   # upper panels rendered by code, <job>.tsx registered in index.ts
ACTIVE = {"submitted", "queued", "in_progress", "processing", "completed"}
LEAD, TAIL = 0.3, 1.2          # voice starts at 0.3 s; reel ends 1.2 s after the last word (same plan as sound.py: 0.3 + dur + 0.5 + 0.7)
WPS = {"es": 2.3, "en": 2.6}   # spoken words/s after the house +7 % speed (used only to pre-check scripts)
ACT = "01_reel"


def cfg():
    return json.loads(CFG_PATH.read_text())


def now():
    return datetime.datetime.now().isoformat(timespec="seconds")


def jdir(job):
    return JOBS / job


def load(job):
    p = jdir(job) / "job.json"
    if not p.exists(): sys.exit(f"no such job: {job}")
    return json.loads(p.read_text())


def save(J):
    p = jdir(J["id"]) / "job.json"; tmp = p.with_suffix(".tmp")
    tmp.write_text(json.dumps(J, ensure_ascii=False, indent=1)); tmp.replace(p)


@contextlib.contextmanager
def lock(job):
    fd = open(jdir(job) / ".lock", "w")
    try:
        fcntl.flock(fd, fcntl.LOCK_EX | fcntl.LOCK_NB)
    except BlockingIOError:
        sys.exit(f"{job}: locked by another process (a run is in progress)")
    try:
        yield
    finally:
        fcntl.flock(fd, fcntl.LOCK_UN); fd.close()


def fhash(*paths):
    h = hashlib.sha256()
    for p in paths:
        p = pathlib.Path(p)
        if not p.exists(): h.update(b"<missing>"); continue
        if p.stat().st_size > 2_000_000: h.update(f"{p.stat().st_size}:{p.stat().st_mtime_ns}".encode())
        else: h.update(p.read_bytes())
    return h.hexdigest()[:16]


def ffprobe(f):
    r = subprocess.run(["npx", "remotion", "ffprobe", "-v", "error", "-print_format", "json", "-show_streams", "-show_format", str(f)],
                       cwd=ROOT / "remotion", capture_output=True, text=True, check=True)
    return json.loads(r.stdout)


def ffmpeg_box(*args):  # every encode/filter runs on the box (user rule)
    spec = importlib.util.spec_from_file_location("reels_boxff", ROOT / "reels" / "boxff.py")
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); m.ffmpeg(*args)


class Blocked(Exception):
    pass


# ---------------------------------------------------------------- jobs
def srcdir(src):
    return ITEMS / src if (ITEMS / src).exists() else IG_SRC / src


def queue_items():
    yt = json.loads(YT_QUEUE.read_text()) if YT_QUEUE.exists() else []
    ig = json.loads(IG_QUEUE.read_text()) if IG_QUEUE.exists() else []
    return ig + yt  # Instagram-ingested sources first (the user sends them as "primero de la cola")


def add(src, variant="a", lang=None, target=None, angle=None, cta=None, priority=0):
    C = cfg(); item = next((x for x in queue_items() if x["id"] == src), None)
    if not item: sys.exit(f"{src} is not in queue/queue.json nor queue/reels/sources.json")
    job = f"ig_{src}_{variant}"; d = jdir(job)
    if (d / "job.json").exists(): sys.exit(f"exists: {job}")
    d.mkdir(parents=True, exist_ok=True)
    J = {"id": job, "source_id": src, "source_url": item["url"], "source_title": item.get("title"), "source_platform": item.get("platform", "youtube"),
         "destination": "instagram", "variant": variant, "language": lang or item.get("language") or C["defaults"]["language"],
         "target_sec": float(target or item.get("target_sec") or C["defaults"]["target_sec"]), "angle": angle or item.get("angle"),
         "cta": cta or item.get("cta"), "priority": priority, "status": "queued", "created": now(),
         "stages": {s: {"status": "pending", "attempts": 0} for s in STAGES}}
    save(J); print("added", job); return job


def ingest(url, first=False):
    """Instagram (or any yt-dlp-readable) source → queue/reels/_sources/<id>/: meta.json, src.mp4, transcript.txt (timestamped ASR
    on the box), frame sheet. Download on the Mac (light); ASR + frames on the box. Inaccessible → exit with the exact blocker."""
    C = cfg(); host = C["box"]["host"]
    ytdlp = ["uvx", "--from", "yt-dlp[default]@latest", "yt-dlp", "--js-runtimes", "node"]
    r = subprocess.run(ytdlp + ["-J", url], capture_output=True, text=True)
    if r.returncode != 0: sys.exit(f"BLOCKED: source inaccessible ({url}): {r.stderr.strip()[-400:]}")
    m = json.loads(r.stdout); sid = m["id"]; d = IG_SRC / sid; d.mkdir(parents=True, exist_ok=True)
    keep = {k: m.get(k) for k in ("id", "title", "channel", "uploader", "duration", "upload_date", "webpage_url", "description", "extractor")}
    if "instagram" in (keep.get("webpage_url") or ""): keep["webpage_url"] = keep["webpage_url"].split("?")[0]
    keep["requested_url"] = url; (d / "meta.json").write_text(json.dumps(keep, ensure_ascii=False, indent=1))
    if not (d / "src.mp4").exists():
        subprocess.run(ytdlp + ["-q", "-o", str(d / "src.%(ext)s"), "-f", "b[ext=mp4]/b", url], check=True)
    rd = f"{C['box']['dir']}/src_{sid}"
    (d / "asr_src.py").write_text("import wave, numpy as np\nfrom faster_whisper import WhisperModel as M\n"
        "w = wave.open('a.wav'); a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768\n"
        "segs, info = M('small', device='cpu', compute_type='int8', cpu_threads=2).transcribe(a, vad_filter=True, condition_on_previous_text=False, beam_size=1)\n"
        "out = ['LANG ' + info.language] + [f'[{s.start:5.1f}-{s.end:5.1f}] {s.text.strip()}' for s in segs]\n"
        "open('transcript.txt', 'w').write('\\n'.join(out) + '\\n')\n")
    sh_(f"ssh {host} 'mkdir -p {rd}/fr' && rsync -a {d}/src.mp4 {d}/asr_src.py {host}:{rd}/")
    sh_(f"ssh {host} 'cd {rd} && (test -s transcript.txt || (nice -n 19 ffmpeg -loglevel error -y -i src.mp4 -ac 1 -ar 16000 a.wav "
        f"&& timeout 600 nice -n 10 /root/qv/yt/bin/python asr_src.py)) && rm -f fr/*.jpg && nice -n 19 ffmpeg -loglevel error -y -i src.mp4 -vf fps=1/2,scale=240:-1 fr/f_%03d.jpg'")
    sh_(f"rsync -a {ROOT}/reels/boxsheet.py {host}:{rd}/ && ssh {host} 'cd {rd} && nice -n 19 /root/qv/yt/bin/python boxsheet.py source fr sheet_00.jpg'")
    sh_(f"rsync -a {host}:{rd}/transcript.txt {d}/ && rsync -a {host}:{rd}/fr/ {d}/fr/")
    (d / "src").mkdir(exist_ok=True)
    sh_(f"rsync -a {host}:{rd}/sheet_00.jpg {d}/src/")
    q = json.loads(IG_QUEUE.read_text()) if IG_QUEUE.exists() else []
    if not any(x["id"] == sid for x in q):
        e = {"id": sid, "url": keep.get("webpage_url") or url, "title": m.get("title"), "channel": m.get("channel") or m.get("uploader"),
             "duration": m.get("duration"), "platform": m.get("extractor", "").lower() or "instagram", "status": "source ready", "added": now()}
        q = [e] + q if first else q + [e]
        IG_QUEUE.write_text(json.dumps(q, ensure_ascii=False, indent=1))
    print("ingested", sid, "→", d); return sid


def eligible_sources():
    have = {json.loads((p / "job.json").read_text())["source_id"] for p in JOBS.glob("ig_*")} if JOBS.exists() else set()
    return [x["id"] for x in queue_items() if (srcdir(x["id"]) / "transcript.txt").exists() and x["id"] not in have]


# ---------------------------------------------------------------- stage: source
def st_source(J):
    d = srcdir(J["source_id"]); tr = d / "transcript.txt"
    if not tr.exists() or not tr.read_text().strip():
        raise Blocked(f"source inaccessible: {tr} missing or empty (run queue/ingest.py / the YouTube step-1 source prep first)")
    src = {"url": J["source_url"], "title": J["source_title"], "transcript": str(tr),
           "numbers": str(d / "numbers.md") if (d / "numbers.md").exists() else None,
           "frames": sorted(str(p) for p in (d / "src").glob("sheet_*.jpg")), "meta": str(d / "meta.json")}
    (jdir(J["id"]) / "source.json").write_text(json.dumps(src, ensure_ascii=False, indent=1))
    return fhash(tr, d / "numbers.md")


# ---------------------------------------------------------------- stage: script (agent-authored, validated here)
def clean_words(txt):
    t = re.sub(r"\{[^}]*\}", "", txt); t = re.sub(r"\[[^\]]*\]|\([^)]*\)", "", t)
    return [w for w in re.split(r"\s+", t) if w.strip()]


def allowed_urls(J):
    return {J["source_url"], "https://openhedge.xyz", "openhedge.xyz"} | set(cfg().get("allowed_urls", []))


def check_script(J):
    d = jdir(J["id"]); errs = []
    for f in ("script.md", f"{ACT}.txt", "caption.txt"):
        if not (d / f).exists(): errs.append(f"missing {f}")
    if errs: return errs
    txt = (d / f"{ACT}.txt").read_text(); cues = re.findall(r"\{([A-Za-z0-9_.-]+)\}", txt)
    if not cues or cues[0] != "hook": errs.append("narration must start with the {hook} cue")
    if "cta" not in cues: errs.append("narration needs a {cta} cue")
    words = clean_words(txt); lang = J["language"].split("-")[0]
    budget = J["target_sec"] - LEAD - TAIL + cfg()["defaults"]["tolerance_sec"]
    est = len(words) / WPS.get(lang, 2.6)
    if est > budget: errs.append(f"script too long: {len(words)} words ≈ {est:.1f}s spoken > {budget:.1f}s. Rewrite shorter (never speed the voice up)")
    md = (d / "script.md").read_text()
    if J["source_id"] not in md and J["source_url"] not in md: errs.append("script.md must cite the source URL")
    if "## Claims" not in md: errs.append("script.md needs a '## Claims' section (each claim + source timestamp)")
    cap = (d / "caption.txt").read_text()
    if len(cap) > 2200: errs.append("caption.txt > 2200 chars")
    for u in re.findall(r"https?://[^\s)]+|\b[a-z0-9-]+\.(?:com|xyz|io|ai|net|org)\b", cap + txt):
        if u.rstrip("/.") not in {x.rstrip("/") for x in allowed_urls(J)}: errs.append(f"URL not allowed (no invented links): {u}")
    return errs


def st_script(J):
    errs = check_script(J)
    if errs: raise Blocked("script: " + "; ".join(errs))
    d = jdir(J["id"]); return fhash(d / f"{ACT}.txt", d / "script.md", d / "caption.txt")


# ---------------------------------------------------------------- stage: voice (ElevenLabs via voice/tts.py, reused unchanged)
def st_voice(J):
    d = jdir(J["id"]); a = d / "audio"; a.mkdir(exist_ok=True); out = a / ACT
    h = fhash(d / f"{ACT}.txt")
    if not ((a / f"{ACT}.wav").exists() and J["stages"]["voice"].get("in_hash") == h):
        subprocess.run([sys.executable, str(ROOT / "reels" / "tts_box.py"), str(d / f"{ACT}.txt"), str(out)], check=True)
    c = json.loads((a / f"{ACT}.cues.json").read_text())
    total = round(LEAD + c["dur"] + TAIL, 3)
    limit = J["target_sec"] + cfg()["defaults"]["tolerance_sec"]
    if total > limit:
        J["stages"]["script"]["status"] = "pending"
        raise Blocked(f"voice: narration {c['dur']:.2f}s → reel {total:.2f}s > {limit:.1f}s. Rewrite the script shorter (no extra speed-up)")
    (d / "cues.json").write_text(json.dumps({ACT: {"dur": c["dur"], "cues": c["cues"], "words": c["words"]}}, ensure_ascii=False))
    # lip-sync driver: the exact final narration placed on the reel timeline (0.3 s lead, tail), so the clone clip starts at t=0
    ffmpeg_box("-i", str(a / f"{ACT}.wav"), "-af", f"adelay={int(LEAD * 1000)}|{int(LEAD * 1000)},apad=whole_dur={total}",
                 "-ar", "44100", "-ac", "1", str(a / "lipsync_driver.wav"))
    ffmpeg_box("-i", str(a / "lipsync_driver.wav"), "-c:a", "libmp3lame", "-b:a", "192k", str(a / "lipsync_driver.mp3"))
    J["reel_sec"] = total
    return h


# ---------------------------------------------------------------- stage: storyboard (agent fills a draft)
def storyboard_draft(job):
    J = load(job); d = jdir(job); C = json.loads((d / "cues.json").read_text())[ACT]
    txt = (d / f"{ACT}.txt").read_text(); names = re.findall(r"\{([A-Za-z0-9_.-]+)\}", txt)
    total = J.get("reel_sec") or LEAD + C["dur"] + TAIL
    starts = [(n, LEAD + C["cues"][n]) for n in names if n in C["cues"]]
    scenes = []
    for i, (n, t) in enumerate(starts):
        t0 = 0.0 if i == 0 else round(t, 3); t1 = round(starts[i + 1][1], 3) if i + 1 < len(starts) else round(total, 3)
        said = " ".join(w for tw, w in C["words"] if t0 <= LEAD + tw < t1)
        scenes.append({"id": n, "type": "hook" if i == 0 else ("cta" if n == "cta" else "key"), "t0": t0, "t1": t1, "layout": "split", "split": 0.5,
                       "narration": said, "top": "", "bottom": "", "caption": said, "overlays": [], "sfx": [], "shot": f"top_{n}"})
    sb = {"job": job, "reel_sec": total, "split": 0.5, "music": {"mood": "build", "styles": []}, "emphasis": [], "cover_t": 1.0, "scenes": scenes}
    p = d / "storyboard.draft.json"; p.write_text(json.dumps(sb, ensure_ascii=False, indent=1)); print("draft:", p)


def check_storyboard(J):
    d = jdir(J["id"]); p = d / "storyboard.json"
    if not p.exists(): return ["missing storyboard.json (start from `reels.py storyboard-draft`)"]
    sb = json.loads(p.read_text()); S = sb.get("scenes", []); errs = []
    total = J.get("reel_sec")
    if not S: return ["no scenes"]
    if abs(S[0]["t0"]) > 1e-6: errs.append("first scene must start at 0")
    if total and abs(S[-1]["t1"] - total) > 0.05: errs.append(f"last scene must end at reel_sec {total}")
    for a, b in zip(S, S[1:]):
        if abs(a["t1"] - b["t0"]) > 1e-3: errs.append(f"gap/overlap between {a['id']} and {b['id']}")
    if S[0]["type"] != "hook": errs.append("first scene must be the hook")
    if S[-1]["type"] != "cta": errs.append("last scene must be the CTA")
    if not any(s["type"] == "key" for s in S): errs.append("needs ≥1 key explanation scene")
    for s in S:
        if s["type"] not in ("hook", "key", "support", "cta"): errs.append(f"{s['id']}: bad type")
        if s.get("layout", "split") != "split" and s["type"] in ("hook", "key", "cta"): errs.append(f"{s['id']}: hook/key/cta must be split-screen")
        if not 0.4 <= s.get("split", sb.get("split", 0.5)) <= 0.6: errs.append(f"{s['id']}: split outside 0.40-0.60")
        for k in ("narration", "top", "bottom", "caption"):
            if not str(s.get(k, "")).strip(): errs.append(f"{s['id']}: empty {k}")
        if s["t1"] - s["t0"] < 0.8: errs.append(f"{s['id']}: shorter than 0.8 s")
    return errs


def st_storyboard(J):
    errs = check_storyboard(J)
    if errs: raise Blocked("storyboard: " + "; ".join(errs))
    shots(J["id"], J); d = jdir(J["id"]); return fhash(d / "storyboard.json", d / "cues.json")


def clone_segments(words, total, max_len=8.0):
    """[(t0, t1)] covering 0..total, each <= max_len, cut in the pause after a sentence (else after any word).
    words = [[reel_time, word]]. MAGI-2 skipped words on a single 15 s take; 4-6 s takes matched the narration."""
    cuts = []  # (time, ends_sentence): just before the next word starts
    for i in range(len(words) - 1):
        cuts.append((round(words[i + 1][0] - 0.05, 3), bool(re.search(r"[.!?…]$", words[i][1]))))
    out, t0 = [], 0.0
    while total - t0 > max_len:
        fit = [(t, e) for t, e in cuts if t0 + 3.0 <= t <= t0 + max_len]
        sent = [t for t, e in fit if e]
        t1 = max(sent) if sent else max((t for t, _ in fit), default=round(t0 + max_len, 3))
        out.append((t0, t1)); t0 = t1
    out.append((t0, total))
    return out


def shots(job, J=None):
    J = J or load(job); C = cfg(); d = jdir(job); sb = json.loads((d / "storyboard.json").read_text())
    old = json.loads((d / "shots.json").read_text()) if (d / "shots.json").exists() else {}
    lo, hi = C["higgsfield"]["min_clip_sec"], C["higgsfield"]["max_clip_sec"]
    out = {}
    for s in (sb["scenes"] if C.get("top_panel", "code") != "code" else []):  # a code-rendered upper panel has no paid shots
        k = s.get("shot") or f"top_{s['id']}"; e = out.setdefault(k, {"panel": "top", "scenes": [], "t0": s["t0"], "t1": s["t1"], "prompt": []})
        e["scenes"].append(s["id"]); e["t1"] = s["t1"]; e["prompt"].append(s["top"])
    for k, e in out.items():
        need = e["t1"] - e["t0"]; e["need_sec"] = round(need, 2); e["gen_sec"] = int(min(hi, max(lo, math.ceil(need + 0.4))))
        e["prompt"] = " Then ".join(e["prompt"])
    total = J.get("reel_sec") or sb["reel_sec"]
    legacy = old.get("clone", {}).get("file")  # a delivered single-take clone is kept as is
    words = [[LEAD + t, w] for t, w in json.loads((d / "cues.json").read_text())[ACT]["words"]]
    segs = [(0.0, total)] if legacy else clone_segments(words, total, C["higgsfield"].get("clone_segment_max_sec", 8.0))
    for i, (a, b) in enumerate(segs):
        k = "clone" if len(segs) == 1 else f"clone_{i + 1}"
        here = [s for s in sb["scenes"] if s["t0"] < b and s["t1"] > a]
        out[k] = {"panel": "bottom", "scenes": [s["id"] for s in here], "t0": a, "t1": b, "need_sec": round(b - a, 3),
                  "gen_sec": int(min(hi, max(lo, math.ceil(b - a + (0.3 if len(segs) > 1 else 0))))),
                  "audio": str(d / "audio" / ("lipsync_driver.mp3" if len(segs) == 1 else f"lip_{k}.mp3")),
                  "words": " ".join(w for t, w in words if a <= t < b),
                  "prompt": " / ".join(f"{max(0, s['t0'] - a):.1f}-{min(b, s['t1']) - a:.1f}s: {s['bottom']}" for s in here)}
    for k, e in out.items():  # keep attachments of unchanged shots
        if k in old and old[k].get("file") and old[k].get("gen_sec") == e["gen_sec"]: e.update({x: old[k][x] for x in ("file", "probe", "trim") if x in old[k]})
    (d / "shots.json").write_text(json.dumps(out, ensure_ascii=False, indent=1)); return out


# ---------------------------------------------------------------- cost control (Higgsfield credits: what the MCP reports)
def price(shot):
    """Estimated credits for one generation of a shot, or None while the real MCP price is unknown."""
    P = cfg()["higgsfield"]["pricing"]; cps = P.get("clone_credits_per_sec" if shot["panel"] == "bottom" else "top_credits_per_sec")
    return None if cps is None else round(shot["gen_sec"] * cps, 2)


def ledger(job):
    p = jdir(job) / "ledger.jsonl"
    return [json.loads(l) for l in p.read_text().splitlines() if l.strip()] if p.exists() else []


def spent(entries):
    """Credits committed per remote job: billed if known, else the estimate (failed-and-not-charged jobs count 0)."""
    last = {}
    for e in entries:
        if e.get("remote_id"): last[e["remote_id"]] = {**last.get(e["remote_id"], {}), **{k: v for k, v in e.items() if v is not None}}
    tot = 0.0
    for e in last.values():
        if e.get("billed_credits") is not None: tot += e["billed_credits"]
        elif e.get("status") in ("failed", "canceled", "nsfw") and not e.get("charged"): continue
        else: tot += e.get("est_credits") or 0.0
    return round(tot, 2), last


def gate(job, shot_name, est=None, batch=None):
    """Raise Blocked unless a NEW paid submission for this shot is allowed. Order: identity → remote job exists → retries → price → budget."""
    C = cfg(); load(job); sh = json.loads((jdir(job) / "shots.json").read_text())
    if shot_name not in sh: raise Blocked(f"unknown shot {shot_name}")
    shot = sh[shot_name]
    if shot["panel"] == "bottom" and not (C["identity"]["approved"] and C["identity"]["face_refs"]):
        raise Blocked("identity: no approved face reference in reels/config.json → identity.approved/face_refs (the user's photos in Higgsfield)")
    tot, last = spent(ledger(job))
    mine = [e for e in last.values() if e.get("shot") == shot_name]
    live = [e for e in mine if e.get("status") in ACTIVE]
    if live:
        raise Blocked(f"remote job {live[-1]['remote_id']} ({live[-1]['status']}) already exists for {shot_name}: check its status on Higgsfield "
                      "and attach/record it. Never resubmit while it may still deliver")
    fails = [e for e in mine if e.get("status") in ("failed", "canceled", "nsfw")]
    if len(fails) > C["budget"]["max_auto_retries"]:
        raise Blocked(f"{shot_name}: {len(fails)} failed attempts > max_auto_retries {C['budget']['max_auto_retries']}; needs a human decision")
    est = est if est is not None else price(shot)
    if est is None: raise Blocked("price unknown: read the real credit price from the Higgsfield MCP and set higgsfield.pricing in reels/config.json")
    cap = C["budget"]["higgsfield_credits_per_reel"]
    if cap is None: raise Blocked("budget missing: reels/config.json budget.higgsfield_credits_per_reel is null (the user sets it)")
    if tot + est > cap: raise Blocked(f"budget: committed {tot:g} + this {est:g} credits > per-reel cap {cap:g}")
    bcap = C["budget"].get("higgsfield_credits_per_batch"); batch = batch or os.environ.get("REELS_BATCH")
    if bcap is not None and batch:
        btot = sum(spent([e for e in ledger(p.name) if e.get("batch") == batch])[0] for p in JOBS.glob("ig_*"))
        if btot + est > bcap: raise Blocked(f"batch budget: {btot:g} + {est:g} > {bcap:g} credits")
    return est


def record(job, shot, remote_id, status, **kw):
    e = {"ts": now(), "shot": shot, "provider": "higgsfield", "remote_id": remote_id, "status": status, "batch": os.environ.get("REELS_BATCH"), **kw}
    with open(jdir(job) / "ledger.jsonl", "a") as f: f.write(json.dumps(e, ensure_ascii=False) + "\n")
    print("recorded", job, shot, remote_id, status)


def attach(job, shot_name, file):
    d = jdir(job); sh = json.loads((d / "shots.json").read_text()); s = sh[shot_name]
    m = d / "media"; m.mkdir(exist_ok=True); dst = m / f"{shot_name}{pathlib.Path(file).suffix or '.mp4'}"
    shutil.copyfile(file, dst); pr = ffprobe(dst)
    v = next((x for x in pr["streams"] if x["codec_type"] == "video"), None)
    if not v: raise Blocked(f"{file}: no video stream")
    dur = float(pr["format"]["duration"])
    if dur + 0.05 < s["need_sec"]: raise Blocked(f"{shot_name}: clip {dur:.2f}s shorter than needed {s['need_sec']}s")
    s["file"] = str(dst.relative_to(d)); s["probe"] = {"w": v["width"], "h": v["height"], "fps": v.get("r_frame_rate"), "dur": round(dur, 3),
                                                     "audio": any(x["codec_type"] == "audio" for x in pr["streams"])}
    (d / "shots.json").write_text(json.dumps(sh, ensure_ascii=False, indent=1)); print("attached", shot_name, s["probe"])


def code_scene(job):
    """Files of the code-rendered upper panel, or Blocked while the job has none."""
    f, idx = SCENES / f"{job}.tsx", SCENES / "index.ts"
    if not f.exists() or not idx.exists() or f'from "./{job}"' not in idx.read_text():
        raise Blocked(f"gen_top: write the upper panel by code in remotion/src/reels/scenes/{job}.tsx and register it in scenes/index.ts (SKILL §6)")
    return [f, idx, *sorted(SCENES.glob("*.json"))]


def st_gen(J, panel):
    if panel == "top" and cfg().get("top_panel", "code") == "code":
        shots(J["id"], J); return fhash(*code_scene(J["id"]))
    d = jdir(J["id"]); sh = shots(J["id"], J)
    if panel == "bottom":  # one narration cut per clone segment (the upload for MAGI-2's audio reference)
        for s in sh.values():
            a = pathlib.Path(s.get("audio") or "")
            if s["panel"] == "bottom" and a.name.startswith("lip_") and not a.exists():
                ffmpeg_box("-i", d / "audio" / "lipsync_driver.wav", "-ss", s["t0"], "-t", s["need_sec"], "-c:a", "libmp3lame", "-b:a", "192k", a)
    miss = [k for k, s in sh.items() if s["panel"] == panel and not s.get("file")]
    if miss: raise Blocked(f"gen_{'top' if panel == 'top' else 'clone'}: footage missing for {miss} (Higgsfield via MCP: hf gate → submit → hf record → hf attach)")
    return fhash(*[d / s["file"] for s in sh.values() if s["panel"] == panel])


# ---------------------------------------------------------------- stage: sound (voice/sound.py reused; per-job sound.json)
REEL_HOUSE = {"styles": ["minimal rhythmic electronic", "tight dry percussion, crisp clicks and soft taps", "warm sub bass pulse",
                         "felt piano accents", "clean, premium, tactile, precise", "short-form energy from the first beat", "instrumental only"],
              "key": "D minor"}


def st_sound(J):
    d = jdir(J["id"]); sb = json.loads((d / "storyboard.json").read_text())
    S = {"takes": 2, "house": {**REEL_HOUSE, **sb.get("house", {})},
         "music": [{"from": ACT, "to": ACT, "mood": sb["music"].get("mood", "build"), "styles": sb["music"].get("styles", []),
                    **({"bpm": sb["music"]["bpm"]} if "bpm" in sb["music"] else {})}],
         "sfx": [{"act": ACT, **x} for s in sb["scenes"] for x in s.get("sfx", [])],
         "mix": {"musicDb": -19, "sfxDb": 0, "verbDb": -16, "duck": True, **sb.get("mix", {})}}
    (d / "sound.json").write_text(json.dumps(S, ensure_ascii=False, indent=1))
    if J.get("music_for") != J["reel_sec"]:  # sound.py never regenerates an existing music_00.mp3: drop beds cut for another length
        for f in (d / "sound").glob("music_*.mp3"): f.unlink()
    J["music_for"] = J["reel_sec"]
    subprocess.run([sys.executable, str(ROOT / "voice" / "sound.py"), "gen", str(d), str(d / "cues.json")], check=True)
    if not (d / "sound" / "music_00.mp3").exists(): raise Blocked("sound: music_00.mp3 was not produced")
    return fhash(d / "sound.json")


# ---------------------------------------------------------------- stage: compose (Remotion on the box, isolated dir + entry)
def props(J, placeholder):
    d = jdir(J["id"]); sb = json.loads((d / "storyboard.json").read_text()); C = json.loads((d / "cues.json").read_text())[ACT]
    sh = json.loads((d / "shots.json").read_text()); pub = f"jobs/{J['id']}"
    code = cfg().get("top_panel", "code") == "code" and (SCENES / f"{J['id']}.tsx").exists()
    top = [] if placeholder or code else [{"src": f"{pub}/{pathlib.Path(s['file']).name}", "t0": s["t0"], "t1": s["t1"], "trim": s.get("trim", 0)}
                                  for k, s in sh.items() if s["panel"] == "top" and s.get("file")]
    bot = [] if placeholder else [{"src": f"{pub}/{pathlib.Path(s['file']).name}", "t0": s["t0"], "t1": s["t1"], "trim": s.get("trim", 0)}
                                  for s in sh.values() if s["panel"] == "bottom" and s.get("file")]
    scenes = [{"id": s["id"], "type": s["type"], "t0": s["t0"], "t1": s["t1"], "split": s.get("split", sb.get("split", 0.5)),
               "overlays": s.get("overlays", [])} for s in sb["scenes"]]
    return {"dur": J["reel_sec"], "split": sb.get("split", 0.5), "scenes": scenes, "words": [[round(LEAD + t, 3), w] for t, w in C["words"]],
            "emphasis": sb.get("emphasis", []), "topScene": J["id"] if code else None, "top": top, "bottom": bot, "placeholder": placeholder}


def sh_(cmd, **kw):
    return subprocess.run(cmd, shell=True, check=True, **kw)


LN_PY = """import json, sys
t = open(sys.argv[1]).read().split("Parsed_loudnorm")[-1]
d = json.loads(t[t.index("{"):t.rindex("}") + 1])
print(f"measured_I={d['input_i']}:measured_TP={d['input_tp']}:measured_LRA={d['input_lra']}:measured_thresh={d['input_thresh']}:offset={d['target_offset']}")
"""


def st_compose(J, placeholder=False):
    C = cfg(); B = C["box"]; host, bd = B["host"], B["dir"]; job = J["id"]; d = jdir(job); rm = ROOT / "remotion"
    P = props(J, placeholder); (d / "props.json").write_text(json.dumps(P, ensure_ascii=False))
    mix = subprocess.run([sys.executable, str(ROOT / "voice" / "sound.py"), "mixsh", str(d), str(d / "cues.json")], capture_output=True, text=True, check=True).stdout
    (d / "mix.sh").write_text(mix)
    rj = f"{bd}/{job}"; rr = f"{bd}/rm"; out = "layout_check" if placeholder else "final"
    cover_t = json.loads((d / "storyboard.json").read_text()).get("cover_t", 1.0)
    sh_(f"ssh {host} 'mkdir -p {rr}/src {rr}/public/jobs/{job} {rj}/sound && ln -sfn {B['remotion_node_modules']} {rr}/node_modules'")
    sh_(f"rsync -a --delete {rm}/src/reels/ {host}:{rr}/src/reels/ && rsync -a {rm}/src/style/ {host}:{rr}/src/style/ "
        f"&& rsync -a {rm}/package.json {host}:{rr}/ && rsync -a {rm}/public/fonts/ {host}:{rr}/public/fonts/")
    media = [] if placeholder else [d / s["file"] for s in json.loads((d / "shots.json").read_text()).values() if s.get("file")]
    if media: sh_(f"rsync -a {' '.join(map(str, media))} {host}:{rr}/public/jobs/{job}/")
    sh_(f"rsync -a {d}/props.json {d}/mix.sh {d}/sound.json {d}/audio/{ACT}.wav {host}:{rj}/ && rsync -a {d}/sound/ {host}:{rj}/sound/")
    remote = f"""#!/bin/bash
set -eo pipefail
exec > {rj}/remote.log 2>&1
rm -f {rj}/remote.done {rj}/remote.fail
trap 'echo FAIL; touch {rj}/remote.fail' ERR
export PATH={B['node_bin']}:$PATH
cd {rr}
flock {B['lock']} bash -c '
 set -eo pipefail
 timeout 900 nice -n 19 npx remotion bundle src/reels/index.ts --out-dir=out/bundle_{job} --log=error
 timeout 2400 nice -n 19 npx remotion render out/bundle_{job} ReelSplit {rj}/video.mp4 --props={rj}/props.json --muted --crf=16 --concurrency=2 --log=error
 rm -rf out/bundle_{job}'
cd {rj}
# voice padded to the full reel: sound.py's sidechain duck ends with its key input, which would cut the music tail
nice -n 19 ffmpeg -loglevel error -y -i {ACT}.wav -af "adelay={int(LEAD * 1000)}|{int(LEAD * 1000)},apad=whole_dur={J['reel_sec']}" -c:a aac -b:a 192k voice.m4a
nice -n 19 bash mix.sh
# two-pass loudnorm (single pass undershoots on 15 s clips): measure, then apply linear gain to -14 LUFS / -1.5 dBTP
nice -n 19 ffmpeg -nostats -hide_banner -i mix.m4a -af "acompressor=threshold=-14dB:ratio=3:attack=5:release=80,loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json" -f null - 2> ln.txt
LN=$(python3 ln.py ln.txt)
nice -n 19 ffmpeg -loglevel error -y -i video.mp4 -i mix.m4a -map 0:v -map 1:a -c:v libx264 -profile:v high -level 4.0 -pix_fmt yuv420p -r 30 -crf 18 -preset slow \\
  -af "acompressor=threshold=-14dB:ratio=3:attack=5:release=80,loudnorm=I=-14:TP=-1.5:LRA=11:$LN:linear=true,aresample=48000" -c:a aac -b:a 192k -ar 48000 -movflags +faststart -t {J['reel_sec']} {out}.mp4
nice -n 19 ffmpeg -loglevel error -y -ss {cover_t} -i {out}.mp4 -frames:v 1 -q:v 2 cover.jpg
touch {rj}/remote.done; echo DONE
"""
    (d / "remote.sh").write_text(remote)
    (d / "ln.py").write_text(LN_PY)
    sh_(f"rsync -a {d}/remote.sh {d}/ln.py {host}:{rj}/ && ssh {host} 'cd {rj} && chmod +x remote.sh && setsid nohup bash remote.sh >/dev/null 2>&1 < /dev/null &'")
    t0 = time.time()
    while True:
        time.sleep(15)
        st = subprocess.run(f"ssh {host} 'test -f {rj}/remote.done && echo done || (test -f {rj}/remote.fail && echo fail) || echo wait'",
                            shell=True, capture_output=True, text=True).stdout.strip()
        if st == "done": break
        if st == "fail":
            log = subprocess.run(f"ssh {host} 'tail -20 {rj}/remote.log'", shell=True, capture_output=True, text=True).stdout
            raise RuntimeError("box render failed:\n" + log)
        if time.time() - t0 > 3600: raise RuntimeError("box render timeout (still running? check remote.log before rerunning)")
    o = d / "out"; o.mkdir(exist_ok=True)
    sh_(f"scp -q {host}:{rj}/{out}.mp4 {host}:{rj}/cover.jpg {o}/")
    J["placeholder"] = placeholder
    return None


# ---------------------------------------------------------------- stage: qc (automated checks; frames for human/agent eyes)
def st_qc(J):
    C = cfg(); B = C["box"]; host = B["host"]; job = J["id"]; d = jdir(job); rj = f"{B['dir']}/{job}"
    name = "layout_check" if J.get("placeholder") else "final"
    sb = json.loads((d / "storyboard.json").read_text())
    times = sorted({round(x, 2) for s in sb["scenes"] for x in (s["t0"] + 0.25, (s["t0"] + s["t1"]) / 2, max(s["t0"], s["t1"] - 0.15))}
                   | {float(t) for t in range(0, int(J["reel_sec"]) + 1)})
    times = [t for t in times if t < J["reel_sec"] - 0.05]
    ex = " ; ".join(f"ffmpeg -loglevel error -y -ss {t} -i {name}.mp4 -frames:v 1 qc/f_{int(t * 100):05d}.png" for t in times)
    sh_(f"ssh {host} 'cd {rj} && rm -rf qc && mkdir qc && nice -n 19 bash -c \"{ex}\" && ffprobe -v error -print_format json -show_streams -show_format {name}.mp4 > qc/probe.json "
        f"&& (nice -n 19 ffmpeg -nostats -i {name}.mp4 -af ebur128=peak=true -f null - 2> qc/ebur.txt || true) "
        f"&& (nice -n 19 ffmpeg -nostats -i voice.m4a -af volumedetect -f null - 2> qc/voice_vol.txt || true)'")
    lang = J["language"].split("-")[0]  # ASR of the exact narration track (multilingual faster-whisper 'small', on the box)
    # the box's faster-whisper/av combo can't open files: pass a 16 kHz numpy array (as the YouTube step 1 does)
    (d / "asr.py").write_text("import sys, wave, numpy as np\nfrom faster_whisper import WhisperModel as M\n"
                              "w = wave.open(sys.argv[1]); a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768\n"
                              "segs, _ = M('small', device='cpu', compute_type='int8', cpu_threads=2).transcribe(a, language=sys.argv[2], vad_filter=True, condition_on_previous_text=False, beam_size=1)\n"
                              "open(sys.argv[3], 'w').write(' '.join(x.text.strip() for x in segs))\n")
    sh_(f"rsync -a {d}/asr.py {host}:{rj}/ && ssh {host} 'cd {rj} && nice -n 19 ffmpeg -loglevel error -y -i {ACT}.wav -ac 1 -ar 16000 qc/asr16k.wav "
        f"&& nice -n 19 /root/qv/yt/bin/python asr.py qc/asr16k.wav {lang} qc/asr.txt && rm -f qc/asr16k.wav'")
    sh_(f"rsync -a {ROOT}/reels/boxsheet.py {d}/storyboard.json {host}:{rj}/ && ssh {host} 'cd {rj} && nice -n 19 /root/qv/yt/bin/python boxsheet.py qc qc storyboard.json'")
    q = d / "qc"; shutil.rmtree(q, ignore_errors=True); sh_(f"rsync -a {host}:{rj}/qc/ {q}/")
    pr = json.loads((q / "probe.json").read_text()); v = next(x for x in pr["streams"] if x["codec_type"] == "video")
    a = next((x for x in pr["streams"] if x["codec_type"] == "audio"), None); dur = float(pr["format"]["duration"])
    eb = (q / "ebur.txt").read_text(); I = re.findall(r"I:\s+(-?[\d.]+) LUFS", eb); TP = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", eb)
    lufs = float(I[-1]) if I else None; tp = float(TP[-1]) if TP else None
    import difflib
    nz = lambda t: re.sub(r"[^a-z0-9áéíóúñü ]", " ", t.lower()).split()
    # numbers are compared on screen, not here: ASR writes "8,000"/"571" where the script spells them out → drop number tokens both sides
    NUMW = set("cero uno un una dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve treinta cuarenta cincuenta sesenta setenta ochenta noventa cien ciento doscientos doscientas trescientos trescientas cuatrocientos cuatrocientas quinientos quinientas seiscientos seiscientas setecientos setecientas ochocientos ochocientas novecientos novecientas mil millón millones y".split())
    keep = lambda ws: [w for w in ws if not re.search(r"\d", w) and w not in NUMW]
    said = keep(nz(" ".join(clean_words((d / f"{ACT}.txt").read_text())))); heard = keep(nz((q / "asr.txt").read_text())) if (q / "asr.txt").exists() else []
    asr_ratio = round(difflib.SequenceMatcher(None, said, heard).ratio(), 3)
    panels = json.loads((q / "panels.json").read_text())
    tgt, tol = J["target_sec"], C["defaults"]["tolerance_sec"]
    checks = {
        "resolution_720x1280": (v["width"], v["height"]) == (C["defaults"]["width"], C["defaults"]["height"]),
        "h264_yuv420p": v["codec_name"] == "h264" and v.get("pix_fmt") == "yuv420p",
        "fps_30": v.get("r_frame_rate") in ("30/1", "30000/1000"),
        "aac_audio": bool(a) and a["codec_name"] == "aac",
        "duration_in_target": abs(dur - tgt) <= tol,
        "loudness_-16_to_-12_LUFS": lufs is not None and -16 <= lufs <= -12,
        "true_peak_le_-1dBTP": tp is not None and tp <= -1.0,
        "both_panels_have_content_every_frame": all(p["top_std"] > 2 and p["bottom_std"] > 2 for p in panels),
        "cover_exists": (d / "out" / "cover.jpg").exists(),
        "narration_asr_matches_script_ge_0.85": asr_ratio >= 0.85,
        "real_footage_not_placeholder": not J.get("placeholder"),
    }
    res = {"file": f"out/{name}.mp4", "duration": round(dur, 3), "w": v["width"], "h": v["height"], "lufs": lufs, "true_peak": tp, "asr_ratio": asr_ratio,
           "asr_text": (q / "asr.txt").read_text() if (q / "asr.txt").exists() else None, "checks": checks, "panels": panels, "sheet": "qc/sheet.jpg",
           "manual_review_required": ["voice identity & accent naturalness (listen)", "lip-sync accuracy", "face consistency/recognizability",
                                      "animation relevance to each spoken idea", "spelling in overlays/captions", "caption timing feel", "music/SFX taste"],
           "at": now()}
    (d / "qc.json").write_text(json.dumps(res, ensure_ascii=False, indent=1))
    bad = [k for k, ok in checks.items() if not ok]
    print("QC", "PASS" if not bad else f"FAIL {bad}", f"dur={dur:.2f} lufs={lufs} tp={tp}")
    if bad == ["real_footage_not_placeholder"]: return fhash(d / "out" / f"{name}.mp4") + "P"
    if bad: raise Blocked(f"qc failed: {bad} (see qc.json, qc/sheet.jpg)")
    return fhash(d / "out" / f"{name}.mp4")


# ---------------------------------------------------------------- stage: package (subtitles, caption, production record)
def srt_time(t):
    ms = int(round(t * 1000)); return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"


def st_package(J):
    d = jdir(J["id"]); C = json.loads((d / "cues.json").read_text())[ACT]; words = [[LEAD + t, w] for t, w in C["words"]]
    lines, cur = [], []
    for i, (t, w) in enumerate(words):
        nxt = words[i + 1][0] if i + 1 < len(words) else J["reel_sec"]
        cur.append((t, w))
        if re.search(r"[.,:;!?…]$", w) or len(cur) >= 3 or nxt - t > 0.55: lines.append((cur[0][0], min(nxt, t + 0.9), " ".join(x for _, x in cur))); cur = []
    if cur: lines.append((cur[0][0], J["reel_sec"], " ".join(x for _, x in cur)))
    (d / "out" / "captions.srt").write_text("\n".join(f"{i + 1}\n{srt_time(a)} --> {srt_time(b)}\n{tx}\n" for i, (a, b, tx) in enumerate(lines)))
    shutil.copyfile(d / "caption.txt", d / "out" / "caption.txt")
    sb = json.loads((d / "storyboard.json").read_text()); sh = json.loads((d / "shots.json").read_text())
    S = json.loads((d / "sound.json").read_text()); tot, last = spent(ledger(J["id"])); qc = json.loads((d / "qc.json").read_text())
    picks = json.loads((d / "sound" / "picks.json").read_text()) if (d / "sound" / "picks.json").exists() else {}
    rec = {"job": J["id"], "source": {"url": J["source_url"], "title": J["source_title"], "numbers": str(srcdir(J["source_id"]) / "numbers.md")},
           "language": J["language"], "reel_sec": J["reel_sec"],
           "voice": {"provider": "elevenlabs", "voice_id": cfg()["voice"]["voice_id"], "file": f"audio/{ACT}.wav", "dur": C["dur"]},
           "scenes": [{k: s.get(k) for k in ("id", "type", "t0", "t1", "narration", "top", "bottom", "caption", "overlays", "sfx")} for s in sb["scenes"]],
           "upper_panel": ({"renderer": "code (Remotion)", "files": [str(f.relative_to(ROOT)) for f in code_scene(J["id"])]}
                          if cfg().get("top_panel", "code") == "code" else {"renderer": "higgsfield"}),
           "shots": sh, "provider_jobs": list(last.values()), "higgsfield_committed_credits": tot,
           "audio_assets": {"music": {"generator": "ElevenLabs Music API (music_v2, composition plan)", "files": sorted(p.name for p in (d / "sound").glob("music_*.mp3")), "picks": picks},
                            "sfx_library": "voice/sfxlib (ElevenLabs sound-generation, see voice/sfxlib/PROVENANCE.md)",
                            "sfx_used": sorted({x.get("lib") or x.get("kit") or x.get("roll") or "layers" for x in S.get("sfx", [])})},
           "qc": {"checks": qc["checks"], "lufs": qc["lufs"], "true_peak": qc["true_peak"], "manual_review_required": qc["manual_review_required"]},
           "placeholder": bool(J.get("placeholder")),
           "edits": json.loads((d / "edits.json").read_text()) if (d / "edits.json").exists() else [],
           "elevenlabs_usage": {"narration_characters": len(" ".join(clean_words((d / f"{ACT}.txt").read_text()))),
                                "music_takes": len(S.get("music", [])) * S.get("takes", 0), "music_bed_sec": J["reel_sec"],
                                "credits_billed": "not measured per Reel (ElevenLabs plan quota)"}}
    (d / "out" / "production_record.json").write_text(json.dumps(rec, ensure_ascii=False, indent=1))
    J["status"] = "layout_check_only" if J.get("placeholder") else "ready_for_review"
    return fhash(d / "qc.json", d / "caption.txt", d / "edits.json")


RUN = {"source": st_source, "script": st_script, "voice": st_voice, "storyboard": st_storyboard, "sound": st_sound,
       "gen_top": lambda J: st_gen(J, "top"), "gen_clone": lambda J: st_gen(J, "bottom"), "compose": st_compose, "qc": st_qc, "package": st_package}
NEXT = {
    "script": "write script.md (idea, ## Claims with source timestamps), 01_reel.txt ({hook}…{cta} cues), caption.txt — SKILL §3",
    "storyboard": "run `reels.py storyboard-draft <job>`, fill it, save as storyboard.json — SKILL §5",
    "gen_top": "write the upper panel as code: remotion/src/reels/scenes/<job>.tsx (Claude renders it; no video generator) — SKILL §6",
    "gen_clone": "MAGI-2 via MCP, one take per clone segment in shots.json (run `reels.py shots <job>`): audio = that segment's file; hf gate → submit → hf record → ASR check → hf attach — SKILL §7",
}


def inputs(J, s, placeholder=False):
    """Hash of what a stage consumes: a done stage is skipped while this is unchanged (checkpoint/resume)."""
    d = jdir(J["id"]); it = srcdir(J["source_id"]); sb, cj, sj = d / "storyboard.json", d / "cues.json", d / "shots.json"
    return {"source": lambda: fhash(it / "transcript.txt", it / "numbers.md"),
            "script": lambda: fhash(d / f"{ACT}.txt", d / "script.md", d / "caption.txt"),
            "voice": lambda: fhash(d / f"{ACT}.txt"),
            "storyboard": lambda: fhash(sb, cj),
            "sound": lambda: fhash(sb, cj),
            "gen_top": lambda: fhash(sb, sj),
            "gen_clone": lambda: fhash(sb, sj),
            "compose": lambda: fhash(sb, cj, sj, d / "sound.json", d / "sound" / "picks.json", d / "audio" / f"{ACT}.wav",
                                     SCENES / f"{J['id']}.tsx", ROOT / "remotion" / "src" / "reels" / "ReelSplit.tsx", *sorted(SCENES.glob("*.json"))) + ("P" if placeholder else ""),
            "qc": lambda: fhash(d / "out" / ("layout_check.mp4" if J.get("placeholder") else "final.mp4")),
            "package": lambda: fhash(d / "qc.json", d / "caption.txt", d / "edits.json")}[s]()


def run(job, placeholder=False):
    with lock(job):
        J = load(job)
        for s in STAGES:
            st = J["stages"][s]
            if placeholder and s in ("gen_top", "gen_clone"):
                st.update(status="skipped (placeholder)"); continue
            h = inputs(J, s, placeholder)
            if st["status"] == "done" and st.get("in_hash") == h and s not in AGENT: continue
            try:
                st_compose(J, placeholder) if s == "compose" else RUN[s](J)
                st.update(status="done", in_hash=inputs(J, s, placeholder) if s in ("voice", "qc") else h, at=now(), error=None)
                if s != "package": J["status"] = f"{s} done"
                save(J)
            except Blocked as e:
                st.update(status="blocked", error=str(e), at=now()); J["status"] = f"blocked at {s}"; save(J)
                print(f"[{job}] BLOCKED at {s}: {e}")
                if s in NEXT: print("NEXT (agent):", NEXT[s])
                return False
            except Exception as e:
                st["attempts"] = st.get("attempts", 0) + 1; st.update(status="error", error=f"{type(e).__name__}: {e}"[:2000], at=now())
                J["status"] = f"error at {s}"; save(J); print(f"[{job}] ERROR at {s}: {e}"); return False
        print(f"[{job}] {J['status']}"); return True


def status(job=None):
    if job:
        J = load(job); print(json.dumps({k: J[k] for k in ("id", "status", "language", "target_sec", "source_url") if k in J}, ensure_ascii=False))
        for s in STAGES: st = J["stages"][s]; print(f"  {s:10s} {st['status']:24s} {(st.get('error') or '')[:140]}")
        tot, _ = spent(ledger(job)); print(f"  higgsfield committed: {tot:g} credits"); return
    for p in sorted(JOBS.glob("ig_*")):
        J = json.loads((p / "job.json").read_text()); print(f"{J['id']:28s} {J['status']:30s} {J['language']} {J['target_sec']}s")


def batch(mx, addk=0):
    os.environ.setdefault("REELS_BATCH", datetime.datetime.now().strftime("b%Y%m%d%H%M"))
    for src in eligible_sources()[:addk]: add(src)
    n = 0
    jobs = sorted((json.loads((p / "job.json").read_text()) for p in JOBS.glob("ig_*")), key=lambda J: (J.get("priority", 0), J["created"]))
    for J in jobs:
        if J["status"] in ("ready_for_review", "approved", "published"): continue
        if n >= mx: break
        run(J["id"]); n += 1
    print(f"batch {os.environ['REELS_BATCH']}: {n} job(s) advanced (cap {mx})")


def main():
    ap = argparse.ArgumentParser(); sp = ap.add_subparsers(dest="cmd", required=True)
    a = sp.add_parser("add"); a.add_argument("src"); a.add_argument("--variant", default="a"); a.add_argument("--lang"); a.add_argument("--target", type=float)
    a.add_argument("--angle"); a.add_argument("--cta"); a.add_argument("--first", action="store_true")
    ig = sp.add_parser("ingest"); ig.add_argument("url"); ig.add_argument("--first", action="store_true")
    r = sp.add_parser("run"); r.add_argument("job"); r.add_argument("--placeholder", action="store_true")
    s = sp.add_parser("status"); s.add_argument("job", nargs="?")
    b = sp.add_parser("batch"); b.add_argument("--max", type=int, required=True); b.add_argument("--add", type=int, default=0)
    for c in ("storyboard-draft", "shots", "estimate", "approve"): x = sp.add_parser(c); x.add_argument("job")
    rs = sp.add_parser("reset"); rs.add_argument("job"); rs.add_argument("stage", choices=STAGES)
    h = sp.add_parser("hf"); hs = h.add_subparsers(dest="hcmd", required=True)
    g = hs.add_parser("gate"); g.add_argument("job"); g.add_argument("shot"); g.add_argument("--est-credits", type=float)
    rc = hs.add_parser("record"); rc.add_argument("job"); rc.add_argument("shot"); rc.add_argument("--remote-id", required=True); rc.add_argument("--status", required=True)
    for k in ("--billed-credits", "--est-credits", "--billed-usd", "--fps"): rc.add_argument(k, type=float)
    for k in ("--model", "--res", "--note"): rc.add_argument(k)
    rc.add_argument("--charged", action="store_true")
    pe = hs.add_parser("pending"); pe.add_argument("job")
    at = hs.add_parser("attach"); at.add_argument("job"); at.add_argument("shot"); at.add_argument("file")
    A = ap.parse_args()
    try:
        if A.cmd == "add": add(A.src, A.variant, A.lang, A.target, A.angle, A.cta, -1 if A.first else 0)
        elif A.cmd == "ingest": ingest(A.url, A.first)
        elif A.cmd == "run": sys.exit(0 if run(A.job, A.placeholder) else 2)
        elif A.cmd == "status": status(A.job)
        elif A.cmd == "batch": batch(A.max, A.add)
        elif A.cmd == "reset":  # redo from <stage> on the next run (paid footage and its ledger are kept)
            with lock(A.job):
                J = load(A.job)
                for st in STAGES[STAGES.index(A.stage):]:
                    if st not in ("gen_top", "gen_clone"): J["stages"][st].update(status="pending", in_hash=None)
                save(J); print("reset", A.job, "from", A.stage)
        elif A.cmd == "storyboard-draft": storyboard_draft(A.job)
        elif A.cmd == "shots": print(json.dumps(shots(A.job), ensure_ascii=False, indent=1))
        elif A.cmd == "estimate":
            sh = json.loads((jdir(A.job) / "shots.json").read_text()); C = cfg(); tot = 0; unknown = False
            for k, s in sh.items():
                p = price(s); unknown |= p is None; tot += p or 0
                print(f"{k:14s} {s['panel']:6s} need {s['need_sec']:5.2f}s  gen {s['gen_sec']:3d}s  est {'?' if p is None else f'{p:g} cr'}")
            r = C["budget"]["max_auto_retries"]
            print(f"footage to generate: {sum(s['gen_sec'] for s in sh.values())} s; first pass: {'UNKNOWN (price not read from MCP)' if unknown else f'{tot:g} credits'}; "
                  f"worst case with {r} retry/shot: {'UNKNOWN' if unknown else f'{tot * (1 + r):g}'}; cap per reel: {C['budget']['higgsfield_credits_per_reel']}")
        elif A.cmd == "approve":
            with lock(A.job):
                J = load(A.job)
                if J["status"] != "ready_for_review": sys.exit(f"{A.job} is '{J['status']}', not ready_for_review")
                J["status"] = "approved"; J["approved_at"] = now(); save(J); print("approved", A.job)
        elif A.cmd == "hf":
            if A.hcmd == "gate": print(f"OK: allowed, est {gate(A.job, A.shot, A.est_credits):g} credits")
            elif A.hcmd == "record":
                record(A.job, A.shot, A.remote_id, A.status, billed_credits=A.billed_credits, billed_usd=A.billed_usd, est_credits=A.est_credits, model=A.model,
                       resolution=A.res, fps=A.fps, note=A.note, charged=A.charged or None)
            elif A.hcmd == "pending":
                _, last = spent(ledger(A.job))
                for e in last.values():
                    if e.get("status") in ACTIVE - {"completed"} or (e.get("status") == "completed" and not json.loads((jdir(A.job) / "shots.json").read_text()).get(e["shot"], {}).get("file")):
                        print(e["shot"], e["remote_id"], e["status"], e.get("ts"))
            elif A.hcmd == "attach": attach(A.job, A.shot, A.file)
    except Blocked as e:
        sys.exit(f"BLOCKED: {e}")


if __name__ == "__main__":
    main()
