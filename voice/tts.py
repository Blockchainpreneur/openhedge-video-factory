"""Narration with Luis's voice (ElevenLabs v4 Turbo) + mandatory post-processing.

Usage: python3 voice/tts.py <script.txt> <out_basename>
       python3 voice/tts.py --reprocess <out_basename> [from_speed=1.13]   # redo speed + master from _raw, no API call
- Splits the script into paragraphs and generates each one (curl, so no Python SSL issues).
- Strips every [tag] and (tag): the user forbids ElevenLabs emotion/audio tags, they sound fake.
- Post-processing (user rule 2026-11-23): pitch 0.7% lower and 7% faster (user 2026-11-26; was 13%), with no other change.
  The ffmpeg chain is asetrate(×0.993) → aresample → atempo(1.13/0.993).
  Then voice/master.py (2026-12-23): corrective EQ, two-stage compression, de-esser, generated air above 16 kHz, limiter.
  Preset = env QV_VOICE_PRESET (default "asmr_puro", chosen by the user 2026-12-23; "off" = old sound). Stem level -20 LUFS = what the mix (ducking, SFX) is balanced for. Mastering never changes timing, so cues stay exact.
Writes <out>_raw.wav (lossless pcm_48000 from ElevenLabs) and <out>.wav (the final audio used in the video).
Cue markers: write {name} anywhere in the text (not spoken). Uses the /with-timestamps endpoint and writes
<out>.cues.json = {"dur": s, "cues": {name: s}, "words": [[s, word], ...]} with times in the FINAL (sped-up) audio.
"""
import base64, shutil, json, os, re, subprocess, sys, pathlib, tempfile, wave
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import master
VOICE = __import__("os").environ.get("ELEVENLABS_VOICE_ID", "")           # Luis G Voice (professional clone, fine-tuned for v4)
MODEL = "eleven_v4_turbo"
# Settings the user set in the UI (2026-11-23): stability 13%, similarity max, clone strength max.
# Assumption: on v4 the API exposes "Clone strength" through `style` (the style slider is hidden in v4).
SETTINGS = {"stability": 0.13, "similarity_boost": 1.0, "style": 1.0, "use_speaker_boost": True}
PITCH, SPEED = 0.993, 1.07  # user 2026-11-26: speed +7% (was +13%)
PRESET = os.environ.get("QV_VOICE_PRESET", "asmr_puro")
RATE = 48000
ROOT = pathlib.Path(__file__).resolve().parent.parent

def key():
    for l in open(os.path.expanduser("~/.config/secrets/elevenlabs.env")):
        if l.startswith("ELEVENLABS_API_KEY="): return l.split("=", 1)[1].strip()

def clean(t):
    t = re.sub(r"\[[^\]]*\]", "", t)
    t = re.sub(r"\([^)]*\)", "", t)
    return re.sub(r"[ \t]+", " ", t).strip()

def ffmpeg(*args):
    subprocess.run(["npx", "remotion", "ffmpeg", "-loglevel", "error", "-y", *args], cwd=ROOT / "remotion", check=True)

