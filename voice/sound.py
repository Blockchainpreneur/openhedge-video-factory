"""Music beds + SFX for a video version (ElevenLabs music & sound-generation APIs) and the box-side mix script. v2 (2026-11-29).

Usage:
  python3 voice/sound.py gen <ver_dir> <cues.json>    # music (2 takes/segment, composition plan) + custom sfx + lib copies -> <ver_dir>/sound/
                                                       #   then auto-runs `pick` on the box (scores takes, keeps the best, logs sound/picks.json)
  python3 voice/sound.py pick <ver_dir>               # box-side take picker only (if gen ran with NOPICK=1)
  python3 voice/sound.py mixsh <ver_dir> <cues.json>  # print the bash mix script (run ON THE BOX: apt ffmpeg) -> mix.m4a
  python3 voice/sound.py plan <ver_dir> <cues.json>   # print the composition plans that gen would send (no API calls)
  python3 voice/sound.py libgen [name ...]            # (re)build the curated palette voice/sfxlib/ from sfxlib/spec.json (2 takes, box picks)

sound.json (full schema + example: .claude/skills/video-pipeline/SKILL.md step 4). Backward compatible with v1 files:
  music[]: {"from","to","prompt"}                      legacy free prompt (prompt API, instrumental forced)
           {"from","to","mood"|"sections",...}         v2 composition plan: house identity + one section per act, exact durations
  sfx[]:   {"act","cue","name","prompt","dur","gain"}  legacy custom sound (generated once into sound/sfx_<name>.mp3)
           {"act","cue","lib":"impact_heavy"}          curated palette sound; "kit":"slam" = preset layer stack;
           {"act","cue","layers":[{"lib",..,"off","gain"}]}  several sounds on one cue; {"act","cue","roll":"tick","dur":s} counter roll
           common: "gain" dB (entry level; layer gains add), "off" s from the cue, "align":"end" (sound ENDS at the cue: risers)
  mix:     {"musicDb":-20,"sfxDb":0,"verbDb":-14,"duck":true}
Timeline = same plan as the renderer: first act at 0.3 s, then each act starts after the previous one's dur + 0.5 s.
A music segment covers [start(from) - 0.5, end(to) + 1.5]; segments crossfade over 1.5 s. Never prints the API key.
"""
import json, os, sys, pathlib, subprocess, time, shutil, random

ROOT = pathlib.Path(__file__).resolve().parent
LIB = ROOT / "sfxlib"
BOX = os.environ.get("QV_BOX", "user@your-render-server")
BOXPY = "/root/qv/yt/bin/python"
MUSIC_MODEL = "music_v2"  # music_v1 (global/sections plan) is removed by ElevenLabs on 2027-01-31; both wire formats are supported

