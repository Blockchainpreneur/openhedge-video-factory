"""Music beds + SFX for a video version and the box-side mix script. v3 (2026-12-15: music NEVER from ElevenLabs).

Usage:
  python3 voice/sound.py gen <ver_dir> <cues.json> [--seg 0,2] [--tag X] [--no-pull] [--allow-eleven-sfx] [--mixkit|--from-lib|--ace [--takes N] [--max-chunk 60]]
        # palette SFX copies -> <ver_dir>/sound/, then music via voice/music_ace.py -> sound/music_NN.mp3 + sound/picks.json.
        # Music source (music_ace.DEFAULT_SRC when no flag): --mixkit = curated Mixkit tracks chosen per mood/act
        # (voice/music_mixkit.py, box, seconds; Content-ID caveat there); --from-lib = ACE bed library voice/music_lib/.
        # --ace: generate this version with ACE-Step 1.5 on the box instead (flock /root/qv/render.lock, ~1 h per segment
        # under load: only when the user asks for bespoke music). New library moods: music_ace.py libgen <mood>.
        # Custom name/prompt SFX would call ElevenLabs: gen exits unless --allow-eleven-sfx is passed.
  python3 voice/sound.py pick <ver_dir>               # legacy box-side take picker for sound/takes/music_NN_t*.mp3
  python3 voice/sound.py mixsh <ver_dir> <cues.json>  # print the bash mix script (run ON THE BOX: apt ffmpeg) -> mix.m4a
  python3 voice/sound.py plan <ver_dir> <cues.json>   # print the ACE chunk plan + time estimate + the Mixkit track per act (no box / API calls)
  python3 voice/sound.py libgen [name ...] --allow-eleven-sfx  # (re)build voice/sfxlib/ from sfxlib/spec.json (ElevenLabs SFX API)

sound.json (full schema + example: .claude/skills/video-pipeline/SKILL.md step 4). Backward compatible with v1 files:
  music[]: {"from","to","prompt"}                      legacy free prompt (used as the ACE caption, instrumental forced)
           {"from","to","mood"|"sections",...}         house identity + one chunk per act (act boundaries = arc changes)
  sfx[]:   {"act","cue","name","prompt","dur","gain"}  legacy custom sound (sound/sfx_<name>.mp3; generating it needs --allow-eleven-sfx)
           {"act","cue","lib":"impact_heavy"}          curated palette sound; "kit":"slam" = preset layer stack;
           {"act","cue","layers":[{"lib",..,"off","gain"}]}  several sounds on one cue; {"act","cue","roll":"tick","dur":s} counter roll
           common: "gain" dB (entry level; layer gains add), "off" s from the cue, "align":"end" (sound ENDS at the cue: risers)
  mix:     {"musicDb":-20,"sfxDb":0,"verbDb":-14,"duck":true,"lufs":-14}   ("lufs" optional: final loudness for YouTube)
Timeline = same plan as the renderer: first act at 0.3 s, then each act starts after the previous one's dur + 0.5 s.
A music segment covers [start(from) - 0.5, end(to) + 1.5]; segments crossfade over 1.5 s. Never prints the API key.
"""
import json, os, sys, pathlib, subprocess, time, shutil, random

ROOT = pathlib.Path(__file__).resolve().parent
LIB = ROOT / "sfxlib"
BOX = os.environ.get("QV_BOX", "user@your-render-server")
BOXPY = "/root/qv/yt/bin/python"

# ---------- channel house identity (no artist names; used by music_ace.py for the ACE-Step captions) ----------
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

# (music_v1/v2 composition-plan wire format + gen_music removed 2026-12-15: music NEVER from ElevenLabs -> voice/music_ace.py)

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

