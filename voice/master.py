"""Voice mastering: turns the raw ElevenLabs narration into a close-mic, studio-sounding voice. Pure numpy/scipy, no API.

Usage: python3 voice/master.py <in.wav> <out.wav> [--preset asmr|asmr_ai|crisp|broadcast|cine|clean] [--lufs -16]

Never changes timing (same number of samples in and out), so cues.json stays valid.
Why each stage exists (measured 2026-12-23 on Luis's v4 Turbo clone):
  - the model outputs nothing above 16 kHz, even as pcm_48000 -> harmonics are generated to fill the "air" band;
  - 250-500 Hz sits ~4 dB above the mids (boxy) and 2-6 kHz ~16-23 dB below them (dull) -> corrective EQ;
  - peaks reach -0.4 dB with the body at -21 dB -> two gentle compression stages instead of one hard one.
"""
import sys
import numpy as np
import scipy.io.wavfile as wav
from scipy.signal import sosfilt, butter, resample_poly
from scipy.ndimage import minimum_filter1d, uniform_filter1d

SR = 48000
PRESETS = {
    # eq: (type, Hz, gain dB, Q). air/warm: level of generated harmonics (dB below the source band).
    "clean":     {"eq": [("peak", 330, -2.5, 1.0), ("peak", 3500, 2.0, 0.8), ("high", 9000, 2.0, 0.7)], "comp": (-24, 2.0), "air": -14, "warm": None, "deess": 4},
    "crisp":     {"eq": [("peak", 330, -4.0, 0.9), ("peak", 700, -1.5, 1.2), ("peak", 3200, 3.5, 0.8), ("peak", 5200, 2.5, 1.0), ("high", 9000, 5.0, 0.7)], "comp": (-26, 2.8), "air": -7, "warm": -26, "deess": 7},
    "broadcast": {"eq": [("low", 130, 3.0, 0.7), ("peak", 350, -4.5, 0.9), ("peak", 2800, 3.0, 0.8), ("high", 9000, 3.5, 0.7)], "comp": (-28, 3.5), "air": -10, "warm": -20, "deess": 6},
    "cine":      {"eq": [("low", 150, 4.0, 0.7), ("peak", 400, -3.5, 0.9), ("peak", 4200, 1.5, 0.8), ("high", 10000, 3.0, 0.7)], "comp": (-27, 3.0), "air": -11, "warm": -17, "deess": 5},
    # user 2026-12-23: "super crisp, ultra-professional mic, almost ASMR": mouth-close body, quiet details lifted, silky top.
    "asmr":      {"eq": [("low", 120, 3.5, 0.7), ("peak", 340, -5.0, 0.9), ("peak", 800, -2.0, 1.1), ("peak", 3000, 2.5, 0.9), ("peak", 6000, 2.5, 0.8), ("high", 9500, 7.0, 0.7)], "comp": (-26, 2.6), "air": -4, "warm": -22, "deess": 9, "detail": (-42, 9)},
}

# for takes already rebuilt by voice/air_ai.py: same finish, less added top because the air is already there
PRESETS["asmr_ai"] = {**PRESETS["asmr"], "air": -16, "eq": [e for e in PRESETS["asmr"]["eq"] if e[0] != "high"] + [("high", 9500, 3.5, 0.7)]}

