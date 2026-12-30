"""Synthesised "mono" SFX palette, original sounds modelled on the measured anatomy of the Spotify spot the user picked
(youtube cDb-wPq0Iyk, 2:09-2:29). No samples are copied: only its proportions were measured.
  ~4 events/s; most energy under 150 Hz; short clicks that climb in pitch every ~120 ms; soft 0.5 s air sweeps at 2-6 kHz;
  a 60 Hz sub under each arrival; a sonar glide that rises and holds; soft tocks every ~0.6 s.

Usage: python3 voice/sfx_mono.py <out_dir>
"""
import pathlib
import sys
import numpy as np
import scipy.io.wavfile as wav
from scipy.signal import butter, sosfilt, fftconvolve

SR = 48000
rng = np.random.default_rng(7)


def T(d): return np.arange(int(d * SR)) / SR
def noise(d): return rng.standard_normal(int(d * SR))
def bp(x, lo, hi, o=2): return sosfilt(butter(o, (lo, hi), "band", fs=SR, output="sos"), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, "low", fs=SR, output="sos"), x)
def sweep(f): return np.sin(2 * np.pi * np.cumsum(f) / SR)
def dec(t, tau, atk=0.001): return np.minimum(1, t / atk) * np.exp(-t / tau)
def bell(t, c, up, down): return np.exp(-(((t - c) / np.where(t < c, up, down)) ** 2))


def mix(d, *parts):
    out = np.zeros(int(d * SR))
    for at, g, x in parts:
        i = int(at * SR); n = min(len(x), len(out) - i)
        if n > 0: out[i:i + n] += g * x[:n]
    return out


def room(x, wet=0.16, tau=0.09, bright=3500):
    t = T(0.45); ir = lp(noise(0.45), bright) * np.exp(-t / tau); ir[: int(0.006 * SR)] = 0
    y = fftconvolve(np.pad(x, (0, len(t))), ir / np.sqrt((ir ** 2).sum()))[: len(x) + len(t)]
    return np.pad(x, (0, len(t))) + wet * y


def click(p=1.0, body=1.0):
    """A small, rounded, expensive-feeling click: 2 ms of air on top of a tiny pitched body."""
    t = T(0.07)
    return 0.5 * bp(noise(0.07), 2200 * p, 6500 * min(p, 2)) * dec(t, 0.0022, 0.0002) + body * sweep(520 * p * (1 + 0.8 * np.exp(-t / 0.004))) * dec(t, 0.011, 0.0004)


def tock(f=150, tau=0.05):
    t = T(0.3)
    return sweep(f * (1 + 1.6 * np.exp(-t / 0.012))) * dec(t, tau) + 0.12 * lp(noise(0.3), 1800) * dec(t, 0.006)


def sub(d=1.0, f=58, tau=0.32):
    t = T(d); y = sweep(f * (1 + 0.9 * np.exp(-t / 0.03))) * dec(t, tau, 0.004)
    return np.tanh(1.6 * y) * np.minimum(1, (d - t) / 0.08)


def air(d=0.6, peak=0.5, lo=1500, hi=6500):
    t = T(d); c = d * peak; e = bell(t, c, c * 0.45, (d - c) * 0.4)
    return (0.8 * bp(noise(d), lo, hi) * e + 0.5 * bp(noise(d), 300, 1200) * bell(t, c, c * 0.35, (d - c) * 0.3)) * np.minimum(1, (d - t) / 0.03)


def sonar(d=1.5, f1=523.25):
    t = T(d); f = f1 * (1 - 0.72 * np.exp(-t / 0.075)); e = np.minimum(1, t / 0.02) * np.exp(-t / 0.42)
    return (sweep(f) + 0.22 * sweep(2 * f) * np.exp(-t / 0.2) + 0.1 * sweep(5.02 * f) * np.exp(-t / 0.12)) * e


def glass(f=1046.5, d=1.2):
    t = T(d)
    return sum(a * np.sin(2 * np.pi * f * r * t) * dec(t, k, 0.002) for r, a, k in ((1, 1, .34), (2.01, .35, .2), (2.76, .22, .13), (5.4, .08, .05)))


def riser(d=1.4):
    t = T(d); p = t / d; n = noise(d); out = np.zeros_like(t)
    for k in range(8):
        a, b = k / 8, (k + 1) / 8
        out += bp(n, 300 * 2 ** (3 * a), 700 * 2 ** (3 * a)) * np.clip(1 - abs(p - (a + b) / 2) * 6, 0, 1)
    return (out + 0.35 * sweep(90 * 2 ** (2.2 * p ** 1.6))) * p ** 2.2 * np.minimum(1, (d - t) / 0.012)


def impact():
    t = T(1.3)
    return mix(1.3, (0, 1.0, sub(1.25, 52, .36)), (0, .55, tock(170, .06)), (0, .35, click(.8)), (0.01, .10, bp(noise(1.2), 500, 4000) * np.exp(-T(1.2) / .16)))


def run(n=12, gap=0.115, up=1.075, accel=1.0):
    parts, at, p = [], 0.0, 0.8
    for i in range(n):
        parts.append((at, 0.75 + 0.25 * (i % 2), click(p, 0.9))); at += gap; gap *= accel; p *= up
    return mix(at + 0.12, *parts)


SOUNDS = {
    "tick": (lambda: click(1.0), -9), "tick_hi": (lambda: click(1.7, .7), -10), "tock": (lambda: tock(), -5),
    "run_up": (lambda: run(), -8), "run_fast": (lambda: run(22, .075, 1.035, .955), -8),
    "sub": (lambda: sub(), -4), "air": (lambda: air(), -11), "air_fast": (lambda: air(.32, .42, 2200, 8500), -11),
    "sonar": (lambda: sonar(), -9), "glass": (lambda: glass(), -12), "riser": (lambda: riser(), -9), "impact": (lambda: impact(), -3),
    "snap": (lambda: mix(.3, (0, .7, click(1.5)), (.028, 1, click(.75)), (.028, .8, tock(190, .03))), -6),
    "lid": (lambda: mix(.75, (0, .6, click(1.2)), (.02, .5, air(.3, .5, 900, 4000)), (.27, 1, tock(140, .06)), (.272, .6, click(.7))), -6),
    "morph": (lambda: mix(.7, (0, .7, click(.8)), (.1, .8, click(1.0)), (.2, .9, click(1.26)), (.3, .8, sonar(.4, 392))), -8),
    "flick": (lambda: mix(.4, *[(i * .045, .6 + .1 * i, click(1.1 + .12 * i, .5)) for i in range(5)]), -10),
    "suck": (lambda: np.concatenate([air(.6, .5)[::-1] * T(.6) / .6, np.zeros(int(.09 * SR)), impact()]), -3),
    "zoom": (lambda: sweep(420 * np.exp(-T(.7) / .35)) * bell(T(.7), .5, .3, .08) + .5 * air(.7, .75), -9),
}

if __name__ == "__main__":
    out = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
    for name, (make, peak) in SOUNDS.items():
        x = room(make()); x = x / np.abs(x).max() * 10 ** (peak / 20); x[-480:] *= np.linspace(1, 0, 480)
        wav.write(out / f"{name}.wav", SR, (x * 32767).astype(np.int16)); print(name, f"{len(x) / SR:.2f}s", end="  ")
    print()
