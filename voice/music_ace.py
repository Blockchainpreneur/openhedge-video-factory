"""Music beds from ACE-Step 1.5 (MIT, local on the box) -- replaces the ElevenLabs music API (user rule 2026-12-15:
music NEVER from ElevenLabs; the credits are for the voice). Drop-in: writes <ver_dir>/sound/music_NN.mp3 exactly where
`sound.py mixsh` / render/box_render.sh expect them (loudness-matched like the v1 beds, -17.5 dBFS-RMS, peaks <= -1 dBFS).

Usage (Mac):
  python3 voice/music_ace.py plan <ver_dir> <cues.json> [--max-chunk 60]          # chunk plan + time estimate, no box calls
  python3 voice/music_ace.py gen  <ver_dir> <cues.json> [--takes 2] [--seg 0,3] [--max-chunk 60] [--no-pull] [--tag NAME]
      -> box: /root/qv/music_work/<tag>/ (detached: setsid nohup; one worker per segment, each under
         `flock /root/qv/render.lock nice -n 19`, so it never overlaps a Remotion render: ACE peaks at ~14.7 GB RAM)
      -> pulls back ONLY sound/music_NN.mp3 + merges sound/picks.json (takes/chunks stay on the box, nothing big on the Mac).
      An existing music_NN.mp3 is never regenerated. Rerunning the same command is safe: it re-attaches to a running job
      (flock run.lock), pulls finished outputs, or resumes (finished chunk wavs on the box are reused).
  python3 voice/music_ace.py pull <ver_dir> <cues.json> [--tag NAME] [--seg 0,3]  # fetch finished outputs only

SHARED LIBRARY (default since 2026-12-16: ~1 h of box time per ACE segment was serialising every video behind render.lock):
  python3 voice/music_ace.py fromlib <ver_dir> <cues.json> [--seg 0,3] [--tag NAME] [--no-pull]
      -> assembles every missing sound/music_NN.mp3 from voice/music_lib/<mood>.mp3 in seconds, no model, no lock:
         one bed per act (mood from sound.json), looped from a random offset, per-act gain automation + light EQ,
         3 s equal-power crossfades on act boundaries, finished like the ACE beds (-17.5 dBFS-RMS, peaks <= -1 dBFS,
         1.5 s fade-out). Variation is seeded by the tag, so a rerun is identical and two videos never sound the same.
         `sound.py gen` / `music_ace.py gen` use fromlib unless --ace is passed.
  python3 voice/music_ace.py libgen <mood>[,<mood>...] [--secs 96] [--variant NAME]   # add/replace beds with ACE (box, under the lock, 1 take)
  python3 voice/music_ace.py libpull                                                  # box /root/qv/music_lib -> voice/music_lib (mp3 + index.json)
Box only:
  <venv>/python music_ace.py worker <job.json> <NN>
  <venv>/python music_ace.py libgen-worker <libjob.json>      # raw chunk wavs, one model init, under the lock
  <py>      music_ace.py libbuild <libsrc.json>                 # chunk wavs -> loopable <mood>.mp3 + index.json (numpy, seconds)
  <py>      music_ace.py fromlib-worker <fl.json>               # library -> out/music_NN.mp3 + picks_music_NN.json

Plan (same inputs and spans as sound.py): segment = [start(from) - 0.5, end(to) + 1.5]; inside it one chunk per act
(the arc changes on act boundaries), acts longer than --max-chunk are split into equal parts generated from the same
prompt with a different seed (loop-extend), acts shorter than 8 s merge into a neighbour. Each chunk is generated
`keep + 5.5 s` long (ACE leaves a near-silent tail) and cut to `keep`; chunks are joined with equal-power (qsin)
crossfades with apt ffmpeg: 3 s on act boundaries, 4 s inside an act. Every take is scored with sndscore.music_metrics
(dynamics, onsets, spectral balance) on the kept part; the best take per chunk is used. Prompts: house identity +
mood styles, concrete instrumentation/BPM/key, instrumental, never artist names (no negative prompt: turbo runs at
guidance 1.0, and naming the negatives would summon them).
"""
import json, os, sys, pathlib, subprocess, time, hashlib, shutil

ROOT = pathlib.Path(__file__).resolve().parent
BOX = os.environ.get("QV_BOX", "user@your-render-server")
ACE = "/root/qv/music_test"                       # repo + checkpoints + venv from the 2026-12-15 feasibility test
ACEPY = f"{ACE}/venv/bin/python"
WORK = "/root/qv/music_work"
LOCK = "/root/qv/render.lock"
MIN_FREE_GB = max(19, int(os.environ.get("QV_MUSIC_MIN_FREE_GB", 20)))  # box disk floor is 19 GB free: never start below 20 (a job writes only ~30 MB/segment)
MIN_MEM_GB = 17       # ACE peak RSS ~14.7 GB; render.lock does NOT cover other agents' bundles/stills (2026-12-16 test was OOM-killed at 16)
TAIL = 5.5            # extra seconds generated and cut (ACE leaves a 1.8-5 s quiet ending; 3.5 was short on 2026-12-16)
XF_ACT, XF_LOOP, PAD = 3.0, 4.0, 0.6
MIN_GEN, MIN_CHUNK = 10.0, 8.0
STEPS = 8
LIBDIR = ROOT / "music_lib"          # repo copy (mp3 + index.json only)
BOXLIB = "/root/qv/music_lib"        # box copy, read by fromlib-worker
LIBWORK = f"{WORK}/lib"              # raw ACE chunk wavs for the library (box)
BOXPY = "/root/qv/yt/bin/python"     # numpy + apt ffmpeg: enough for libbuild / fromlib-worker
LIB_MOODS = ["tense", "curious", "build", "suspense", "dark", "hopeful", "swell", "warm"]
LIB_XF = 4.0                         # loop crossfade (tail into head) inside a bed
LIB_ALIAS = {"prompt": "build"}      # legacy free-prompt segments use the build bed

# ---------- plan (Mac + box) ----------
def caption_for(styles, bpm, key):
    seen = []; [seen.append(s) for s in styles if s and s not in seen]
    return ", ".join(seen + [f"{bpm} BPM", f"key of {key}", "instrumental, no vocals, no singing"])

