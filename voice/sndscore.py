"""Box-side audio analysis for sound.py (run with /root/qv/yt/bin/python, nice 19; needs numpy + apt ffmpeg).

  sndscore.py music <takes_dir> <out_dir>          # music_NN_t*.mp3 -> best take per NN, loudness-matched -> out_dir/music_NN.mp3 + picks.json
  sndscore.py lib <takes_dir> <spec.json> <out_dir> # <name>_t*.mp3 -> best take per kind, trimmed + level-normalised -> out_dir/<name>.mp3 + index.json
  sndscore.py ir <out.wav>                         # short stereo room impulse response for the SFX bus reverb

Music score (0..1, logged): dynamics (p95-p10 of 400 ms loudness, sweet spot 7-14 dB), onset density (spectral-flux onsets/s,
sweet spot ~2-6/s for a bed under voice), spectral balance (low/mid/presence/air shares; presence 2-5 kHz is where the voice lives,
so a bed that piles energy there is penalised), minus dropouts (silent windows) and clipping.
SFX score depends on kind: hit = fast attack + crest + decaying tail; riser = rising energy ending near the top; whoosh = smooth hump;
tick = one short sharp event; texture = steady coverage of the requested length; tonal = peaky spectrum + clean attack.
"""
import json, re, subprocess, sys, pathlib
import numpy as np

SR = 44100

def decode(path, ch=2):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-ac", str(ch), "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, ch).copy()

def encode(x, path, br="112k"):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", str(x.shape[1]), "-i", "-", "-c:a", "libmp3lame", "-b:a", br, str(path)],
                   input=np.ascontiguousarray(x, np.float32).tobytes(), check=True)

def db(v): return 20 * np.log10(np.maximum(v, 1e-9))