# ---------- channel house identity (no artist names: the API rejects them) ----------
HOUSE = {
    "styles": ["dark minimal electronic documentary score", "analog synth bass ostinato in D minor", "felt piano motif with soft hammer noise",
               "tight dry analog drum machine, crisp rimshots", "granular glitch textures and clock-like ticking percussion",
               "warm tape saturation, wide stereo pads", "precise, modern, cinematic, intelligent", "instrumental only"],
    "neg": ["generic corporate", "stock music", "royalty-free", "ukulele", "elevator music", "cheesy", "EDM drop", "vocals", "choir", "lyrics",
            "acoustic guitar strumming", "upbeat pop", "motivational", "whistling", "hand claps"],
    "key": "D minor",
}
MOODS = {  # bpm + local arrangement styles per mood (arrangement changes land on act boundaries)
    "tense":    {"bpm": 100, "styles": ["pulsing sixteenth-note synth bass", "ticking hi-hats", "rising filtered arpeggio", "sub-bass swells", "tension building"]},
    "curious":  {"bpm": 96,  "styles": ["plucky muted synth melody", "light clicky percussion", "playful felt piano staccato", "sparse and witty"]},
    "build":    {"bpm": 104, "styles": ["driving drum machine groove", "layered arpeggios adding one by one", "brighter filter opening", "investigative momentum"]},
    "suspense": {"bpm": 110, "styles": ["fast heartbeat kick", "stuttering glitch percussion", "dissonant string pad", "high tension, holding back"]},
    "dark":     {"bpm": 70,  "styles": ["sparse low piano notes", "deep sub drone", "distant metallic hits", "drums drop out", "empty and heavy"]},
    "hopeful":  {"bpm": 98,  "styles": ["warm major-key lift to F major", "rolling bass groove", "shimmering arpeggio", "soft four-on-the-floor kick"]},
    "swell":    {"bpm": 100, "styles": ["cinematic swell", "full drum groove", "wide synth strings", "felt piano motif returns big", "triumphant but restrained"]},
    "warm":     {"bpm": 92,  "styles": ["warm confident groove", "soft electric piano chords", "round bass", "relaxed, lower intensity"]},
}
KITS = {  # curated layer stacks (lib names from sfxlib/index.json); off in s relative to the cue, gain relative to the entry
    "slam":      [{"lib": "impact_heavy"}, {"lib": "impact_sub", "gain": -2}, {"lib": "impact_tail", "off": 0.05, "gain": -6}],
    "reveal":    [{"lib": "riser_1s", "align": "end", "gain": -4}, {"lib": "ding_reveal"}, {"lib": "impact_soft", "gain": -4}],
    "big_reveal": [{"lib": "riser_2s", "align": "end", "gain": -3}, {"lib": "impact_heavy"}, {"lib": "impact_sub", "gain": -3}, {"lib": "ding_sparkle", "off": 0.05, "gain": -5}],
    "crash":     [{"lib": "glass_crash"}, {"lib": "drop_bass", "gain": -3}, {"lib": "glitch_down", "off": 0.08, "gain": -6}],
    "cash":      [{"lib": "cash_register"}, {"lib": "coins_pour", "off": 0.15, "gain": -6}],
    "verdict":   [{"lib": "stamp"}, {"lib": "impact_punch", "gain": -4}, {"lib": "impact_tail", "gain": -8}],
    "pill_up":   [{"lib": "pop", "gain": -2}, {"lib": "pluck_up", "gain": -3}],
    "pill_down": [{"lib": "pop", "gain": -2}, {"lib": "pluck_down", "gain": -3}],
    "transition": [{"lib": "whoosh_slow"}, {"lib": "impact_soft", "off": 0.45, "gain": -6}],
    "zap_link":  [{"lib": "laser_zap", "gain": -4}, {"lib": "whoosh_digital", "gain": -4}],
}
KIND_GAIN = {"hit": -14, "riser": -16, "whoosh": -16, "tick": -20, "texture": -20, "tonal": -16}

def key():
    for l in open(os.path.expanduser("~/.config/secrets/elevenlabs.env")):
        if l.startswith("ELEVENLABS_API_KEY="): return l.split("=", 1)[1].strip()

def plan(cues):
    t = 0.3; P = {}
    for k, v in cues.items(): P[k] = (t, v["dur"]); t += v["dur"] + 0.5
    return P, t + 0.7

def post(url, body, out):
    r = subprocess.run(["curl", "-s", "-o", str(out), "-w", "%{http_code}", "-X", "POST", url, "-H", f"xi-api-key: {key()}", "-H", "Content-Type: application/json", "-d", json.dumps(body)], capture_output=True, text=True)
    return r.stdout.strip()

def lib_index():
    p = LIB / "index.json"
    return json.load(open(p)) if p.exists() else {}

def seg_span(m, P):
    a = P[m["from"]][0] - 0.5; b = P[m["to"]][0] + P[m["to"]][1] + 1.5
    return max(0.0, a), b