def build(S, P, max_chunk=60.0):
    """-> list of segments: {i, a, b, dur, bpm, key, chunks:[{act, mood, n, keep, gen, xf, caption}]}"""
    import sound  # HOUSE / MOODS / seg_span live in sound.py (single source of truth)
    house = {**sound.HOUSE, **S.get("house", {})}
    acts = list(P); segs = []
    for i, m in enumerate(S.get("music", [])):
        a, b = sound.seg_span(m, P); i0, i1 = acts.index(m["from"]), acts.index(m["to"])
        cfg = m.get("sections", {}); legacy = "prompt" in m and "mood" not in m and not cfg
        first = m.get("mood") or (lambda c: c if isinstance(c, str) else (c or {}).get("mood"))(cfg.get(acts[i0])) or "build"
        bpm = m.get("bpm", sound.MOODS.get(first, {}).get("bpm", 100)); key = m.get("key", house["key"])
        spans = []
        for k in range(i0, i1 + 1):
            act = acts[k]; s0 = a if k == i0 else P[act][0]; s1 = b if k == i1 else P[acts[k + 1]][0]
            c = cfg.get(act, m.get("mood", first)); c = {"mood": c} if isinstance(c, str) else c
            mood = c.get("mood", first)
            if legacy: styles = [m["prompt"]]
            else: styles = list(house["styles"]) + m.get("styles", []) + sound.MOODS.get(mood, {}).get("styles", []) + c.get("styles", [])
            spans.append({"act": act, "mood": "prompt" if legacy else mood, "n": s1 - s0, "caption": caption_for(styles, bpm, key)})
        j = 0  # merge acts shorter than MIN_CHUNK into a neighbour
        while len(spans) > 1 and j < len(spans):
            if spans[j]["n"] < MIN_CHUNK:
                t = j - 1 if j > 0 else j + 1; spans[t]["n"] += spans[j]["n"]; spans.pop(j); j = 0; continue
            j += 1
        ch = []
        for sp in spans:
            parts = max(1, int(-(-sp["n"] // max_chunk)))
            for p in range(parts):
                ch.append({"act": sp["act"] + (f" part {p + 1}/{parts}" if parts > 1 else ""), "mood": sp["mood"], "n": sp["n"] / parts,
                           "caption": sp["caption"], "xf": XF_LOOP if p < parts - 1 else XF_ACT})
        for k, c in enumerate(ch):
            last = k == len(ch) - 1
            c["xf"] = 0.0 if last else c["xf"]
            c["keep"] = round(c["n"] + (PAD if last else c["xf"]), 3)
            c["gen"] = round(max(MIN_GEN, c["keep"] + TAIL), 1)
        segs.append({"i": i, "a": round(a, 3), "b": round(b, 3), "dur": round(b - a, 3), "bpm": bpm, "key": key, "chunks": ch})
    return segs

def est_s(seg, takes):  # measured 2026-12-15 on the box (8 cores, CPU torch): 10 s -> 60 s, 60 s -> 280 s; init ~75 s
    return 75 + takes * sum(16 + 4.4 * c["gen"] for c in seg["chunks"])

def seed_for(tag, i, k, t):
    return int(hashlib.sha1(f"{tag}|{i}|{k}|{t}".encode()).hexdigest()[:7], 16)

# ---------- box worker ----------
def ace_model(quant, label):
    """-> lazy getter: the ACE-Step handler is initialised on first use only (finished chunk wavs need no model)."""
    h = None
    def get():
        nonlocal h
        if h is None:
            from acestep.handler import AceStepHandler
            h = AceStepHandler(); t = time.time()
            msg, ok = h.initialize_service(project_root=f"{ACE}/repo", config_path="acestep-v15-turbo", device="cpu", offload_to_cpu=False, quantization=quant)
            print(f"[{label}] model init ok={ok} quant={quant} {time.time() - t:.0f}s", flush=True)
            if not ok: sys.exit("ACE-Step init failed: " + str(msg)[-400:])
        return h
    return get

def ace_take(h, caption, bpm, key, dur, seed, wav, tmp):
    """One text2music take (instrumental) -> wav. Returns the seed the model reports."""
    from acestep.llm_inference import LLMHandler
    from acestep.inference import GenerationParams, GenerationConfig, generate_music
    p = GenerationParams(task_type="text2music", thinking=False, caption=caption, lyrics="[Instrumental]", instrumental=True,
                         bpm=bpm, keyscale=key, duration=dur, inference_steps=STEPS, guidance_scale=1.0, seed=seed)
    tmp = pathlib.Path(tmp); tmp.mkdir(exist_ok=True)
    r = generate_music(h, LLMHandler(), params=p, config=GenerationConfig(batch_size=1, audio_format="wav", use_random_seed=False, seeds=[seed]), save_dir=str(tmp))
    if not r.success or not r.audios: sys.exit(f"[{pathlib.Path(wav).name}] generation failed: {r.status_message}")
    got = r.audios[0].get("params", {}).get("seed")
    shutil.move(r.audios[0]["path"], wav); shutil.rmtree(tmp, ignore_errors=True)
    return got

def eff_end_s(x, sc):
    """Seconds until the audio goes quiet for good (last 100 ms frame within 35 dB of the loudest)."""
    import numpy as np
    L = sc.db(sc.frames_rms(x.mean(axis=1), int(0.1 * sc.SR), int(0.1 * sc.SR)))
    alive = np.nonzero(L > L.max() - 35)[0]
    return float((alive[-1] + 1) * 0.1) if len(alive) else 0.0

def xfade(a, b, n):
    """Equal-power crossfade: last n samples of a into the first n of b."""
    import numpy as np
    n = int(min(n, len(a), len(b))); t = np.linspace(0, 1, n, dtype=np.float32)[:, None]
    return np.concatenate([a[: len(a) - n], a[len(a) - n:] * np.cos(t * np.pi / 2) + b[:n] * np.sin(t * np.pi / 2), b[n:]])

def libgen_worker(job_path):
    """Box, under render.lock: raw ACE chunk wavs for library beds, one model init for all of them, 1 take each."""
    os.environ.setdefault("HF_HUB_OFFLINE", "1"); os.environ.setdefault("TRANSFORMERS_OFFLINE", "1")
    sys.path.insert(0, f"{ACE}/repo")
    J = json.load(open(job_path)); cd = pathlib.Path(job_path).resolve().parent / "chunks"; cd.mkdir(exist_ok=True)
    model = ace_model(J.get("quant"), "lib"); t0 = time.time()
    for b in J["beds"]:
        for k, c in enumerate(b["chunks"]):
            wav = cd / f"{b['name']}_c{k:02d}.wav"
            if wav.exists() and wav.stat().st_size > 100000: continue
            tg = time.time(); got = ace_take(model(), b["caption"], b["bpm"], b["key"], c["gen"], c["seed"], wav, cd / f"tmp_{b['name']}_{k}")
            print(f"[lib] {b['name']} chunk {k}/{len(b['chunks'])} {c['gen']}s seed {c['seed']} (model {got}) {time.time() - tg:.0f}s", flush=True)
    print(f"[lib] generation done {time.time() - t0:.0f}s", flush=True)

def libbuild(src_path):
    """Box, seconds, no model: chunk wavs -> one loopable bed per entry: each chunk cut at min(keep, end of sound - 0.3 s),
    chunks joined with 3 s equal-power crossfades, capped at max_s + LIB_XF, then the last LIB_XF s are crossfaded into
    the head (the file wraps seamlessly), loudness-matched like the v1/ACE beds (-17.5 dBFS-RMS, peaks <= -1 dBFS)."""
    import numpy as np
    sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent)); import sndscore as sc
    J = json.load(open(src_path)); out = pathlib.Path(J["out"]); out.mkdir(parents=True, exist_ok=True)
    ip = out / "index.json"; idx = json.load(open(ip)) if ip.exists() else {}
    for b in J["beds"]:
        y = None; used = []; cap = (b.get("max_s", 120) + LIB_XF) * sc.SR
        for s in b["sources"]:
            if y is not None and len(y) >= cap: break
            x = sc.decode(s["wav"]); e = eff_end_s(x, sc); keep = min(s["keep"], e - 0.3) if e > 1 else s["keep"]
            x = x[: int(keep * sc.SR)]; y = x if y is None else xfade(y, x, XF_ACT * sc.SR)
            used.append({**{k: v for k, v in s.items() if k != "wav"}, "file": pathlib.Path(s["wav"]).name, "used_s": round(keep, 2)})
        y = y[: int(cap)]; n = int(LIB_XF * sc.SR)
        if len(y) / sc.SR < b.get("min_s", 60) + LIB_XF: print(f"[lib] WARNING {b['name']}: only {len(y) / sc.SR:.1f}s of source", flush=True)
        t = np.linspace(0, 1, n, dtype=np.float32)[:, None]
        z = y[: len(y) - n].copy(); z[:n] = y[len(y) - n:] * np.cos(t * np.pi / 2) + y[:n] * np.sin(t * np.pi / 2)
        g = sc.loudness_gain(z, -17.5); z = z * 10 ** (g / 20); pk = np.abs(z).max()
        if pk > 0.89: z *= 0.89 / pk
        sc.encode(z, out / f"{b['name']}.mp3", "192k")
        idx[b["name"]] = {"mood": b["mood"], "file": f"{b['name']}.mp3", "bpm": b["bpm"], "key": b["key"], "dur": round(len(z) / sc.SR, 2),
                          "loop_xf_s": LIB_XF, "gain_db": round(float(g), 2), "caption": b["caption"], "sources": used,
                          "metrics": sc.music_metrics(z), "built": time.strftime("%Y-%m-%d %H:%M UTC", time.gmtime()), "engine": "ACE-Step 1.5 turbo (MIT), 8 steps, guidance 1.0"}
        print(f"[lib] built {b['name']}.mp3 ({b['mood']}) {len(z) / sc.SR:.1f}s from {len(used)} chunks, gain {g:+.1f} dB", flush=True)
    json.dump(dict(sorted(idx.items())), open(ip, "w"), indent=1)

def fromlib_worker(fl_path):
    """Box, seconds, no model, no lock: assemble out/music_NN.mp3 for each segment from the library beds."""
    import numpy as np, random, math
    here = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(here)); import sndscore as sc
    J = json.load(open(fl_path)); lib = pathlib.Path(J.get("lib", BOXLIB)); idx = json.load(open(lib / "index.json"))
    od = here / "out"; od.mkdir(exist_ok=True); cache = {}
    def bed(name):
        if name not in cache: cache[name] = sc.decode(lib / idx[name]["file"])
        return cache[name]
    for seg in J["segments"]:
        i = seg["i"]; NN = f"music_{i:02d}"; rng = random.Random(seed_for(J["tag"], i, 997, 0)); parts = []; log = []
        tmp = od / f"tmp_{NN}"; tmp.mkdir(exist_ok=True); prev = None
        for k, c in enumerate(seg["chunks"]):
            mood = LIB_ALIAS.get(c["mood"], c["mood"]); names = sorted(n for n, v in idx.items() if v["mood"] == mood)
            if not names: sys.exit(f"[{NN}] library has no '{mood}' bed: run music_ace.py libgen {mood}")
            name = rng.choice(names); x = bed(name); L = len(x); need = int(round(c["keep"] * sc.SR))
            off = rng.randrange(L)                                                            # loop from a random offset (seamless wrap)
            if prev and prev[0] == name: off = (prev[1] + rng.randrange(L // 4, L // 2)) % L  # same bed as the previous act: jump ahead, never restart the same passage
            prev = (name, (off + need - int(seg["chunks"][k]["xf"] * sc.SR)) % L)
            y = x[(off + np.arange(need)) % L]
            tt = np.arange(need, dtype=np.float32) / sc.SR; A = rng.uniform(0.8, 1.8); Pd = rng.uniform(9, 23); ph = rng.uniform(0, 2 * math.pi)
            ramp = rng.uniform(-1.0, 1.5); gdb = A * np.sin(2 * math.pi * tt / Pd + ph) + ramp * tt / max(1.0, tt[-1])  # slow gain automation, pitch-neutral
            y = y * (10 ** (gdb / 20))[:, None]
            eq = {"f": round(math.exp(rng.uniform(math.log(250), math.log(3500)))), "g": round(rng.uniform(-2.5, 2.0), 2),
                  "shelf": round(rng.uniform(-2.0, 1.0), 2), "lp": round(rng.uniform(10000, 17000))}
            w = tmp / f"c{k:02d}.wav"
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(sc.SR), "-ac", "2", "-i", "-", "-c:a", "pcm_f32le", str(w)],
                           input=np.ascontiguousarray(y, np.float32).tobytes(), check=True)
            parts.append((w, eq))
            log.append({"act": c["act"], "mood": c["mood"], "bed": name, "offset_s": round(off / sc.SR, 2), "keep_s": c["keep"], "xf_s": c["xf"],
                        "gain_lfo_db": round(A, 2), "gain_period_s": round(Pd, 1), "gain_ramp_db": round(ramp, 2), "eq": eq})
        ins = []; f = []
        for k, (w, eq) in enumerate(parts):
            ins += ["-i", str(w)]
            f.append(f"[{k}:a]equalizer=f={eq['f']}:t=q:w=1.0:g={eq['g']},highshelf=f=7000:g={eq['shelf']},lowpass=f={eq['lp']},asetpts=PTS-STARTPTS[c{k}]")
        cur = "[c0]"
        for k in range(1, len(parts)):
            f.append(f"{cur}[c{k}]acrossfade=d={seg['chunks'][k - 1]['xf']:.2f}:c1=qsin:c2=qsin[j{k}]"); cur = f"[j{k}]"
        f.append(f"{cur}anull[out]"); joined = tmp / "joined.wav"
        subprocess.run(["ffmpeg", "-v", "error", "-y", *ins, "-filter_complex", ";".join(f), "-map", "[out]", "-c:a", "pcm_f32le", str(joined)], check=True)
        x = sc.decode(joined); need = int((seg["dur"] + 0.5) * sc.SR)                       # finish exactly like the ACE worker
        if len(x) < need: x = np.concatenate([x, x[: need - len(x)]])
        x = x[:need]; g = sc.loudness_gain(x, -17.5); y = x * 10 ** (g / 20); pk = np.abs(y).max()
        if pk > 0.89: y *= 0.89 / pk
        fo = int(1.5 * sc.SR); y[-fo:] *= np.linspace(1, 0, fo)[:, None]
        sc.encode(y, od / f"{NN}.mp3", "192k"); shutil.rmtree(tmp, ignore_errors=True)
        rec = {"chosen": f"music_lib ({len(parts)} beds)", "engine": {"source": "voice/music_lib (ACE-Step 1.5 beds)", "assembler": "music_ace.fromlib", "tag": J["tag"]},
               "gain_db": round(float(g), 2), "dur_s": round(len(y) / sc.SR, 2), "seg_s": seg["dur"], "whole": sc.music_metrics(y), "chunks": log}
        json.dump({NN: rec}, open(od / f"picks_{NN}.json", "w"), indent=1)
        print(f"[{NN}] fromlib {len(parts)} beds {len(y) / sc.SR:.1f}s gain {g:+.1f} dB: " + ", ".join(f"{l['act']}={l['bed']}@{l['offset_s']}s" for l in log), flush=True)