def frames_rms(m, win, hop):
    n = max(1, 1 + (len(m) - win) // hop)
    idx = np.arange(win)[None, :] + hop * np.arange(n)[:, None]
    idx = np.minimum(idx, len(m) - 1)
    return np.sqrt(np.mean(m[idx] ** 2, axis=1))

def stft_mag(m, n=1024, hop=512):
    if len(m) < n: m = np.pad(m, (0, n - len(m)))
    k = 1 + (len(m) - n) // hop
    idx = np.arange(n)[None, :] + hop * np.arange(k)[:, None]
    return np.abs(np.fft.rfft(m[idx] * np.hanning(n), axis=1))

def onsets(m, hop=512):
    S = stft_mag(m, 1024, hop); S = np.log1p(100 * S)
    flux = np.maximum(0, np.diff(S, axis=0)).sum(axis=1)
    if len(flux) < 5: return 0, flux
    w = 17; pad = np.pad(flux, (w // 2, w // 2), mode="edge")
    med = np.array([np.median(pad[i:i + w]) for i in range(len(flux))])
    thr = med + 0.5 * flux.std()
    pk = [i for i in range(1, len(flux) - 1) if flux[i] > thr[i] and flux[i] >= flux[i - 1] and flux[i] >= flux[i + 1]]
    pk2 = []  # min gap 50 ms
    for p in pk:
        if not pk2 or (p - pk2[-1]) * hop / SR > 0.05: pk2.append(p)
    return len(pk2), flux

def bands(m):
    S = stft_mag(m, 4096, 2048) ** 2; f = np.fft.rfftfreq(4096, 1 / SR); tot = S.sum() + 1e-12
    share = lambda a, b: float(S[:, (f >= a) & (f < b)].sum() / tot)
    return {"low": share(20, 200), "mid": share(200, 2000), "presence": share(2000, 5000), "air": share(5000, 20000)}

def tri(v, lo, a, b, hi):
    """1 inside [a,b], linear to 0 at lo / hi."""
    if v <= lo or v >= hi: return 0.0
    if v < a: return (v - lo) / (a - lo)
    if v > b: return (hi - v) / (hi - b)
    return 1.0

def music_metrics(x):
    m = x.mean(axis=1); dur = len(m) / SR
    core = m[int(SR * 1.0): max(int(SR * 1.0) + SR, len(m) - SR)]
    L = db(frames_rms(core, int(0.4 * SR), int(0.1 * SR)))
    dyn = float(np.percentile(L, 95) - np.percentile(L, 10))
    n_on, _ = onsets(core); ons = n_on / max(1e-3, len(core) / SR)
    B = bands(core)
    silent = float(np.mean(L < -50)); clip = float(np.mean(np.abs(x) > 0.999))
    s_dyn = tri(dyn, 2, 7, 14, 24)
    s_on = tri(ons, 0.3, 2.0, 6.0, 11.0)
    s_bal = 1.0 - min(1.0, abs(B["low"] - 0.45) * 1.2 + max(0, B["presence"] - 0.12) * 4 + max(0, 0.02 - B["air"]) * 10 + max(0, 0.15 - B["mid"]) * 3)
    score = 0.35 * s_dyn + 0.35 * s_on + 0.30 * s_bal - 0.8 * silent - 20 * clip
    return {"dur": round(dur, 2), "dyn_db": round(dyn, 2), "onsets_per_s": round(ons, 2), "bands": {k: round(v, 3) for k, v in B.items()},
            "silent": round(silent, 3), "clip": round(clip, 5), "s_dyn": round(s_dyn, 3), "s_on": round(s_on, 3), "s_bal": round(s_bal, 3), "score": round(score, 4)}

def loudness_gain(x, target=-14.0):
    """Integrated-ish loudness (gated 400 ms RMS, K-weighting skipped) -> gain to target dBFS-RMS."""
    L = db(frames_rms(x.mean(axis=1), int(0.4 * SR), int(0.1 * SR)))
    g = L[L > (L.max() - 20)]
    return target - 10 * np.log10(np.mean(10 ** (g / 10)))

def cmd_music(td, od):
    td, od = pathlib.Path(td), pathlib.Path(od); od.mkdir(parents=True, exist_ok=True)
    groups = {}
    for p in sorted(td.glob("music_*_t*.mp3")):
        groups.setdefault(re.match(r"(music_\d+)_t\d+", p.stem).group(1), []).append(p)
    picks = {}
    for seg, takes in sorted(groups.items()):
        res = []
        for p in takes:
            x = decode(p); res.append((music_metrics(x), p, x))
        best = max(res, key=lambda r: r[0]["score"])
        x = best[2]; g = loudness_gain(x, -17.5); y = x * 10 ** (g / 20)  # -17.5 = mean level of the v1 beds, so musicDb keeps its meaning
        pk = np.abs(y).max()
        if pk > 0.89: y *= 0.89 / pk  # keep true peaks below ~-1 dBFS
        encode(y, od / f"{seg}.mp3", "192k")
        picks[seg] = {"chosen": best[1].name, "gain_db": round(float(g), 2), "takes": {r[1].name: r[0] for r in res}}
        print(seg, "->", best[1].name, " ".join(f"{r[1].name}:{r[0]['score']:.3f}" for r in res), flush=True)
    json.dump(picks, open(od / "picks.json", "w"), indent=1)

def sfx_metrics(x, kind, req):
    m = np.abs(x).max(axis=1); pk = float(m.max()) if len(m) else 0.0
    if pk < 1e-4: return {"score": -9, "reason": "silent"}, 0, 0
    on = np.nonzero(m > pk * 10 ** (-40 / 20))[0]; a0 = max(0, on[0] - int(0.004 * SR)); a1 = min(len(m), on[-1] + int(0.03 * SR))
    if kind == "tick": a1 = min(a1, a0 + int(0.25 * SR))
    seg = x[a0:a1].mean(axis=1); act = len(seg) / SR
    hop = int(0.01 * SR); E = db(frames_rms(seg, hop * 2, hop)); E = E - E.max()
    ipk = int(np.argmax(E)); attack = ipk * hop / SR; pos = ipk / max(1, len(E) - 1)
    crest = float(db(np.abs(seg).max()) - db(np.sqrt(np.mean(seg ** 2))))
    clip = float(np.mean(np.abs(x) > 0.999)); lead = a0 / SR
    n_on, _ = onsets(seg, 256)
    S = stft_mag(seg, 2048, 1024).mean(axis=0); tonal = float(db(S.max()) - db(S.mean()))
    slope = float(np.corrcoef(np.arange(len(E)), E)[0, 1]) if len(E) > 3 else 0.0
    if kind == "hit":
        s = 0.4 * tri(attack, -1, 0, 0.03, 0.25) + 0.3 * tri(crest, 3, 10, 30, 40) + 0.3 * (1 if pos < 0.3 else 0.3)
    elif kind == "riser":
        s = 0.5 * max(0, slope) + 0.5 * (1 if pos > 0.6 else pos)
    elif kind == "whoosh":
        s = 0.5 * tri(act, 0.1, 0.4 * req, 1.6 * req + 0.3, 4 * req + 1) + 0.5 * tri(np.std(np.diff(E)) if len(E) > 2 else 9, -1, 0, 2.5, 8)
    elif kind == "tick":
        s = 0.5 * tri(attack, -1, 0, 0.01, 0.06) + 0.3 * (1 if n_on <= 2 else 0.2) + 0.2 * tri(crest, 3, 9, 30, 40)
    elif kind == "texture":
        cover = act / max(0.3, req)
        s = 0.5 * tri(cover, 0.3, 0.8, 1.2, 2.0) + 0.5 * tri(float(np.std(E[E > -40])) if np.any(E > -40) else 20, -1, 0, 8, 18)
    else:  # tonal
        s = 0.6 * tri(tonal, 5, 18, 60, 80) + 0.4 * tri(attack, -1, 0, 0.03, 0.2)
    s -= 20 * clip + max(0, lead - 0.4)
    return {"score": round(float(s), 4), "attack_s": round(attack, 3), "peak_pos": round(pos, 2), "crest_db": round(crest, 1), "active_s": round(act, 3),
            "onsets": n_on, "tonal_db": round(tonal, 1), "slope": round(slope, 2), "clip": round(clip, 5), "lead_s": round(lead, 3)}, a0, a1

def cmd_lib(td, spec, od):
    td, od = pathlib.Path(td), pathlib.Path(od); od.mkdir(parents=True, exist_ok=True)
    S = json.load(open(spec)); idxp = od / "index.json"
    index = json.load(open(idxp)) if idxp.exists() else {}
    for e in S["sfx"]:
        takes = sorted(td.glob(f"{e['name']}_t*.mp3"))
        if not takes: continue
        res = []
        for p in takes:
            x = decode(p); met, a0, a1 = sfx_metrics(x, e["kind"], e["dur"]); res.append((met, p, x, a0, a1))
        met, p, x, a0, a1 = max(res, key=lambda r: r[0]["score"])
        y = x[a0:a1].copy(); n = len(y)
        fi = min(int(0.003 * SR), n // 4); y[:fi] *= np.linspace(0, 1, fi)[:, None]
        fo = min(int((0.006 if e["kind"] == "riser" else 0.03) * SR), n // 3); y[n - fo:] *= np.linspace(1, 0, fo)[:, None]
        # house level: loudest 50 ms window at -12 dBFS RMS, peaks capped at -1 dBFS -> sound.json gains are comparable across the palette
        L = db(frames_rms(y.mean(axis=1), int(0.05 * SR), int(0.01 * SR))).max()
        y *= 10 ** ((-12 - L) / 20); pk = np.abs(y).max()
        if pk > 0.89: y *= 0.89 / pk
        encode(y, od / f"{e['name']}.mp3")
        index[e["name"]] = {"kind": e["kind"], "dur": round(n / SR, 3), "desc": e["desc"], "use": e["use"], "prompt": e["prompt"],
                            "picked": p.name, "scores": {r[1].name: r[0]["score"] for r in res}, "metrics": met}
        print(e["name"], "->", p.name, f"{n / SR:.2f}s", " ".join(f"{r[1].name}:{r[0]['score']:.3f}" for r in res), flush=True)
    json.dump(dict(sorted(index.items())), open(idxp, "w"), indent=1)

def cmd_ir(out):
    rng = np.random.default_rng(7); n = int(0.6 * SR); t = np.arange(n) / SR
    ir = rng.standard_normal((n, 2)) * np.exp(-t * 6.9 / 0.45)[:, None]  # RT60 ~0.45 s
    for c in range(2):  # darken the tail: one-pole lowpass whose cutoff falls over time
        y = np.zeros(n); a = np.clip(0.15 + 0.8 * t / t[-1], 0, 0.95); acc = 0.0
        for i in range(n): acc = a[i] * acc + (1 - a[i]) * ir[i, c]; y[i] = acc
        ir[:, c] = y
    ir[: int(0.012 * SR)] = 0  # 12 ms pre-delay keeps transients dry
    ir /= np.abs(ir).max()
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-c:a", "pcm_s16le", out], input=ir.astype(np.float32).tobytes(), check=True)

if __name__ == "__main__":
    c = sys.argv[1]
    if c == "music": cmd_music(sys.argv[2], sys.argv[3])
    elif c == "lib": cmd_lib(sys.argv[2], sys.argv[3], sys.argv[4])
    elif c == "ir": cmd_ir(sys.argv[2])