# ---------- music: composition plans ----------
def music_plan(m, P, S):
    """Model-agnostic plan: global styles + one section per act (exact ms from the timeline), clamped 3-120 s per section."""
    house = {**HOUSE, **S.get("house", {})}
    acts = list(P); i0, i1 = acts.index(m["from"]), acts.index(m["to"])
    a, b = seg_span(m, P); secs_cfg = m.get("sections", {})
    first_mood = m.get("mood") or (lambda c: c if isinstance(c, str) else c.get("mood"))(secs_cfg.get(acts[i0], {})) or "build"
    bpm = m.get("bpm", MOODS.get(first_mood, {}).get("bpm", 100))
    gpos = list(house["styles"]) + [f"{bpm} BPM", f"key of {m.get('key', house['key'])}"] + m.get("styles", [])
    gneg = list(dict.fromkeys(house["neg"] + m.get("neg", [])))
    sections = []
    for k in range(i0, i1 + 1):
        act = acts[k]; s0 = a if k == i0 else P[act][0]; s1 = b if k == i1 else P[acts[k + 1]][0]
        c = secs_cfg.get(act, m.get("mood", first_mood)); c = {"mood": c} if isinstance(c, str) else c
        loc = MOODS.get(c.get("mood", first_mood), {}).get("styles", []) + c.get("styles", [])
        dur = s1 - s0; parts = max(1, int(dur // 120) + (1 if dur % 120 > 0 and dur > 120 else 0))
        for p in range(parts):
            sections.append({"name": act + (f" part {p + 1}" if parts > 1 else ""), "mood": c.get("mood", first_mood), "pos": loc, "neg": c.get("neg", []), "ms": int(dur / parts * 1000)})
    for s in sections: s["ms"] = max(3000, min(120000, s["ms"]))
    return {"pos": gpos, "neg": gneg, "sections": sections}

def wire(pl, model):
    if model == "music_v1":
        return {"positive_global_styles": pl["pos"], "negative_global_styles": pl["neg"],
                "sections": [{"section_name": s["name"][:100], "positive_local_styles": s["pos"], "negative_local_styles": s["neg"], "duration_ms": s["ms"], "lines": []} for s in pl["sections"]]}
    ch = []
    for j, s in enumerate(pl["sections"]):
        pos = (pl["pos"] if j == 0 else pl["pos"][:4] + pl["pos"][-3:]) + s["pos"]
        tag = "Intro" if j == 0 else ("Outro" if j == len(pl["sections"]) - 1 and len(pl["sections"]) > 2 else f"Section {j + 1}")
        ch.append({"text": f"[{tag} - {s['mood']}] {{instrumental, {', '.join(s['pos']) or 'continue the groove'}}}", "duration_ms": s["ms"],
                   "positive_styles": pos, "negative_styles": pl["neg"] + s["neg"]})
    return {"chunks": ch}

VARIANTS = ["", "alternate arrangement with a different melodic voicing and rhythm pattern", "sparser and more spacious take with a different motif and drum pattern"]

def gen_music(S, P, od):
    td = od / "takes"; td.mkdir(exist_ok=True); takes = S.get("takes", 2); model = S.get("musicModel", MUSIC_MODEL); need_pick = False
    for i, m in enumerate(S.get("music", [])):
        if (od / f"music_{i:02d}.mp3").exists() and (od / f"music_{i:02d}.mp3").stat().st_size > 10000: continue
        a, b = seg_span(m, P); L = int(max(10, b - a) * 1000)
        legacy = "prompt" in m and "mood" not in m and "sections" not in m
        plan = None if legacy else music_plan(m, P, S)
        for t in range(takes):
            # take 0 = the plain request. Takes > 0 add a variation style: ElevenLabs returns a byte-identical file for an identical
            # request, so without this the "2 takes" were one take (found 2026-11-30 on hft_v1).
            var = VARIANTS[t % len(VARIANTS)] if t else ""
            if legacy: body = {"prompt": m["prompt"] + (", " + var if var else ""), "music_length_ms": min(L, 300000), "force_instrumental": True, "model_id": model}
            else: body = {"composition_plan": wire({**plan, "pos": plan["pos"] + ([var] if var else [])}, model), "model_id": model}
            out = td / f"music_{i:02d}_t{t}.mp3"
            if out.exists() and out.stat().st_size > 10000: need_pick = True; continue
            for attempt in range(3):
                code = post("https://api.elevenlabs.io/v1/music?output_format=mp3_44100_192", body, out)
                if code == "200" and out.stat().st_size > 10000: print("music", i, m["from"], "→", m["to"], f"{L / 1000:.0f}s take {t}"); need_pick = True; break
                print("music retry", i, t, code, out.read_text(errors="ignore")[:300] if out.exists() else ""); time.sleep(5)
    return need_pick

# ---------- sfx: entries -> flat instances ----------
def expand(S, idx):
    """-> list of (act, cue, file, gain_db, off_s, align_end, src) ; src = ('lib',name)|('sfx',name). Rolls expand into many instances."""
    out = []
    def lib_gain(n): return KIND_GAIN.get(idx.get(n, {}).get("kind"), -15)
    for s in S.get("sfx", []):
        base = dict(act=s["act"], cue=s["cue"])
        if "roll" in s:
            n = s["roll"]; d = float(s.get("dur", 1.5)); rate = float(s.get("rate", 14)); N = max(2, int(round(rate * d))); g = s.get("gain", lib_gain(n))
            for k in range(N):  # ease-out like the on-screen counter: ticks thin out as the value settles
                p = k / N; tt = d * (1 - (1 - p) ** (1 / 3)) if s.get("ease", "out") == "out" else d * p
                out.append({**base, "file": f"lib_{n}.mp3", "gain": g + random.Random(k).uniform(-1.5, 1.5) - 3 * p, "off": s.get("off", 0) + tt, "end": False, "src": ("lib", n)})
            if s.get("end"):
                out.append({**base, "file": f"lib_{s['end']}.mp3", "gain": s.get("endGain", lib_gain(s["end"])), "off": s.get("off", 0) + d, "end": False, "src": ("lib", s["end"])})
            continue
        stacked = "kit" in s or "layers" in s
        layers = KITS[s["kit"]] if "kit" in s else s.get("layers", [s])
        for l in layers:
            if "lib" in l: n = l["lib"]; f = f"lib_{n}.mp3"; src = ("lib", n); g0 = lib_gain(n)
            else: n = l["name"]; f = f"sfx_{n}.mp3"; src = ("sfx", n); g0 = -15
            # single sound: its own gain (default by kind); stack: entry gain (default -14) + layer offset
            g = s.get("gain", -14) + l.get("gain", 0) if stacked else s.get("gain", g0)
            off = s.get("off", 0) + (l.get("off", 0) if stacked else 0)
            align = (l.get("align") or (s.get("align") if not stacked else None)) == "end"
            out.append({**base, "file": f, "gain": g, "off": off, "end": align, "src": src})
    return out

def gen(vd, cj):
    S = json.load(open(vd / "sound.json")); C = json.load(open(cj)); P, total = plan(C); od = vd / "sound"; od.mkdir(exist_ok=True)
    need_pick = gen_music(S, P, od)
    prompts = {s["name"]: s for s in S.get("sfx", []) if s.get("prompt")}
    for s in S.get("sfx", []):
        for l in s.get("layers", []):
            if l.get("prompt"): prompts[l["name"]] = l
    for name, s in prompts.items():
        out = od / f"sfx_{name}.mp3"
        if out.exists() and out.stat().st_size > 2000: continue
        code = post("https://api.elevenlabs.io/v1/sound-generation", {"text": s["prompt"], "duration_seconds": max(0.5, s.get("dur", 1.5)), "prompt_influence": 0.6}, out)
        print("sfx", name, code)
    idx = lib_index(); used = {i["src"][1] for i in expand(S, idx) if i["src"][0] == "lib"}
    miss = sorted(n for n in used if n not in idx)
    if miss: sys.exit(f"unknown lib sounds: {miss} (see voice/sfxlib/index.json)")
    for n in used: shutil.copyfile(LIB / f"{n}.mp3", od / f"lib_{n}.mp3")
    if used or prompts: shutil.copyfile(LIB / "ir_short.wav", od / "ir_short.wav")
    print(f"lib sounds copied: {len(used)}")
    if need_pick and not os.environ.get("NOPICK"): pick(vd)

def box(cmd): return subprocess.run(["ssh", BOX, cmd], check=True)

def pick(vd):
    """Score the music takes on the box (dynamics, onset density, spectral balance), keep the best as sound/music_NN.mp3, log picks.json."""
    od = vd / "sound"; td = od / "takes"
    if not any(td.glob("music_*_t*.mp3")): return
    rd = f"/root/qv/sound_pick_{int(time.time())}"
    box(f"mkdir -p {rd}/takes {rd}/out")
    subprocess.run(["rsync", "-a", str(ROOT / "sndscore.py"), f"{BOX}:{rd}/"], check=True)
    subprocess.run(["rsync", "-a", f"{td}/", f"{BOX}:{rd}/takes/"], check=True)
    box(f"cd {rd} && nice -n 19 {BOXPY} sndscore.py music takes out")
    subprocess.run(["rsync", "-a", f"{BOX}:{rd}/out/", f"{od}/"], check=True)
    box(f"rm -rf {rd}")
    old = json.load(open(od / "picks.json"))
    for f in td.glob("music_*_t*.mp3"):
        if (od / f"{f.stem.rsplit('_t', 1)[0]}.mp3").exists(): f.unlink()  # losers + winner originals: the picked one is already in sound/
    print("picks logged:", od / "picks.json", {k: v["chosen"] for k, v in old.items()})

# ---------- box mix ----------
def mixsh(vd, cj):
    """Bash for the box. Inputs in the CWD: voice.m4a (narration), sound/*, sound.json. Output: mix.m4a.
    Voice first: music gets a 30 Hz HPF + a -3 dB presence dip at 2.8 kHz and is sidechain-ducked by the voice; SFX go to a bus
    (gentle comp 3:1 + short room reverb) that is also lightly ducked by the voice; then everything is summed and limited."""
    S = json.load(open(vd / "sound.json")); C = json.load(open(cj)); P, total = plan(C); M = S.get("mix", {})
    mdb = M.get("musicDb", -20); sdb = M.get("sfxDb", 0); vdb = M.get("verbDb", -14); duck = M.get("duck", True)
    idx = lib_index()
    ins = ["-i voice.m4a"]; f = []; mus = []; n = 1
    for i, m in enumerate(S.get("music", [])):
        a, b = seg_span(m, P); d = b - a
        ins.append(f"-i sound/music_{i:02d}.mp3")
        f.append(f"[{n}:a]atrim=0:{d:.2f},asetpts=PTS-STARTPTS,afade=t=in:d=1.2,afade=t=out:st={max(0, d - 1.5):.2f}:d=1.5,volume={mdb}dB,adelay={int(a * 1000)}|{int(a * 1000)}[m{i}]"); mus.append(f"[m{i}]"); n += 1
    inst = []
    for x in expand(S, idx):
        if x["act"] not in C: continue
        cue = C[x["act"]]["cues"].get(x["cue"])
        if cue is None: continue
        t = P[x["act"]][0] + cue + x["off"]
        meta = idx.get(x["src"][1], {}) if x["src"][0] == "lib" else {}
        mt = meta.get("metrics", {})
        if x["end"]:  # riser ends on the cue; a swell that peaks early lands its peak on the cue instead
            t -= meta.get("dur", 1.0) if mt.get("peak_pos", 1) >= 0.8 else mt.get("attack_s", 0)
        elif meta.get("kind") == "hit": t -= min(1.0, mt.get("attack_s", 0))  # the hit's PEAK lands on the cue
        if t < 0 or t > total: continue
        inst.append((x["file"], t, x["gain"] + sdb))
    files = sorted({fi for fi, _, _ in inst}); fx = []
    for fi in files:
        uses = [u for u in inst if u[0] == fi]; ins.append(f"-i sound/{fi}")
        lbl = "".join(f"[s{n}_{k}]" for k in range(len(uses)))
        f.append(f"[{n}:a]aformat=sample_rates=44100:channel_layouts=stereo,asplit={len(uses)}{lbl}" if len(uses) > 1 else f"[{n}:a]aformat=sample_rates=44100:channel_layouts=stereo[s{n}_0]")
        for k, (_, t, g) in enumerate(uses):
            f.append(f"[s{n}_{k}]volume={g:.1f}dB,adelay={int(t * 1000)}|{int(t * 1000)}[x{n}_{k}]"); fx.append(f"[x{n}_{k}]")
        n += 1
    vs = 3 if fx else 2
    f.append(f"[0:a]asplit={vs}" + "".join(f"[v{k}]" for k in range(1, vs + 1)))
    if mus:
        f.append(f"{''.join(mus)}amix=inputs={len(mus)}:normalize=0,apad=whole_dur={total:.2f},highpass=f=30,equalizer=f=2800:t=q:w=1.0:g=-3[mus]")
        f.append("[mus][v1]sidechaincompress=threshold=0.03:ratio=6:attack=15:release=350[duck]" if duck else "[mus]anull[duck][v1]anullsink")
    else:
        f.append(f"anullsrc=r=44100:cl=stereo,atrim=0:{total:.2f}[duck];[v1]anullsink")
    outs = ["[v2]", "[duck]"]
    if fx:
        comp = f"{''.join(fx)}amix=inputs={len(fx)}:normalize=0,acompressor=threshold=-20dB:ratio=3:attack=5:release=120:makeup=1"
        if (vd / "sound" / "ir_short.wav").exists():  # v1 sound dirs have no IR: then the bus is comp-only
            ins.append("-i sound/ir_short.wav"); ir = n
            f.append(comp + ",asplit=2[fxd][fxw]")
            f.append(f"[fxw][{ir}:a]afir=dry=10:wet=10,volume={vdb}dB[rev]")
            f.append("[fxd][rev]amix=inputs=2:normalize=0[fxb]")
        else:
            f.append(comp + "[fxb]")
        f.append("[fxb][v3]sidechaincompress=threshold=0.06:ratio=2.5:attack=5:release=200[fx]"); outs.append("[fx]")
    f.append(f"{''.join(outs)}amix=inputs={len(outs)}:normalize=0,alimiter=limit=0.95[out]")
    return ("ffmpeg -loglevel error -y " + " ".join(ins) + " -filter_complex \"" + ";".join(f) + f"\" -map \"[out]\" -t {total:.2f} -c:a aac -b:a 192k mix.m4a"
            + f"\n# sfx instances: {len(inst)} from {len(files)} files")

# ---------- palette build ----------
def libgen(names):
    spec = json.load(open(LIB / "spec.json")); suf = spec.get("suffix", "")
    todo = [e for e in spec["sfx"] if not names or e["name"] in names]
    td = LIB / "_takes"; td.mkdir(exist_ok=True)
    for e in todo:
        for t in range(2):
            out = td / f"{e['name']}_t{t}.mp3"
            if out.exists() and out.stat().st_size > 1500: continue
            for attempt in range(3):
                code = post("https://api.elevenlabs.io/v1/sound-generation", {"text": e["prompt"] + suf, "duration_seconds": max(0.5, e["dur"]),
                            "prompt_influence": 0.7, "model_id": "eleven_text_to_sound_v2"}, out)
                if code == "200" and out.stat().st_size > 1500: break
                print("retry", e["name"], t, code); time.sleep(3)
        print("took", e["name"], flush=True)
    rd = f"/root/qv/sfxlib_build_{int(time.time())}"
    box(f"mkdir -p {rd}/takes {rd}/out")
    subprocess.run(["rsync", "-a", str(ROOT / "sndscore.py"), str(LIB / "spec.json"), f"{BOX}:{rd}/"], check=True)
    if (LIB / "index.json").exists(): subprocess.run(["rsync", "-a", str(LIB / "index.json"), f"{BOX}:{rd}/out/"], check=True)
    subprocess.run(["rsync", "-a", f"{td}/", f"{BOX}:{rd}/takes/"], check=True)
    box(f"cd {rd} && nice -n 19 {BOXPY} sndscore.py lib takes spec.json out && nice -n 19 {BOXPY} sndscore.py ir out/ir_short.wav")
    subprocess.run(["rsync", "-a", f"{BOX}:{rd}/out/", f"{LIB}/"], check=True)
    box(f"rm -rf {rd}")
    shutil.rmtree(td)

if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "libgen": libgen(sys.argv[2:]); sys.exit()
    vd = pathlib.Path(sys.argv[2]).expanduser()
    if cmd == "pick": pick(vd); sys.exit()
    cj = pathlib.Path(sys.argv[3]).expanduser()
    if cmd == "gen": gen(vd, cj)
    elif cmd == "plan":
        S = json.load(open(vd / "sound.json")); P, _ = plan(json.load(open(cj)))
        for i, m in enumerate(S.get("music", [])):
            if "mood" in m or "sections" in m: print(i, json.dumps(wire(music_plan(m, P, S), S.get("musicModel", MUSIC_MODEL)), indent=1))
            else: print(i, "legacy prompt:", m.get("prompt"))
    else: print(mixsh(vd, cj))
