"""Box-side objective analysis + house-level normalisation of the Mixkit tracks (numpy/scipy + apt ffmpeg, no librosa).
Run with /root/qv/yt/bin/python under nice 19 (OMP_NUM_THREADS=1), one track at a time:

  mixkit_analyze.py <src_dir with *.mp3 + index.json> <out_dir>
    -> out_dir/<id>.mp3 (normalised like music_lib: -17.5 dBFS-RMS gated, peaks <= -1 dBFS, 192k) + out_dir/analysis.json

Nothing here "listens": every number is a measurement. Per track: tempo (onset-envelope autocorrelation, octave-folded to
70-180 BPM, plus per-30 s tempo stability), onset density, RMS per 2 s (dB), spectral centroid, band shares (sub/low/mid/
presence 1-4 kHz/air), key (Krumhansl-Schmuckler on chroma) and key stability (share of 8 s windows agreeing with the global
key or its relative), intro/outro length (time to reach / after leaving the body level), breakdowns (>= 4 s at >= 6 dB under
the body level) and drops (>= 5 dB rise between the 6 s before and after), beat-aligned loop points inside the body (most
similar band/chroma frames >= 30 s apart), and steadiness (std of the body's 2 s RMS).
"""
import json, sys, pathlib, subprocess
import numpy as np

SR_A = 22050  # analysis rate (mono)

def dec(path, sr, ch):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-ac", str(ch), "-ar", str(sr), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, ch).copy()

def db(v): return 20 * np.log10(np.maximum(v, 1e-9))

