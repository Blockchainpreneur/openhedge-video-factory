"""Music from the curated Mixkit library (default music source since 2026-12-16; never ElevenLabs).

Licence (Mixkit Stock Music Free License, checked 2026-12-16): commercial use and YouTube videos allowed, no attribution
required; NOT allowed: registering the tracks (or videos built on them) in Content ID / any rights-management service,
music-only redistribution. If a third party claims a video, dispute it with the track id/title/url logged in
sound/picks.json and forward to team@mixkit.co.

  python3 voice/music_mixkit.py build-index                 # analysis.json (box measurements) + index.json tags -> index_v2.json
  python3 voice/music_mixkit.py rank                        # print the per-mood ranking table
  python3 voice/music_mixkit.py plan <ver_dir> <cues.json> [--tag X]   # chosen track + window per act, no box calls
  python3 voice/music_mixkit.py gen  <ver_dir> <cues.json> [--seg 0,2] [--tag X] [--no-pull]
      -> every missing sound/music_NN.mp3 assembled on the box in seconds (no model, no lock) from /root/qv/music_mixkit/
         (normalised copies, -17.5 dBFS-RMS like music_lib), same spans as sound.py plan, + sound/picks.json.
  <py> music_mixkit.py worker <mk.json>                     # box side

Selection (once per video, on the Mac, seeded by the tag; a --seg rerun gives the same choice): consecutive acts with the
same mood inside a segment are one RUN on one track; each run takes the best-scoring unused track for its mood (seeded
pick among the top 3), so a video never repeats a track until the pool for that mood is exhausted (then: best score not
used by the neighbouring runs). Inside a track a window is taken from the steady body (after the intro); the swell/finale
window starts at the track's biggest drop so the lift lands on the act boundary; the very last run of a video ends on
the track's natural outro when it has one; runs longer than the body loop between beat-aligned loop points (2 s
equal-power). Runs are joined with the act crossfade (3 s, equal-power) on the act timeline. Mood gain offsets keep the
arc (dark/warm softer, swell louder); tracks with a strong 1-4 kHz band get an extra presence dip for the voice.
Ducking under the voice stays in sound.py mixsh.
"""
import json, os, sys, pathlib, subprocess, hashlib, shutil, random

ROOT = pathlib.Path(__file__).resolve().parent
KIT = ROOT / "music_mixkit"; NORM = KIT / "norm"; IDX2 = KIT / "index_v2.json"
BOX = os.environ.get("QV_BOX", "user@your-render-server")
BOXKIT = "/root/qv/music_mixkit"
WORK = "/root/qv/music_work"
BOXPY = "/root/qv/yt/bin/python"
MOODS = ["tense", "curious", "build", "suspense", "dark", "hopeful", "swell", "warm"]
ALIAS = {"prompt": "build", "reveal": "swell", "driving": "build", "outro": "warm"}
MOOD_GAIN = {"dark": -2.0, "warm": -1.5, "curious": -0.5, "hopeful": 0.0, "tense": 0.5, "suspense": 0.0, "build": 0.5, "swell": 1.5}
LOOP_XF = 2.0
LICENCE = "Mixkit Stock Music Free License: commercial + YouTube OK, no attribution; never register in Content ID / rights management."

