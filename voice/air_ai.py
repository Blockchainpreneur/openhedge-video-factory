"""Free, open-source rebuild of the highs the ElevenLabs model never outputs: AP-BWE (MIT code and weights), CPU, on the box.

Usage (box): /root/qv/bwe/venv/bin/python air_ai.py <in.wav> <out.wav> [16|24]
Only the band above the crossover comes from the model; everything below stays Luis's original samples, so the voice
identity is untouched. Same length in and out, so cues stay valid. Run voice/master.py afterwards.
"""
import json, sys, time
import numpy as np, scipy.io.wavfile as wav, torch
from scipy.signal import fftconvolve, firwin, resample_poly
sys.path.insert(0, "/root/qv/bwe/repo")
from env import AttrDict
from datasets.dataset import amp_pha_istft, amp_pha_stft
from models.model import APNet_BWE_Model
from safetensors.torch import load_file

SR, CHUNK, PAD = 48000, 48000 * 8, 48000 // 2


def load(k):
    d = f"/root/qv/bwe/w{k}"; h = AttrDict(json.load(open(d + "/config.json"))); m = APNet_BWE_Model(h)
    sd = load_file(f"{d}/g_{k}kto48k.safetensors"); sd = {n.removeprefix("generator."): v for n, v in sd.items()}
    m.load_state_dict(sd); return m.eval(), h


def extend(x, m, h):
    out = np.zeros(len(x)); lr = h.lr_sampling_rate
    for a in range(0, len(x), CHUNK):  # overlapping context on both sides; only the clean middle is kept
        s, e = max(0, a - PAD), min(len(x), a + CHUNK + PAD)
        y = np.pad(x[s:e], (0, 4800)); y = resample_poly(resample_poly(y, 1, SR // lr), SR // lr, 1)[: len(y)]
        with torch.inference_mode():
            amp, pha, _ = amp_pha_stft(torch.tensor(y, dtype=torch.float32)[None], h.n_fft, h.hop_size, h.win_size)
            amp, pha, _ = m(amp, pha); g = amp_pha_istft(amp, pha, h.n_fft, h.hop_size, h.win_size)[0].numpy()
        n = min(CHUNK, len(x) - a); out[a:a + n] = g[a - s:a - s + n]
    return out


if __name__ == "__main__":
    k = int(sys.argv[3]) if len(sys.argv) > 3 else 16
    sr, x = wav.read(sys.argv[1]); assert sr == SR, sr; x = x.astype(float) / 32768; peak = np.abs(x).max() + 1e-9; t = time.time()
    m, h = load(k); g = extend(x / peak * 0.9, m, h) * peak / 0.9
    lp = firwin(511, 0.86 * h.lr_sampling_rate / 2, fs=SR)  # linear-phase split: low = original, high = model
    y = fftconvolve(x, lp, "same") + g - fftconvolve(g, lp, "same")
    wav.write(sys.argv[2], SR, (np.clip(y, -1, 1) * 32767).astype(np.int16)); print(f"{len(x) / SR:.1f}s of audio in {time.time() - t:.0f}s")