def worker(job_path, i):
    os.environ.setdefault("HF_HUB_OFFLINE", "1"); os.environ.setdefault("TRANSFORMERS_OFFLINE", "1")
    sys.path.insert(0, str(pathlib.Path(job_path).resolve().parent)); sys.path.insert(0, f"{ACE}/repo")
    import numpy as np, sndscore as sc
    J = json.load(open(job_path)); seg = next(s for s in J["segments"] if s["i"] == i); takes = J["takes"]
    wd = pathlib.Path(job_path).resolve().parent; cd = wd / "chunks"; od = wd / "out"; cd.mkdir(exist_ok=True); od.mkdir(exist_ok=True)
    NN = f"music_{i:02d}"; t0 = time.time(); gen_s = []
    model = ace_model(J.get("quant"), NN)
    picked = []; log = []
    for k, c in enumerate(seg["chunks"]):
        res = []
        for t in range(takes):
            seed = seed_for(J["tag"], i, k, t); wav = cd / f"{NN}_c{k:02d}_t{t}.wav"
            if not (wav.exists() and wav.stat().st_size > 100000):
                tg = time.time(); got = ace_take(model(), c["caption"], seg["bpm"], seg["key"], c["gen"], seed, wav, cd / f"tmp_{NN}_{k}_{t}")
                gen_s.append(time.time() - tg)
                print(f"[{NN}] chunk {k} ({c['act']}, {c['mood']}, {c['gen']}s) take {t} seed {seed} (model seed {got}) {time.time() - tg:.0f}s", flush=True)
            x = sc.decode(wav); dur = len(x) / sc.SR
            eff_end = eff_end_s(x, sc)
            xk = x[: int(c["keep"] * sc.SR)]; met = sc.music_metrics(xk)
            met.update(seed=seed, gen_dur=round(dur, 2), eff_end=round(float(eff_end), 2), tail_quiet_s=round(dur - float(eff_end), 2),
                       short=bool(eff_end < c["keep"] - 0.5), md5=hashlib.md5(wav.read_bytes()).hexdigest()[:10])
            if met["short"]: met["score"] = round(met["score"] - 0.5, 4)  # audio dies before the cut: crossfade would sag
            res.append((met, wav))
        best = max(res, key=lambda r: r[0]["score"]); picked.append(best[1])
        if all(r[0]["short"] for r in res): print(f"[{NN}] WARNING chunk {k}: every take goes quiet before the cut (tail > TAIL): the bed may dip here", flush=True)
        log.append({"act": c["act"], "mood": c["mood"], "keep_s": c["keep"], "gen_s": c["gen"], "xf_s": c["xf"], "caption": c["caption"],
                    "chosen": best[1].name, "takes": {r[1].name: r[0] for r in res}})
        print(f"[{NN}] chunk {k} -> {best[1].name} " + " ".join(f"{r[1].name}:{r[0]['score']:.3f}" for r in res), flush=True)
    # join: cut each chunk to keep (drops ACE's quiet tail), equal-power crossfades
    joined = wd / f"{NN}_joined.wav"; ins = []; f = []
    for k, (c, w) in enumerate(zip(seg["chunks"], picked)):
        ins += ["-i", str(w)]; f.append(f"[{k}:a]aresample=44100,aformat=channel_layouts=stereo,atrim=0:{c['keep']:.3f},asetpts=PTS-STARTPTS[c{k}]")
    cur = "[c0]"
    for k in range(1, len(picked)):
        xf = seg["chunks"][k - 1]["xf"]; nxt = f"[j{k}]"
        f.append(f"{cur}[c{k}]acrossfade=d={xf:.2f}:c1=qsin:c2=qsin{nxt}"); cur = nxt
    f.append(f"{cur}anull[out]")
    subprocess.run(["ffmpeg", "-v", "error", "-y", *ins, "-filter_complex", ";".join(f), "-map", "[out]", "-c:a", "pcm_s16le", str(joined)], check=True)
    # finish like sndscore.cmd_music (v1 bed level) + exact length >= segment + short fade-out
    x = sc.decode(joined); need = int((seg["dur"] + 0.5) * sc.SR)
    if len(x) < need: print(f"[{NN}] WARNING padded {(need - len(x)) / sc.SR:.2f}s of silence", flush=True); x = np.concatenate([x, np.zeros((need - len(x), 2), np.float32)])
    x = x[:need]; g = sc.loudness_gain(x, -17.5); y = x * 10 ** (g / 20); pk = np.abs(y).max()
    if pk > 0.89: y *= 0.89 / pk
    fo = int(1.5 * sc.SR); y[-fo:] *= np.linspace(1, 0, fo)[:, None]
    sc.encode(y, od / f"{NN}.mp3", "192k"); joined.unlink()
    whole = sc.music_metrics(y)
    rec = {"chosen": f"ace-step-1.5-turbo ({len(picked)} chunks)", "engine": {"model": "ACE-Step 1.5 turbo", "quant": J.get("quant"), "steps": STEPS, "guidance": 1.0, "lm": False, "licence": "MIT"},
           "gain_db": round(float(g), 2), "dur_s": round(len(y) / sc.SR, 2), "seg_s": seg["dur"], "bpm": seg["bpm"], "key": seg["key"],
           "whole": whole, "gen_seconds": [round(s) for s in gen_s], "wall_s": round(time.time() - t0), "chunks": log,
           "takes": {f"{l['chosen']}": l["takes"][l["chosen"]] for l in log}}
    json.dump({NN: rec}, open(od / f"picks_{NN}.json", "w"), indent=1)
    print(f"[{NN}] done {len(y) / sc.SR:.1f}s gain {g:+.1f} dB wall {time.time() - t0:.0f}s", flush=True)