def gen(vd, cj, allow_eleven_sfx=False, ace_opts=None):
    """Palette SFX copies + (only with allow_eleven_sfx) legacy custom ElevenLabs SFX, then music via ACE-Step on the box.
    Music NEVER calls ElevenLabs (user rule 2026-12-15): it is delegated to voice/music_ace.py."""
    S = json.load(open(vd / "sound.json")); C = json.load(open(cj)); P, total = plan(C); od = vd / "sound"; od.mkdir(exist_ok=True)
    prompts = {s["name"]: s for s in S.get("sfx", []) if s.get("prompt")}
    for s in S.get("sfx", []):
        for l in s.get("layers", []):
            if l.get("prompt"): prompts[l["name"]] = l
    todo = {n: s for n, s in prompts.items() if not ((od / f"sfx_{n}.mp3").exists() and (od / f"sfx_{n}.mp3").stat().st_size > 2000)}
    if todo and not allow_eleven_sfx:
        sys.exit(f"custom SFX {sorted(todo)} would call the ElevenLabs sound-generation API (credits are reserved for the voice). "
                 "Use palette sounds from voice/sfxlib/index.json (\"lib\"/\"kit\"/\"layers\"), or pass --allow-eleven-sfx explicitly.")
    for name, s in todo.items():
        code = post("https://api.elevenlabs.io/v1/sound-generation", {"text": s["prompt"], "duration_seconds": max(0.5, s.get("dur", 1.5)), "prompt_influence": 0.6}, od / f"sfx_{name}.mp3")
        print("sfx", name, code)
    idx = lib_index(); used = {i["src"][1] for i in expand(S, idx) if i["src"][0] == "lib"}
    miss = sorted(n for n in used if n not in idx)
    if miss: sys.exit(f"unknown lib sounds: {miss} (see voice/sfxlib/index.json)")
    for n in used: shutil.copyfile(LIB / f"{n}.mp3", od / f"lib_{n}.mp3")
    if used or prompts: shutil.copyfile(LIB / "ir_short.wav", od / "ir_short.wav")
    print(f"lib sounds copied: {len(used)}")
    import music_ace  # ACE-Step 1.5 on the box (flock render.lock, nice 19); skips existing music_NN.mp3
    music_ace.gen(vd, cj, **(ace_opts or {}))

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
    # opt-in ("mix": {"lufs": -14}): YouTube plays at -14 LUFS and never turns quiet videos up; ours measured about -20
    loud = f"loudnorm=I={M['lufs']}:TP=-1.5:LRA=11,aresample=48000," if M.get("lufs") else ""
    f.append(f"{''.join(outs)}amix=inputs={len(outs)}:normalize=0,{loud}alimiter=limit={0.84 if loud else 0.95}[out]")
    return ("ffmpeg -loglevel error -y " + " ".join(ins) + " -filter_complex \"" + ";".join(f) + f"\" -map \"[out]\" -t {total:.2f} -c:a aac -b:a {320 if loud else 192}k mix.m4a"
            + f"\n# sfx instances: {len(inst)} from {len(files)} files")

# ---------- palette build ----------
def libgen(names, allow_eleven_sfx=False):
    if not allow_eleven_sfx: sys.exit("libgen calls the ElevenLabs sound-generation API (credits are reserved for the voice): pass --allow-eleven-sfx explicitly")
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
    argv = sys.argv[1:]; allow = "--allow-eleven-sfx" in argv; argv = [a for a in argv if a != "--allow-eleven-sfx"]
    sys.path.insert(0, str(ROOT)); import music_ace
    argv, ace = music_ace.opts(argv)  # --takes N --seg 0,2 --max-chunk S --no-pull --tag X (music_ace flags)
    cmd = argv[0]
    if cmd == "libgen": libgen(argv[1:], allow); sys.exit()
    vd = pathlib.Path(argv[1]).expanduser()
    if cmd == "pick": pick(vd); sys.exit()
    cj = pathlib.Path(argv[2]).expanduser()
    if cmd == "gen": gen(vd, cj, allow, ace)
    elif cmd == "plan":
        music_ace.print_plan(vd, cj, ace["max_chunk"], ace["takes"])
        import music_mixkit
        if music_mixkit.available(): music_mixkit.print_plan(vd, cj, ace["tag"])
    else: print(mixsh(vd, cj))