def stft(m, n=2048, hop=512):
    k = 1 + (len(m) - n) // hop
    idx = np.arange(n)[None, :] + hop * np.arange(k)[:, None]
    out = np.empty((k, n // 2 + 1), np.float32); w = np.hanning(n).astype(np.float32)
    for s in range(0, k, 2048):  # chunked: bounded RAM
        out[s:s + 2048] = np.abs(np.fft.rfft(m[idx[s:s + 2048]] * w, axis=1))
    return out

KK_MAJ = np.array([6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88])
KK_MIN = np.array([6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17])
NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]

def key_of(ch):
    best = (-9, 0, "min")
    for r in range(12):
        for mode, prof in (("maj", KK_MAJ), ("min", KK_MIN)):
            c = np.corrcoef(ch, np.roll(prof, r))[0, 1]
            if c > best[0]: best = (c, r, mode)
    return best

def same_key(a, b):  # identical or relative major/minor
    if a[1:] == b[1:]: return True
    if a[2] == "min" and b[2] == "maj": return (a[1] + 3) % 12 == b[1]
    if a[2] == "maj" and b[2] == "min": return (b[1] + 3) % 12 == a[1]
    return False

def tempo(env, fps):
    e = env - env.mean(); ac = np.correlate(e, e, "full")[len(e) - 1:]; ac /= ac[0] + 1e-9
    lags = np.arange(len(ac)); bpm = 60 * fps / np.maximum(lags, 1)
    ok = (bpm >= 60) & (bpm <= 200)
    prior = np.exp(-0.5 * (np.log2(bpm / 122.0) / 0.9) ** 2)  # mild prior around club tempo, wide
    sc = np.where(ok, ac * prior, -1); L = int(np.argmax(sc))
    d = 0.0
    if 0 < L < len(ac) - 1:  # parabolic sub-lag refinement (raw lag resolution is ~3-6 BPM at 43 fps)
        y0, y1, y2 = ac[L - 1], ac[L], ac[L + 1]; den = y0 - 2 * y1 + y2
        if den < 0: d = float(np.clip(0.5 * (y0 - y2) / den, -0.5, 0.5))
    b = 60 * fps / (L + d)
    while b < 70: b *= 2
    while b > 180: b /= 2
    return round(b, 1), float(ac[L])

def analyse(path):
    m = dec(path, SR_A, 1)[:, 0]; dur = len(m) / SR_A
    hop = 512; fps = SR_A / hop; S = stft(m, 2048, hop); f = np.fft.rfftfreq(2048, 1 / SR_A); P = S ** 2
    # onset envelope (log spectral flux) + peaks
    L = np.log1p(100 * S); flux = np.maximum(0, np.diff(L, axis=0)).sum(axis=1); flux = np.concatenate([[0], flux])
    from scipy.ndimage import median_filter
    thr = median_filter(flux, 17) + 0.5 * flux.std()
    pk = np.nonzero((flux > thr) & (flux >= np.roll(flux, 1)) & (flux >= np.roll(flux, -1)))[0]
    keep = []; [keep.append(p) for p in pk if not keep or (p - keep[-1]) / fps > 0.05]
    onset_t = np.array(keep) / fps
    bpm, conf = tempo(flux, fps)
    win = int(30 * fps); tempos = [tempo(flux[s:s + win], fps)[0] for s in range(0, len(flux) - win + 1, win)]
    t_stab = float(np.mean([abs(t - bpm) / bpm < 0.04 or abs(2 * t - bpm) / bpm < 0.04 or abs(t - 2 * bpm) / bpm < 0.04 for t in tempos])) if tempos else 1.0
    # energy per 2 s
    n2 = int(2 * SR_A); rms2 = np.array([np.sqrt(np.mean(m[s:s + n2] ** 2) + 1e-12) for s in range(0, len(m) - n2 // 2, n2)])
    e2 = db(rms2); body_lvl = float(np.percentile(e2, 75))
    # spectral
    fr = int(2 * fps); cen = (P * f).sum(1) / (P.sum(1) + 1e-12)
    cen2 = [float(np.median(cen[s:s + fr])) for s in range(0, len(cen), fr)]
    tot = P.sum() + 1e-12; band = lambda a, b: float(P[:, (f >= a) & (f < b)].sum() / tot)
    bands = {"sub": band(20, 60), "low": band(60, 250), "lowmid": band(250, 1000), "presence_1_4k": band(1000, 4000), "air": band(4000, 11025)}
    pres_t = P[:, (f >= 1000) & (f < 4000)].sum(1) / (P.sum(1) + 1e-12)
    pres2 = np.array([pres_t[s:s + fr].mean() for s in range(0, len(pres_t), fr)])
    # chroma + key
    sel = (f >= 130) & (f <= 4200)  # below ~130 Hz the 10.8 Hz bins are wider than a semitone
    pc = (np.round(12 * np.log2(f[sel] / 261.63)) % 12).astype(int)
    C = np.zeros((len(S), 12), np.float32)
    for k in range(12): C[:, k] = S[:, sel][:, pc == k].sum(1)
    gk = key_of(C.sum(0)); w8 = int(8 * fps); wins = [key_of(C[s:s + w8].sum(0)) for s in range(0, len(C) - w8 + 1, w8)]
    k_stab = float(np.mean([same_key(w, gk) for w in wins])) if wins else 1.0
    # intro / outro / body
    near = np.nonzero(e2 >= body_lvl - 4)[0]
    intro_s = float(near[0] * 2) if len(near) else 0.0; outro_s = float(max(0, dur - (near[-1] + 1) * 2)) if len(near) else 0.0
    b0, b1 = intro_s, dur - outro_s
    body = e2[int(b0 // 2): max(int(b0 // 2) + 1, int(b1 // 2))]
    steady_db = float(np.std(body)) if len(body) > 2 else 0.0
    # breakdowns (>= 4 s, >= 6 dB under body) and drops (>= 5 dB rise, 6 s before vs after)
    lowmask = e2 < body_lvl - 6; brk = []; s = None
    for i, v in enumerate(list(lowmask) + [False]):
        t = i * 2
        if v and s is None: s = t
        if not v and s is not None:
            if t - s >= 4 and s > b0 and t < b1: brk.append([float(s), float(t)])
            s = None
    drops = []
    for i in range(3, len(e2) - 3):
        rise = e2[i:i + 3].mean() - e2[i - 3:i].mean()
        if rise >= 5 and (not drops or i * 2 - drops[-1]["t"] > 12): drops.append({"t": float(i * 2), "rise_db": round(float(rise), 1)})
    # loop points: beat-aligned, inside the body, most similar 4 s feature windows >= 30 s apart
    hop_l = 0.5; nb = 16; edges = np.geomspace(40, 10000, nb + 1)
    bandE = np.stack([P[:, (f >= edges[k]) & (f < edges[k + 1])].sum(1) for k in range(nb)], 1)
    step = int(hop_l * fps); nf = len(S) // step
    F = np.stack([np.concatenate([np.log1p(1e3 * bandE[j * step:(j + 1) * step].mean(0)), 3 * (C[j * step:(j + 1) * step].mean(0) / (C[j * step:(j + 1) * step].mean(0).sum() + 1e-9))]) for j in range(nf)])
    F = (F - F.mean(0)) / (F.std(0) + 1e-6); ctx = 8  # 4 s context
    G = np.stack([F[j:j + ctx].ravel() for j in range(nf - ctx)]); G /= np.linalg.norm(G, axis=1, keepdims=True) + 1e-9
    bar = 4 * 60 / bpm
    lo = int((b0 + 2) / hop_l); hi = int((b1 - 6) / hop_l)
    loop = None
    if hi - lo > int(34 / hop_l):
        cand_s = range(lo, min(hi, lo + int(40 / hop_l))); best = (-9, None, None)
        for i in cand_s:
            js = np.arange(max(i + int(30 / hop_l), hi - int(60 / hop_l)), hi)
            if not len(js): continue
            sim = G[js] @ G[i]; j = int(js[np.argmax(sim)])
            if sim.max() > best[0]: best = (float(sim.max()), i, j)
        if best[1] is not None:
            ls = best[1] * hop_l; le = ls + round((best[2] - best[1]) * hop_l / bar) * bar  # whole bars
            if le > b1 - 2: le -= bar
            loop = {"start": round(ls, 2), "end": round(le, 2), "sim": round(best[0], 3), "bars": int(round((le - ls) / bar))}
    if loop is None: loop = {"start": round(b0, 2), "end": round(max(b0 + 8, b1 - 1), 2), "sim": None, "bars": None}
    return {"dur": round(dur, 2), "bpm": bpm, "bpm_conf": round(conf, 3), "tempo_stability": round(t_stab, 2), "tempos_30s": tempos,
            "onsets_per_s": round(len(onset_t) / dur, 2), "energy_db_2s": [round(float(v), 1) for v in e2], "body_level_db": round(body_lvl, 1),
            "dyn_db": round(float(np.percentile(e2, 95) - np.percentile(e2, 10)), 1), "steady_db": round(steady_db, 2),
            "centroid_hz": round(float(np.median(cen)), 0), "centroid_2s": [round(v) for v in cen2], "bands": {k: round(v, 4) for k, v in bands.items()},
            "presence_2s_max": round(float(pres2.max()), 4), "presence_2s_std": round(float(pres2.std()), 4),
            "key": f"{NOTES[gk[1]]} {gk[2]}", "key_corr": round(float(gk[0]), 3), "key_stability": round(k_stab, 2),
            "intro_s": intro_s, "outro_s": round(outro_s, 1), "clear_intro": intro_s >= 4, "clear_outro": outro_s >= 4,
            "breakdowns": brk, "drops": drops, "loop": loop}

def normalise(src, dst):
    sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent)); import sndscore as sc
    x = dec(src, sc.SR, 2); g = sc.loudness_gain(x, -17.5); y = x * 10 ** (g / 20); pk = float(np.abs(y).max())
    if pk > 0.89: y *= 0.89 / pk
    sc.encode(y, dst, "192k"); return round(float(g), 2), round(pk, 3)

if __name__ == "__main__":
    src, out = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
    idx = json.load(open(src / "index.json")); res = {}
    ap = out / "analysis.json"
    if ap.exists(): res = json.load(open(ap))
    for t in idx:
        tid = pathlib.Path(t["file"]).stem
        if tid in res and (out / f"{tid}.mp3").exists(): continue
        g, pk = normalise(src / t["file"], out / f"{tid}.mp3")
        a = analyse(out / f"{tid}.mp3"); a["norm_gain_db"] = g; a["norm_peak_pre_cap"] = pk; res[tid] = a
        json.dump(res, open(ap, "w"), indent=1)
        print(f"{tid:>4} {t['title'][:24]:<24} {a['bpm']:6.1f} BPM ({a['tempo_stability']:.2f}) ons {a['onsets_per_s']:4.1f}/s pres {a['bands']['presence_1_4k']:.3f} "
              f"key {a['key']} ({a['key_stability']:.2f}) intro {a['intro_s']:.0f}s outro {a['outro_s']:.0f}s drops {len(a['drops'])} loop {a['loop']['start']}-{a['loop']['end']}", flush=True)