# ---------- Mac orchestration ----------
def ssh(cmd, check=True, capture=False):
    return subprocess.run(["ssh", "-o", "ServerAliveInterval=30", BOX, cmd], check=check, capture_output=capture, text=True)

def load(vd, cj):
    import sound
    S = json.load(open(vd / "sound.json")); P, _ = sound.plan(json.load(open(cj))); return S, P

def default_tag(vd):
    vd = vd.resolve(); return f"{vd.parent.name}_{vd.name}".replace(" ", "_")

STEP_SH = """#!/bin/bash
# step.sh <i> <t_wait_start>: runs while holding the render lock (one ACE worker = ~14.7 GB peak)
NN=$(printf %02d "$1")
echo "[music_$NN] lock acquired after $(( $(date +%s) - $2 ))s"
# RAM is awaited BEFORE taking the lock (run.sh); if it dropped meanwhile, give the lock back (exit 75) instead of stalling renders
[ "$(awk '/MemAvailable/{print int($2/1048576)}' /proc/meminfo)" -lt MIN_MEM ] && { echo "[music_$NN] RAM dropped below MIN_MEM GB after the lock: releasing"; exit 75; }
echo 1000 > /proc/self/oom_score_adj   # if the box runs out of RAM, the kernel kills ACE first, never the strategy lab (inherited by the worker)
HF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1 nice -n 19 /usr/bin/time -v -o time_$NN.txt ACEPY music_ace.py worker job.json "$1"
"""