# user marks 2026-12-23: liked "asmr" and "cine", rejected the rest. "firma" = both at once; the other two lean one way.
PRESETS["firma"] = {"eq": [("low", 140, 4.0, 0.7), ("peak", 360, -4.5, 0.9), ("peak", 800, -1.5, 1.1), ("peak", 3400, 2.0, 0.9), ("peak", 6000, 1.8, 0.8), ("high", 9500, 5.5, 0.7)], "comp": (-27, 2.8), "air": -7, "warm": -19, "deess": 8, "detail": (-42, 7)}
PRESETS["firma_intima"] = {**PRESETS["firma"], "eq": [("low", 125, 4.5, 0.7), ("peak", 350, -5.0, 0.9), ("peak", 800, -2.0, 1.1), ("peak", 3000, 2.0, 0.9), ("peak", 6200, 2.6, 0.8), ("high", 9500, 6.5, 0.7)], "air": -4, "warm": -20, "deess": 9, "detail": (-44, 12)}
# "Mas cerca": the voice the user chose in round 3 (2026-12-23). Same chain as /root/qv/estilo2/voz3.py ("asmr1"), no added breaths or mouth sounds.
PRESETS["asmr_puro"] = {**PRESETS["firma_intima"], "eq": [("low", 115, 5.5, 0.7), ("peak", 350, -5.5, 0.9), ("peak", 800, -2.5, 1.1), ("peak", 2800, 2.0, 0.9), ("peak", 6400, 3.6, 0.8), ("high", 9500, 8.5, 0.7)], "comp": (-30, 3.6), "air": -1, "warm": -18, "deess": 10, "detail": (-50, 17)}
PRESETS["firma_trailer"] = {**PRESETS["firma"], "eq": [("low", 150, 5.5, 0.7), ("peak", 400, -4.0, 0.9), ("peak", 4200, 1.8, 0.8), ("high", 9800, 4.2, 0.7)], "comp": (-28, 3.4), "air": -9, "warm": -15, "deess": 6, "detail": (-40, 5)}


def db(x):
    return 10 ** (x / 20)


def biquad(kind, f, g, q):
    a, w = 10 ** (g / 40), 2 * np.pi * f / SR
    al, c = np.sin(w) / (2 * q), np.cos(w)
    if kind == "peak":
        b, d = [1 + al * a, -2 * c, 1 - al * a], [1 + al / a, -2 * c, 1 - al / a]
    else:
        s, r = (1 if kind == "low" else -1), 2 * np.sqrt(a) * al
        b = [a * ((a + 1) - s * (a - 1) * c + r), s * 2 * a * ((a - 1) - s * (a + 1) * c), a * ((a + 1) - s * (a - 1) * c - r)]
        d = [(a + 1) + s * (a - 1) * c + r, -s * 2 * ((a - 1) + s * (a + 1) * c), (a + 1) + s * (a - 1) * c - r]
    return np.array([[*(np.array(b) / d[0]), *(np.array(d) / d[0])]])


def filt(x, kind, f, order=2):
    return sosfilt(butter(order, f, kind, fs=SR, output="sos"), x)