# ---------- scoring (Mac, cheap: re-tunable without touching the box) ----------
TAGW = {  # Mixkit tag -> mood weights (tags are Mixkit's own descriptors, not a listening test)
    "tense": {"Restless": 1, "Disturbing": .7, "Propulsive": .6, "Techno": .6, "Tech House": .4, "Dramatic": .5, "Serious": .5, "Industry": .4, "Bass": .1},
    "curious": {"Mysterious": 1, "Weird": .8, "Hypnotic": .7, "Investigation": .6, "Science": .5, "Technology": .4, "Electronica": .3, "Melodic": .2},
    "build": {"Propulsive": 1, "Powerful": .9, "Techno": .8, "Tech House": .7, "House": .5, "EDM": .5, "Workout": .5, "Sports": .4, "Restless": .4, "Drums": .2},
    "suspense": {"Disturbing": 1, "Stealth": 1, "Investigation": .7, "Eerie": .7, "Crime": .6, "Mystery": .5, "Serious": .4, "Weird": .4, "Film Score": .3},
    "dark": {"Eerie": 1, "Drone Music": 1, "Atmospheres": .8, "Mysterious": .6, "Disturbing": .5, "Crime": .5, "Ambient": .3, "Mystery": .5},
    "hopeful": {"Uplifting": 1, "Positive": 1, "Melodic": .6, "Deep House": .5, "House": .3, "Chillout": .3, "Corporate": .2},
    "swell": {"Cinematic": .9, "Dramatic": .9, "Orchestral Hybrid": .8, "Film Score": .6, "Motivational": .6, "Powerful": .6, "Brass": .4, "Epic": 1},
    "warm": {"Relaxed": 1, "Meditative": .8, "Atmospheric": .6, "Ambient": .5, "Chillout": .6, "Relaxation": .5, "Uplifting": .3, "Piano": .3, "Background": .4},
}
PRIOR = {"suspense": {"suspense": 1, "tense": .6, "dark": .3}, "dopamine_driving": {"build": 1, "tense": .6, "hopeful": .2},
         "cinematic_epic": {"swell": 1, "tense": .4, "suspense": .3}, "dark_sparse": {"dark": 1, "suspense": .6, "curious": .5},
         "hopeful_groove": {"hopeful": 1, "warm": .4, "build": .3}, "warm_outro": {"warm": 1, "hopeful": .5, "curious": .3}}

def _rank(vals):
    import statistics
    s = sorted(vals); return lambda v: (s.index(v) + 0.5 * (s.count(v) - 1)) / max(1, len(s) - 1)

def tri(v, lo, a, b, hi):
    if v <= lo or v >= hi: return 0.0
    if v < a: return (v - lo) / (a - lo)
    if v > b: return (hi - v) / (hi - b)
    return 1.0