def run_sh(tag, segs):
    mem = f"awk '/MemAvailable/{{print int($2/1048576)}}' /proc/meminfo"
    lines = ["#!/bin/bash", f"cd {WORK}/{tag}", "rm -f done failed", "fail=0"]
    for s in segs:
        NN = f"{s['i']:02d}"
        lines += [f"oom=0; while true; do",
                  f'  while [ "$({mem})" -lt {MIN_MEM_GB} ]; do sleep 30; done',
                  f'  echo "[music_{NN}] waiting for {LOCK} $(date -u +%T)"; tw=$(date +%s)',
                  f"  flock {LOCK} bash step.sh {s['i']} $tw; rc=$?",
                  f"  grep -E 'Elapsed|Maximum resident|signal' time_{NN}.txt 2>/dev/null | sed 's/^\\s*/[music_{NN}] /'",
                  f"  [ $rc = 75 ] && {{ sleep 60; continue; }}",
                  f"  if [ $rc != 0 ] && grep -q 'signal 9' time_{NN}.txt 2>/dev/null && [ $oom -lt 2 ]; then oom=$((oom+1)); rm -f time_{NN}.txt; echo \"[music_{NN}] OOM-killed (box RAM contention): retry $oom/2, finished chunks are reused\"; sleep 120; continue; fi",
                  f"  break; done",
                  f'[ $rc = 0 ] || {{ echo "[music_{NN}] FAILED rc=$rc"; fail=1; }}']
    lines += ['[ $fail = 0 ] && touch done || touch failed']
    return "\n".join(lines) + "\n"