def envelope(x, hop=48):
    """RMS level in dB, one value per ms."""
    n = -(-len(x) // hop)
    p = np.pad(x, (0, n * hop - len(x))).reshape(n, hop)
    return 10 * np.log10((p ** 2).mean(1) + 1e-10)


def smooth(g, attack_ms, release_ms):
    a, r = np.exp(-1 / attack_ms), np.exp(-1 / release_ms)
    out, s = np.empty_like(g), 0.0
    for i, v in enumerate(g):  # one step per ms, so a 12-min video is ~720k cheap steps
        k = a if v < s else r
        s = k * s + (1 - k) * v
        out[i] = s
    return out


def apply_gain(x, g_db, hop=48):
    t = np.arange(len(x))
    return x * db(np.interp(t, np.arange(len(g_db)) * hop + hop / 2, g_db))


def compress(x, thr, ratio, attack=6, release=90, knee=8):
    over = envelope(x) - thr
    soft = np.where(over <= -knee / 2, 0, np.where(over >= knee / 2, over, (over + knee / 2) ** 2 / (2 * knee)))
    return apply_gain(x, smooth(-soft * (1 - 1 / ratio), attack, release))


def detail(x, floor_db, lift_db):
    """Upward compression: breaths, lips and word endings come forward; loud words and true silence stay where they are."""
    e = envelope(x)
    g = lift_db * np.clip((-20 - e) / 14, 0, 1) * np.clip((e - floor_db + 8) / 8, 0, 1)
    return apply_gain(x, smooth(g, 12, 60))


def deess(x, max_db):
    """Only pulls down 5-10 kHz while it dominates the voice, so consonants stay sharp but never hiss."""
    hi = filt(x, "band", (5000, 10000), 2)
    excess = envelope(hi) - envelope(filt(x, "band", (300, 4000), 2)) + 6
    active = envelope(x) > -50
    return x + apply_gain(hi, smooth(-np.clip(excess, 0, max_db) * active, 2, 40)) - hi


def harmonics(x, band, keep, level):
    """Saturate one band and keep only the new harmonics in `keep`; oversampled 4x so nothing aliases."""
    src = filt(x, "band", band, 4)
    up = resample_poly(src, 4, 1)
    drive = 4 / (np.percentile(np.abs(up), 99.5) + 1e-9)
    y = resample_poly(np.tanh(up * drive) + 0.35 * np.tanh(up * drive) ** 2, 1, 4)[: len(x)] / drive
    return filt(filt(y, "high", keep[0], 4), "low", keep[1], 4) * db(level)


def lufs(x):
    """Integrated loudness, ITU-R BS.1770-4 (mono)."""
    y = sosfilt([[1.53512485958697, -2.69169618940638, 1.19839281085285, 1, -1.69065929318241, 0.73248077421585]], x)
    y = sosfilt([[1, -2, 1, 1, -1.99004745483398, 0.99007225036621]], y)
    w, h = int(0.4 * SR), int(0.1 * SR)
    c = np.concatenate([[0], np.cumsum(y ** 2)])
    i = np.arange(0, max(1, len(y) - w), h)
    p = (c[np.minimum(i + w, len(y))] - c[i]) / w + 1e-12
    gate = p[-0.691 + 10 * np.log10(p) > -70]
    if not len(gate):
        return -70.0
    gate2 = gate[10 * np.log10(gate) > 10 * np.log10(gate.mean()) - 10]
    return -0.691 + 10 * np.log10(gate2.mean())


def limit(x, ceiling_db=-1.5, look=240):
    need = np.minimum(1, db(ceiling_db) / np.maximum(np.abs(x), 1e-9))
    return x * uniform_filter1d(minimum_filter1d(need, 2 * look + 1), look)


def master(x, preset="crisp", target=-16.0):
    p = PRESETS[preset]
    x = filt(x, "high", 70, 2)
    x = x * db(-20 - lufs(x))  # fixed working level: thresholds mean the same for every take
    for e in p["eq"]:
        x = sosfilt(biquad(*e), x)
    x = compress(x, *p["comp"])
    x = compress(x, -18, 1.6, attack=25, release=250)
    if "detail" in p:
        x = detail(x, *p["detail"])
    x = deess(x, p["deess"])
    y = x + harmonics(x, (4500, 9000), (10500, 20000), p["air"])
    if p["warm"] is not None:
        y = y + harmonics(x, (90, 320), (180, 900), p["warm"])
    for _ in range(3):  # limiting lowers loudness a little: converge on the target
        y = limit(y * db(target - lufs(y)))
    return y


def read(path):
    sr, x = wav.read(path)
    x = x.astype(np.float64) / (np.iinfo(x.dtype).max if x.dtype.kind == "i" else 1)
    if x.ndim > 1:
        x = x.mean(1)
    return resample_poly(x, SR, sr) if sr != SR else x


def write(path, x):
    dither = (np.random.default_rng(0).random((2, len(x))) - 0.5).sum(0) / 32768
    wav.write(path, SR, (np.clip(x + dither, -1, 1) * 32767).astype(np.int16))


if __name__ == "__main__":
    a = sys.argv[1:]
    opt = lambda n, d: a[a.index(n) + 1] if n in a else d
    y = master(read(a[0]), opt("--preset", "crisp"), float(opt("--lufs", -16)))
    write(a[1], y)
    print(f"{a[1]}: {len(y) / SR:.2f}s {lufs(y):.1f} LUFS peak {20 * np.log10(np.abs(y).max()):.1f} dB")