def build_index():
    A = json.load(open(KIT / "analysis.json")); meta = {pathlib.Path(t["file"]).stem: t for t in json.load(open(KIT / "index.json"))}
    ids = [i for i in meta if i in A]
    r_on = _rank([A[i]["onsets_per_s"] for i in ids]); r_cen = _rank([A[i]["centroid_hz"] for i in ids])
    r_pres = _rank([A[i]["bands"]["presence_1_4k"] for i in ids]); r_dyn = _rank([A[i]["dyn_db"] for i in ids])
    r_low = _rank([A[i]["bands"]["sub"] + A[i]["bands"]["low"] for i in ids])
    out = {}
    for i in ids:
        a = A[i]; t = meta[i]; tags = set(t["tags"]); on = r_on(a["onsets_per_s"]); cen = r_cen(a["centroid_hz"]); low = r_low(a["bands"]["sub"] + a["bands"]["low"])
        bpm = a["bpm"]; minor = a["key"].endswith("min"); drops = len(a["drops"]); dyn = r_dyn(a["dyn_db"])
        rise = max([d["rise_db"] for d in a["drops"]] or [0])
        meas = {  # 0..1 from measurements only
            "tense":    0.35 * on + 0.25 * tri(bpm, 85, 105, 135, 160) + 0.2 * (1 if minor else 0.3) + 0.2 * (1 - abs(cen - 0.55)),
            "curious":  0.35 * (1 - abs(on - 0.45) * 2) + 0.25 * tri(bpm, 70, 90, 125, 150) + 0.2 * (1 if minor else 0.5) + 0.2 * (1 - abs(cen - 0.5) * 2),
            "build":    0.45 * on + 0.3 * tri(bpm, 100, 118, 132, 150) + 0.15 * low + 0.1 * a["tempo_stability"],
            "suspense": 0.3 * (1 - abs(on - 0.5) * 2) + 0.3 * (1 if minor else 0.2) + 0.2 * (1 - cen) + 0.2 * low,
            "dark":     0.4 * (1 - on) + 0.3 * (1 - cen) + 0.3 * (1 if minor else 0.3),
            "hopeful":  0.4 * (0.2 if minor else 1) + 0.3 * tri(bpm, 85, 100, 128, 145) + 0.3 * (1 - abs(on - 0.6) * 2),
            "swell":    0.4 * dyn + 0.35 * min(1, rise / 12) + 0.25 * min(1, drops / 2),
            "warm":     0.35 * (0.3 if minor else 1) + 0.35 * (1 - on) + 0.3 * tri(a["steady_db"], -1, 0, 2.5, 6),
        }
        tagv = {m: min(1.0, sum(w for k, w in TAGW[m].items() if k in tags) / 1.6) for m in MOODS}
        pri = PRIOR.get(t["mood"], {})
        sc = {m: round(0.4 * meas[m] + 0.35 * tagv[m] + 0.25 * pri.get(m, 0), 3) for m in MOODS}
        pres = a["bands"]["presence_1_4k"]
        voice = round(0.55 * (1 - r_pres(pres)) + 0.25 * tri(a["steady_db"], -1, 0, 2.5, 7) + 0.2 * (1 - min(1, a["presence_2s_std"] * 20)), 3)
        e = a["energy_db_2s"]; n = len(e); thirds = [round(sum(e[k * n // 3:(k + 1) * n // 3]) / max(1, len(e[k * n // 3:(k + 1) * n // 3])), 1) for k in range(3)]
        out[i] = {"id": i, "file": f"norm/{i}.mp3", "src_file": t["file"], "title": t["title"], "artist": t["artist"], "url": t["url"], "tags": t["tags"],
                  "mood_guess_v1": t["mood"], "moods_ranked": sorted(sc, key=lambda m: -sc[m]), "mood_scores": sc, "voice_score": voice,
                  "bpm": bpm, "bpm_conf": a["bpm_conf"], "tempo_stability": a["tempo_stability"], "key": a["key"], "key_stability": a["key_stability"],
                  "onsets_per_s": a["onsets_per_s"], "centroid_hz": a["centroid_hz"], "bands": a["bands"], "dyn_db": a["dyn_db"], "steady_db": a["steady_db"],
                  "dur": a["dur"], "intro_s": a["intro_s"], "outro_s": a["outro_s"], "clear_intro": a["clear_intro"], "clear_outro": a["clear_outro"],
                  "loop_start": a["loop"]["start"], "loop_end": a["loop"]["end"], "loop_sim": a["loop"]["sim"], "loop_bars": a["loop"]["bars"],
                  "drops": a["drops"], "breakdowns": a["breakdowns"],
                  "energy_curve": {"thirds_db": thirds, "min_db": min(e), "max_db": max(e), "body_db": a["body_level_db"], "per_2s_db": e},
                  "lufs_src": t["lufs"], "norm": {"target": "-17.5 dBFS-RMS gated (sndscore.loudness_gain, = music_lib), peaks <= 0.89", "gain_db": a["norm_gain_db"]},
                  "licence": LICENCE}
    doc = {"_about": "Mixkit library v2 (2026-12-16). Scores are computed from box measurements (voice/mixkit_analyze.py: tempo, onsets, "
                     "energy, spectrum, key, drops, loop points) + Mixkit's own tags + the v1 mood guess. NOBODY HAS LISTENED to these tracks: "
                     "treat the mood ranking as a measured hint. " + LICENCE, "moods": MOODS, "tracks": out}
    json.dump(doc, open(IDX2, "w"), indent=1); return doc

def load_idx():
    return json.load(open(IDX2))["tracks"]

def rank_table():
    T = load_idx()
    for m in MOODS:
        top = sorted(T.values(), key=lambda t: -t["mood_scores"][m])[:6]
        print(f"{m:<9} " + " | ".join(f"{t['id']} {t['title'][:16]} {t['mood_scores'][m]:.2f}" for t in top))
    print("\nvoice " + " | ".join(f"{t['id']} {t['voice_score']:.2f}" for t in sorted(T.values(), key=lambda t: -t["voice_score"])))

# ---------- selection (Mac) ----------
def seed(tag, *k): return int(hashlib.sha1("|".join(map(str, (tag,) + k)).encode()).hexdigest()[:8], 16)

def runs_of(segs):
    """segments (music_ace.build(..., 1e9)) -> per segment list of runs {mood, acts, len, xf}: consecutive same-mood chunks merged."""
    out = []
    for s in segs:
        R = []
        for k, c in enumerate(s["chunks"]):
            mood = ALIAS.get(c["mood"], c["mood"])
            if mood not in MOODS: mood = "build"
            if R and R[-1]["mood"] == mood:
                R[-1]["len"] += c["keep"] - s["chunks"][k - 1]["xf"]; R[-1]["acts"].append(c["act"]); R[-1]["xf"] = c["xf"]
            else: R.append({"mood": mood, "acts": [c["act"]], "len": c["keep"], "xf": c["xf"]})
        out.append(R)
    return out

def choose(segs, tag):
    T = load_idx(); used = {}; runs = runs_of(segs); flat = [(si, ri) for si, R in enumerate(runs) for ri in range(len(R))]
    last = flat[-1] if flat else None; prev_id = None
    for n, (si, ri) in enumerate(flat):
        r = runs[si][ri]; mood = r["mood"]; rng = random.Random(seed(tag, segs[si]["i"], ri))
        def fit(t):  # mood score + voice friendliness; penalise a loud 1-4 kHz band, forced loops, and (finale) no measured drop
            v = t["mood_scores"][mood] + 0.2 * t["voice_score"] - 1.5 * max(0.0, t["bands"]["presence_1_4k"] - 0.12)
            if r["len"] > t["dur"] - t["intro_s"]: v -= 0.12
            if mood == "swell": v += 0.1 * min(2, len(t["drops"]))
            return v
        ranked = sorted(T.values(), key=lambda t: -fit(t))
        fresh = [t for t in ranked if t["id"] not in used][:3]
        if fresh:
            w = ([4, 2, 1] if mood == "swell" else [3, 2, 1])[:len(fresh)]; t = rng.choices(fresh, weights=w)[0]
        else:  # pool exhausted: best score not used by the neighbouring run
            t = next(x for x in ranked if x["id"] != prev_id)
        used[t["id"]] = used.get(t["id"], 0) + 1; prev_id = t["id"]
        r["track"] = t["id"]; r["title"] = t["title"]; r["artist"] = t["artist"]; r["url"] = t["url"]; r["score"] = t["mood_scores"][mood]
        r.update(window(t, r, rng, finale=(mood == "swell"), last=((si, ri) == last), first=(n == 0)))
    return runs

def window(t, r, rng, finale=False, last=False, first=False):
    """-> {start, loop:[a,b]|None, plan}: where in the (normalised) track the run plays."""
    need = r["len"]; dur = t["dur"]; b0 = max(t["intro_s"], 0.0); b1 = dur - t["outro_s"]
    la, lb = t["loop_start"], t["loop_end"]
    if finale and t["drops"]:
        d = max(t["drops"], key=lambda d: d["rise_db"])["t"]; st = max(0.0, d - 3.0)  # lift lands ~ when the act crossfade completes
        if st + need <= dur: return {"start": round(st, 2), "loop": None, "plan": f"finale from drop @{d:.0f}s"}
    end = b1 + min(t["outro_s"], 6.0)  # at most the first 6 s of the outro: long Mixkit outros fade to near-silence under the CTA
    if last and t["clear_outro"] and b0 <= end - need:
        return {"start": round(end - need, 2), "loop": None, "plan": "ends into the track's outro"}
    if need <= b1 - b0:
        st = b0 if first else rng.uniform(b0, b1 - need)
        return {"start": round(st, 2), "loop": None, "plan": "body window"}
    if need <= dur - b0:
        return {"start": round(b0, 2), "loop": None, "plan": "body + outro"}
    return {"start": round(b0, 2), "loop": [la, lb], "plan": f"looped {la:.0f}-{lb:.0f}s"}

def plan_doc(vd, cj, tag=None):
    sys.path.insert(0, str(ROOT)); import music_ace
    vd = pathlib.Path(vd).expanduser(); S, P = music_ace.load(vd, pathlib.Path(cj).expanduser()); tag = tag or music_ace.default_tag(vd)
    segs = music_ace.build(S, P, 1e9); return segs, choose(segs, tag), tag

def print_plan(vd, cj, tag=None):
    segs, runs, tag = plan_doc(vd, cj, tag)
    print(f"mixkit plan, tag {tag}")
    for s, R in zip(segs, runs):
        print(f"music_{s['i']:02d} [{s['a']:.1f}, {s['b']:.1f}] {s['dur']:.1f}s")
        for r in R:
            print(f"   {'+'.join(r['acts']):<26} {r['mood']:<9} {r['len']:6.1f}s  {r['track']:>4} {r['title'][:24]:<24} score {r['score']:.2f}  start {r['start']:.1f}s  {r['plan']}")
    return segs, runs

def available():
    return IDX2.exists() and NORM.exists() and all((KIT / t["file"]).exists() for t in load_idx().values())

def gen(vd, cj, only=None, pull=True, tag=None):
    sys.path.insert(0, str(ROOT)); import music_ace
    vd = pathlib.Path(vd).expanduser(); od = vd / "sound"; od.mkdir(exist_ok=True)
    segs, runs, tag = plan_doc(vd, cj, tag)
    mac_ok = lambda s: (od / f"music_{s['i']:02d}.mp3").exists() and (od / f"music_{s['i']:02d}.mp3").stat().st_size > 10000
    todo_i = [k for k, s in enumerate(segs) if (only is None or s["i"] in only) and not mac_ok(s)]
    if not todo_i: print("music: all music_NN.mp3 present, nothing to do"); return True
    wd = f"{WORK}/{tag}"
    have = music_ace.ssh(f"mkdir -p {wd}/out {BOXKIT}/norm && cd {wd}/out && ls music_*.mp3 2>/dev/null", check=False, capture=True).stdout.split()
    build_i = [k for k in todo_i if f"music_{segs[k]['i']:02d}.mp3" not in have]
    if build_i:
        subprocess.run(["rsync", "-a", "--update", f"{NORM}/", f"{BOX}:{BOXKIT}/norm/"], check=True)
        subprocess.run(["rsync", "-a", str(IDX2), f"{BOX}:{BOXKIT}/"], check=True)
        job = {"tag": tag, "kit": BOXKIT, "segments": [{"i": segs[k]["i"], "dur": segs[k]["dur"], "runs": runs[k]} for k in build_i]}
        tmp = pathlib.Path(os.environ.get("TMPDIR", "/tmp")) / f"mk_{tag}"; tmp.mkdir(parents=True, exist_ok=True)
        (tmp / "mk.json").write_text(json.dumps(job, indent=1))
        subprocess.run(["rsync", "-a", str(ROOT / "music_mixkit.py"), str(ROOT / "music_ace.py"), str(ROOT / "sndscore.py"), str(tmp / "mk.json"), f"{BOX}:{wd}/"], check=True)
        shutil.rmtree(tmp, ignore_errors=True)
        music_ace.ssh(f"cd {wd} && OMP_NUM_THREADS=1 nice -n 19 {BOXPY} music_mixkit.py worker mk.json")
    return music_ace.fetch(vd, tag, [segs[k] for k in todo_i], pull)

# ---------- box worker ----------
def worker(job_path):
    import numpy as np
    here = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(here)); import sndscore as sc
    from music_ace import xfade
    J = json.load(open(job_path)); kit = pathlib.Path(J["kit"]); T = json.load(open(kit / "index_v2.json"))["tracks"]
    od = here / "out"; od.mkdir(exist_ok=True); cache = {}
    def trk(i):
        if i not in cache: cache[i] = sc.decode(kit / T[i]["file"])
        return cache[i]
    SR = sc.SR
    for seg in J["segments"]:
        NN = f"music_{seg['i']:02d}"; y = None; log = []
        for k, r in enumerate(seg["runs"]):
            t = T[r["track"]]; x = trk(r["track"]); need = int(round(r["len"] * SR)); st = int(r["start"] * SR)
            if r.get("loop"):
                a, b = int(r["loop"][0] * SR), int(r["loop"][1] * SR); n = int(LOOP_XF * SR)
                z = x[st:b]
                while len(z) < need: z = xfade(z, x[max(0, a - n):b], n)  # [b-n,b] over [a-n,a]: continues at loop_start in phase (whole bars)
                z = z[:need]
            else:
                z = x[st:st + need]
                if len(z) < need: z = np.concatenate([z, np.zeros((need - len(z), 2), np.float32)])
            g = MOOD_GAIN.get(r["mood"], 0.0); z = z * 10 ** (g / 20)
            pres = t["bands"]["presence_1_4k"]
            if pres > 0.06:  # strong voice band: extra -2.5 dB dip around 2 kHz (mixsh adds its own -3 dB at 2.8 kHz)
                w2 = od / f"tmp_{NN}_{k}_eq.wav"
                subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-af", "equalizer=f=2000:t=q:w=1.2:g=-2.5", "-c:a", "pcm_f32le", str(w2)],
                               input=np.ascontiguousarray(z, np.float32).tobytes(), check=True)
                z = sc.decode(w2)[:need]; w2.unlink(missing_ok=True)
            y = z if y is None else xfade(y, z, int(seg["runs"][k - 1]["xf"] * SR))
            log.append({"acts": r["acts"], "mood": r["mood"], "track": r["track"], "title": t["title"], "artist": t["artist"], "url": t["url"],
                        "start_s": r["start"], "len_s": round(r["len"], 2), "loop": r.get("loop"), "plan": r["plan"], "score": r["score"], "mood_gain_db": g})
        need = int((seg["dur"] + 0.5) * SR)
        if len(y) < need: y = np.concatenate([y, y[: need - len(y)]])
        y = y[:need]; g = sc.loudness_gain(y, -17.5); y = y * 10 ** (g / 20); pk = np.abs(y).max()
        if pk > 0.89: y *= 0.89 / pk
        fo = int(1.5 * SR); y[-fo:] *= np.linspace(1, 0, fo)[:, None]
        sc.encode(y, od / f"{NN}.mp3", "192k")
        rec = {"chosen": f"mixkit ({len(log)} tracks)", "engine": {"source": "voice/music_mixkit (Mixkit, normalised)", "assembler": "music_mixkit.worker", "tag": J["tag"], "licence": LICENCE},
               "gain_db": round(float(g), 2), "dur_s": round(len(y) / SR, 2), "seg_s": seg["dur"], "whole": sc.music_metrics(y), "runs": log}
        json.dump({NN: rec}, open(od / f"picks_{NN}.json", "w"), indent=1)
        print(f"[{NN}] mixkit {len(y) / SR:.1f}s gain {g:+.1f} dB: " + ", ".join(f"{'+'.join(l['acts'])}={l['track']} {l['title']}@{l['start_s']}s" for l in log), flush=True)

if __name__ == "__main__":
    sys.path.insert(0, str(ROOT))
    a = sys.argv[1:]; tag = a[a.index("--tag") + 1] if "--tag" in a else None
    only = {int(x) for x in a[a.index("--seg") + 1].split(",")} if "--seg" in a else None
    pos = [x for k, x in enumerate(a) if not x.startswith("--") and (k == 0 or a[k - 1] not in ("--tag", "--seg"))]
    cmd = pos[0] if pos else ""
    if cmd == "build-index": build_index(); rank_table()
    elif cmd == "rank": rank_table()
    elif cmd == "plan": print_plan(pos[1], pos[2], tag)
    elif cmd == "gen": gen(pos[1], pos[2], only, "--no-pull" not in a, tag)
    elif cmd == "worker": worker(pos[1])
    else: sys.exit(__doc__)