def lib_beds(moods, secs=96.0, variant=None):
    """-> (libjob beds, libsrc beds) for new ACE library beds: house + mood styles at the mood's BPM, 1 take, chunks <= ~56 s
    (RAM is only measured up to ~65 s generations), crossfaded into one bed of `secs` loopable seconds."""
    import sound
    house = sound.HOUSE; job = []; src = []
    for mood in moods:
        if mood not in sound.MOODS: sys.exit(f"unknown mood {mood}: {sorted(sound.MOODS)}")
        name = f"{mood}_{variant}" if variant else mood; bpm = sound.MOODS[mood]["bpm"]; key = house["key"]
        cap = caption_for(list(house["styles"]) + sound.MOODS[mood]["styles"], bpm, key)
        tot = secs + LIB_XF; parts = max(1, int(-(-tot // 56))); keep = round(tot / parts + XF_ACT * (parts - 1) / parts + 0.5, 2)
        ch = [{"keep": keep, "gen": round(keep + TAIL, 1), "seed": seed_for(f"lib|{name}", 0, k, 0)} for k in range(parts)]
        job.append({"name": name, "mood": mood, "bpm": bpm, "key": key, "caption": cap, "chunks": ch})
        src.append({"name": name, "mood": mood, "bpm": bpm, "key": key, "caption": cap, "max_s": secs, "min_s": 90,
                    "sources": [{"wav": f"{LIBWORK}/chunks/{name}_c{k:02d}.wav", "keep": c["keep"], "job": "lib", "chunk": k, "seed": c["seed"]} for k, c in enumerate(ch)]})
    return job, src

def libgen(moods, secs=96.0, variant=None, quant=None):
    """Mac: add/replace library beds with ACE-Step on the box (one detached job under render.lock), then libpull."""
    job, src = lib_beds(moods, secs, variant)
    if ssh(f"mkdir -p {LIBWORK} && cd {LIBWORK} && flock -n run.lock true", check=False).returncode:
        sys.exit(f"a library job is already running: {BOX}:{LIBWORK}/run.log")
    free = int(ssh("df --output=avail -BG / | tail -1 | tr -dc 0-9", capture=True).stdout or 0)
    if free < MIN_FREE_GB: sys.exit(f"box disk {free} GB free < {MIN_FREE_GB} GB: not starting")
    tmp = pathlib.Path(os.environ.get("TMPDIR", "/tmp")) / "ace_lib"; tmp.mkdir(parents=True, exist_ok=True)
    (tmp / "libjob.json").write_text(json.dumps({"tag": "lib", "quant": quant, "beds": job}, indent=1))
    (tmp / "libsrc.json").write_text(json.dumps({"out": BOXLIB, "beds": src}, indent=1))
    mem = "awk '/MemAvailable/{print int($2/1048576)}' /proc/meminfo"
    (tmp / "run.sh").write_text("\n".join([
        "#!/bin/bash", f"cd {LIBWORK}", "rm -f done failed",
        f'while [ "$({mem})" -lt {MIN_MEM_GB} ]; do sleep 30; done',
        f"flock {LOCK} bash -c 'echo 1000 > /proc/self/oom_score_adj; HF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1 nice -n 19 {ACEPY} music_ace.py libgen-worker libjob.json' || {{ touch failed; exit 1; }}",
        f"nice -n 19 {BOXPY} music_ace.py libbuild libsrc.json && rm -f chunks/*.wav && touch done || touch failed", ""]))
    subprocess.run(["rsync", "-a", str(ROOT / "music_ace.py"), str(ROOT / "sndscore.py"), *(str(tmp / n) for n in ("libjob.json", "libsrc.json", "run.sh")), f"{BOX}:{LIBWORK}/"], check=True)
    shutil.rmtree(tmp, ignore_errors=True)
    ssh(f"cd {LIBWORK} && setsid nohup flock -n run.lock bash run.sh >> run.log 2>&1 < /dev/null & echo started")
    print(f"library job: {BOX}:{LIBWORK}/run.log ({len(job)} beds, ~{secs:.0f}s each, 1 take)", flush=True)
    while time.sleep(30) or ssh(f"cd {LIBWORK} && ! flock -n run.lock true", check=False).returncode == 0: pass
    if ssh(f"test -e {LIBWORK}/done", check=False).returncode: sys.exit(f"library job failed: {BOX}:{LIBWORK}/run.log")
    libpull()

def libpull():
    LIBDIR.mkdir(exist_ok=True)
    subprocess.run(["rsync", "-a", "--include=*.mp3", "--include=index.json", "--exclude=*", f"{BOX}:{BOXLIB}/", f"{LIBDIR}/"], check=True)
    idx = json.load(open(LIBDIR / "index.json"))
    print("music_lib:", ", ".join(f"{n} ({v['mood']}, {v['dur']:.0f}s, {v['bpm']} BPM)" for n, v in idx.items()))

def fromlib(vd, cj, only=None, pull=True, tag=None):
    """Mac: every missing sound/music_NN.mp3 from the shared library (box, seconds, no model, no render.lock).
    Segments already finished on the box (out/music_NN.mp3, e.g. an ACE segment) are pulled, not rebuilt."""
    vd = pathlib.Path(vd).expanduser(); S, P = load(vd, cj); od = vd / "sound"; od.mkdir(exist_ok=True); tag = tag or default_tag(vd)
    mac_ok = lambda s: (od / f"music_{s['i']:02d}.mp3").exists() and (od / f"music_{s['i']:02d}.mp3").stat().st_size > 10000
    segs = [s for s in build(S, P, 1e9) if (only is None or s["i"] in only) and not mac_ok(s)]
    if not segs: print("music: all music_NN.mp3 present, nothing to do"); return True
    wd = f"{WORK}/{tag}"
    have = ssh(f"mkdir -p {wd}/out && cd {wd}/out && ls music_*.mp3 2>/dev/null", check=False, capture=True).stdout.split()
    todo = [s for s in segs if f"music_{s['i']:02d}.mp3" not in have]
    if todo:
        need = {LIB_ALIAS.get(c["mood"], c["mood"]) for s in todo for c in s["chunks"]}
        if (LIBDIR / "index.json").exists():  # --update: never overwrite a newer box bed/index with an older repo copy
            subprocess.run(["rsync", "-a", "--update", "--include=*.mp3", "--include=index.json", "--exclude=*", f"{LIBDIR}/", f"{BOX}:{BOXLIB}/"], check=True)
        while True:
            r = ssh(f"cat {BOXLIB}/index.json 2>/dev/null", check=False, capture=True).stdout
            missing = need - {v["mood"] for v in (json.loads(r) if r.strip() else {}).values()}
            if not missing: break
            if ssh(f"cd {LIBWORK} 2>/dev/null && ! flock -n run.lock true", check=False).returncode == 0:
                print(f"library lacks {sorted(missing)}; a library job is running ({BOX}:{LIBWORK}/run.log): waiting", flush=True); time.sleep(60); continue
            sys.exit(f"library lacks moods {sorted(missing)}: python3 voice/music_ace.py libgen {','.join(sorted(missing))}")
        tmp = pathlib.Path(os.environ.get("TMPDIR", "/tmp")) / f"fl_{tag}"; tmp.mkdir(parents=True, exist_ok=True)
        (tmp / "fl.json").write_text(json.dumps({"tag": tag, "lib": BOXLIB, "segments": todo}, indent=1))
        subprocess.run(["rsync", "-a", str(ROOT / "music_ace.py"), str(ROOT / "sndscore.py"), str(tmp / "fl.json"), f"{BOX}:{wd}/"], check=True)
        shutil.rmtree(tmp, ignore_errors=True)
        ssh(f"cd {wd} && nice -n 19 {BOXPY} music_ace.py fromlib-worker fl.json")
    return fetch(vd, tag, segs, pull)

DEFAULT_SRC = "mixkit"   # music source when neither --ace / --from-lib / --mixkit is passed: "mixkit" (voice/music_mixkit.py) or "lib"

def gen(vd, cj, takes=None, only=None, max_chunk=60.0, pull=True, tag=None, quant=None, ace=False, src=None):
    """Default source = DEFAULT_SRC: "mixkit" = curated Mixkit tracks per mood (music_mixkit.gen, seconds; falls back to
    fromlib if the Mixkit library is not on this Mac), "lib" (--from-lib) = the ACE bed library. With ace=True (--ace): generate with
    ACE-Step on the box (~1 h per segment under load). ACE path is idempotent: if the tag's job is still running on
    the box it re-attaches (no second run.sh); if its outputs are already on the box it just pulls them; otherwise it
    launches. Safe to rerun after a Bash timeout."""
    if not ace:
        if (src or DEFAULT_SRC) == "mixkit":
            sys.path.insert(0, str(ROOT)); import music_mixkit
            if music_mixkit.available(): return music_mixkit.gen(vd, cj, only, pull, tag)
            print("mixkit library not ready (voice/music_mixkit/index_v2.json + norm/): falling back to music_lib (fromlib)", flush=True)
        return fromlib(vd, cj, only, pull, tag)
    vd = pathlib.Path(vd).expanduser(); S, P = load(vd, cj); od = vd / "sound"; od.mkdir(exist_ok=True)
    takes = takes or S.get("takes", 2); tag = tag or default_tag(vd)
    segs = [s for s in build(S, P, max_chunk) if (only is None or s["i"] in only)
            and not ((od / f"music_{s['i']:02d}.mp3").exists() and (od / f"music_{s['i']:02d}.mp3").stat().st_size > 10000)]
    if not segs: print("music: all music_NN.mp3 present, nothing to do"); return True
    wd = f"{WORK}/{tag}"; names = " ".join(f"out/music_{s['i']:02d}.mp3" for s in segs)
    state = ssh(f"mkdir -p {wd}/out && cd {wd} && if ! flock -n run.lock true; then echo RUNNING; "
                f"elif ls {names} >/dev/null 2>&1; then echo READY; else echo IDLE; fi", capture=True).stdout.strip()
    if state == "IDLE":
        est = sum(est_s(s, takes) for s in segs)
        print(f"music (ACE-Step on the box): {len(segs)} segments, {sum(s['dur'] for s in segs):.0f}s of music, {takes} takes/chunk, est ~{est / 60:.0f} min idle-box (x2 under load) + lock waits", flush=True)
        free = int(ssh("df --output=avail -BG / | tail -1 | tr -dc 0-9", capture=True).stdout or 0)
        if free < MIN_FREE_GB: sys.exit(f"box disk {free} GB free < {MIN_FREE_GB} GB: not starting (floor is 19 GB)")
        if ssh(f"test -x {ACEPY} && test -d {ACE}/repo/checkpoints/acestep-v15-turbo", check=False).returncode:
            sys.exit(f"ACE-Step not found on the box ({ACE})")
        quant = quant or os.environ.get("QV_ACE_QUANT") or None
        job = {"tag": tag, "takes": takes, "quant": quant, "segments": segs}
        tmp = pathlib.Path(os.environ.get("TMPDIR", "/tmp")) / f"ace_{tag}"; tmp.mkdir(parents=True, exist_ok=True)
        (tmp / "job.json").write_text(json.dumps(job, indent=1)); (tmp / "run.sh").write_text(run_sh(tag, segs))
        (tmp / "step.sh").write_text(STEP_SH.replace("MIN_MEM", str(MIN_MEM_GB)).replace("ACEPY", ACEPY))
        subprocess.run(["rsync", "-a", str(ROOT / "music_ace.py"), str(ROOT / "sndscore.py"), *(str(tmp / n) for n in ("job.json", "run.sh", "step.sh")), f"{BOX}:{wd}/"], check=True)
        shutil.rmtree(tmp, ignore_errors=True)
        ssh(f"cd {wd} && rm -f done failed && setsid nohup flock -n run.lock bash run.sh >> run.log 2>&1 < /dev/null & echo started")
        print(f"box: {wd}/run.log (detached; safe to lose the ssh; rerunning this command re-attaches)", flush=True)
    elif state == "RUNNING": print(f"music job {tag} already running on the box: attaching to {wd}/run.log", flush=True)
    if state != "READY":
        seen = 0
        while True:
            time.sleep(30)
            r = ssh(f"cd {wd} && grep -E '^\\[music_|^Traceback|^[A-Za-z]*Error:' run.log; flock -n run.lock true && echo IDLE_NOW", check=False, capture=True)
            out = r.stdout.splitlines(); logl = [l for l in out if l != "IDLE_NOW"]
            for l in logl[seen:]: print(" ", l, flush=True)
            seen = len(logl)
            if "IDLE_NOW" in out: break
    return fetch(vd, tag, segs, pull)

def fetch(vd, tag, segs, pull=True):
    """Pull out/music_NN.mp3 for segs + merge picks_music_NN.json into sound/picks.json (other entries kept)."""
    vd = pathlib.Path(vd).expanduser(); od = vd / "sound"; od.mkdir(exist_ok=True); wd = f"{WORK}/{tag}"
    have = ssh(f"cd {wd}/out && ls music_*.mp3 2>/dev/null", check=False, capture=True).stdout.split()
    want = [f"music_{s['i']:02d}" for s in segs]; ok = [w for w in want if f"{w}.mp3" in have]; miss = [w for w in want if w not in ok]
    if not pull: print(f"--no-pull: {ok} stay in {BOX}:{wd}/out/"); return not miss
    tmp = pathlib.Path(os.environ.get("TMPDIR", "/tmp")) / f"ace_{tag}_pull"; tmp.mkdir(parents=True, exist_ok=True)
    if ok: subprocess.run(["rsync", "-a", *(f"--include={w}{e}" for w in ok for e in (".mp3",)), *(f"--include=picks_{w}.json" for w in ok), "--exclude=*", f"{BOX}:{wd}/out/", f"{tmp}/"], check=True)
    pk = od / "picks.json"; picks = json.load(open(pk)) if pk.exists() else {}
    for w in ok:
        if (tmp / f"picks_{w}.json").exists(): picks.update(json.load(open(tmp / f"picks_{w}.json")))
        shutil.move(str(tmp / f"{w}.mp3"), od / f"{w}.mp3"); print("->", od / f"{w}.mp3")
    json.dump(picks, open(pk, "w"), indent=1); shutil.rmtree(tmp, ignore_errors=True)
    if miss: sys.exit(f"segments not produced: {miss}: see {BOX}:{wd}/run.log (rerun the same command to resume)")
    return True

def print_plan(vd, cj, max_chunk=60.0, takes=None):
    vd = pathlib.Path(vd).expanduser(); S, P = load(vd, cj); takes = takes or S.get("takes", 2); tot = 0
    for s in build(S, P, max_chunk):
        e = est_s(s, takes); tot += e
        print(f"music_{s['i']:02d}  [{s['a']:.1f}, {s['b']:.1f}] {s['dur']:.1f}s  {s['bpm']} BPM {s['key']}  est ~{e / 60:.0f} min ({takes} takes)")
        for c in s["chunks"]:
            print(f"   {c['act']:<22} {c['mood']:<9} keep {c['keep']:6.1f}s gen {c['gen']:5.1f}s xf {c['xf']:.0f}s | {c['caption'][:150]}")
    print(f"total est ~{tot / 60:.0f} min of box time (plus waits for {LOCK})")

def opts(argv):
    o = {"takes": None, "only": None, "max_chunk": 60.0, "pull": True, "tag": None, "quant": None, "ace": False, "src": None}; pos = []; it = iter(argv)
    for a in it:
        if a == "--ace": o["ace"] = True            # generate this version's segments with ACE-Step (slow) instead of the library
        elif a == "--from-lib": o["ace"] = False; o["src"] = "lib"     # the ACE bed library voice/music_lib (old default)
        elif a == "--mixkit": o["ace"] = False; o["src"] = "mixkit"    # curated Mixkit tracks per mood (voice/music_mixkit.py)
        elif a == "--takes": o["takes"] = int(next(it))
        elif a == "--seg": o["only"] = {int(x) for x in next(it).split(",")}
        elif a == "--max-chunk": o["max_chunk"] = float(next(it))
        elif a == "--no-pull": o["pull"] = False
        elif a == "--tag": o["tag"] = next(it)
        elif a == "--quant": o["quant"] = next(it)  # int8_weight_only (torchao, DiT linears): lower RAM
        else: pos.append(a)
    return pos, o

if __name__ == "__main__":
    pos, o = opts(sys.argv[1:]); cmd = pos[0]
    if cmd == "worker": worker(pos[1], int(pos[2]))
    elif cmd == "pull":
        vd = pathlib.Path(pos[1]).expanduser(); S, P = load(vd, pathlib.Path(pos[2]).expanduser())
        fetch(vd, o["tag"] or default_tag(vd), [x for x in build(S, P, o["max_chunk"]) if o["only"] is None or x["i"] in o["only"]])
    elif cmd == "plan": print_plan(pos[1], pathlib.Path(pos[2]).expanduser(), o["max_chunk"], o["takes"])
    elif cmd == "gen": gen(pos[1], pathlib.Path(pos[2]).expanduser(), o["takes"], o["only"], o["max_chunk"], o["pull"], o["tag"], o["quant"], o["ace"], o["src"])
    elif cmd == "fromlib": fromlib(pos[1], pathlib.Path(pos[2]).expanduser(), o["only"], o["pull"], o["tag"])
    elif cmd == "libgen-worker": libgen_worker(pos[1])
    elif cmd == "libbuild": libbuild(pos[1])
    elif cmd == "fromlib-worker": fromlib_worker(pos[1])
    elif cmd == "libpull": libpull()
    elif cmd == "libgen":
        secs = float(pos[pos.index("--secs") + 1]) if "--secs" in pos else 96.0
        var = pos[pos.index("--variant") + 1] if "--variant" in pos else None
        libgen([m for m in pos[1].split(",") if m], secs, var, o["quant"])
    else: sys.exit(__doc__)