def probe(f):
    r = subprocess.run(["npx", "remotion", "ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)],
                       cwd=ROOT / "remotion", capture_output=True, text=True, check=True)
    return float(r.stdout.strip())

def finish(raw, final):
    """raw (wav or legacy mp3) -> pitch/speed -> master -> final wav"""
    ffmpeg("-i", str(raw), "-ac", "1", "-af", f"aresample={RATE},asetrate={int(RATE * PITCH)},aresample={RATE},atempo={SPEED / PITCH:.5f}", str(final))
    if PRESET != "off": master.write(str(final), master.master(master.read(str(final)), PRESET, -20.0))

def write_pcm(path, pcm):
    with wave.open(str(path), "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(RATE); w.writeframes(pcm)

def split_cues(p):
    """'a {x}b' -> ('a b', {'x': 2})"""
    cues = {}; out = ""; i = 0
    for m in re.finditer(r"\{([A-Za-z0-9_.-]+)\}", p):
        out += p[i:m.start()]; cues[m.group(1)] = len(out); i = m.end()
    out += p[i:]
    sp = re.sub(r"[ \t]+", " ", out)
    return out, cues

def main(src, out):
    k = key(); raw_paras = [p for p in re.split(r"\n\s*\n", pathlib.Path(src).read_text()) if clean(p)]
    tmp = pathlib.Path(tempfile.mkdtemp()); parts = []; cues = {}; words = []; offset = 0.0
    paras = []
    for p in raw_paras:
        t, c = split_cues(clean(p).replace("\n", " ")); paras.append((t, c))
    for i, (p, pc) in enumerate(paras):
        body = tmp / f"r{i}.json"; body.write_text(json.dumps({"text": p, "model_id": MODEL, "voice_settings": SETTINGS,
            "previous_text": paras[i - 1][0] if i else None, "next_text": paras[i + 1][0] if i + 1 < len(paras) else None}))
        js = tmp / f"p{i:03d}.json"
        code = subprocess.run(["curl", "-s", "-o", str(js), "-w", "%{http_code}", "-H", f"xi-api-key: {k}", "-H", "Content-Type: application/json",
            "-d", f"@{body}", f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE}/with-timestamps?output_format=pcm_48000"], capture_output=True, text=True).stdout
        if code != "200": sys.exit(f"paragraph {i}: HTTP {code} {js.read_text()[:200] if js.exists() else ''}")
        d = json.loads(js.read_text()); pcm = base64.b64decode(d["audio_base64"])
        al = d.get("alignment") or {}; st = al.get("character_start_times_seconds", []); chars = al.get("characters", [])
        def at(ci):
            ci = min(ci, len(st) - 1)
            return offset + (st[ci] if st else 0.0)
        for name, ci in pc.items(): cues[name] = at(ci)
        w = ""; ws = None
        for ci, ch in enumerate(chars):
            if ch.isspace():
                if w: words.append([ws, w]); w = ""
            else:
                if not w: ws = at(ci)
                w += ch
        if w: words.append([ws, w])
        parts.append(pcm); offset += len(pcm) / 2 / RATE; print(f"paragraph {i + 1}/{len(paras)} ok")
    raw = pathlib.Path(f"{out}_raw.wav").resolve(); final = pathlib.Path(f"{out}.wav").resolve()
    write_pcm(raw, b"".join(parts)); finish(raw, final)
    sc = 1 / SPEED  # asetrate(xPITCH) stretches by 1/PITCH, atempo(SPEED/PITCH) compresses: net 1/SPEED
    pathlib.Path(f"{out}.cues.json").write_text(json.dumps({"dur": probe(final), "cues": {n: round(t * sc, 3) for n, t in cues.items()},
        "words": [[round(t * sc, 3), w] for t, w in words]}))
    shutil.rmtree(tmp, ignore_errors=True)
    print("final:", final, f"{len(cues)} cues")

def reprocess(out, from_speed):
    """Re-apply post-processing at the current SPEED from <out>_raw.wav or a legacy _raw.mp3 (no API call); rescale existing cue times made at from_speed."""
    raw = pathlib.Path(f"{out}_raw.wav").resolve(); raw = raw if raw.exists() else raw.with_suffix(".mp3"); final = pathlib.Path(f"{out}.wav").resolve(); cj = pathlib.Path(f"{out}.cues.json")
    finish(raw, final)
    d = json.loads(cj.read_text()); f = from_speed / SPEED
    cj.write_text(json.dumps({"dur": probe(final), "cues": {n: round(t * f, 3) for n, t in d["cues"].items()}, "words": [[round(t * f, 3), w] for t, w in d["words"]]}))
    print("reprocessed:", final)

if __name__ == "__main__":
    if sys.argv[1] == "--reprocess": reprocess(sys.argv[2], float(sys.argv[3]) if len(sys.argv) > 3 else 1.13)
    else: main(sys.argv[1], sys.argv[2])
