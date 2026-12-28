"""Ambiance sonore originale (nappe, clic, transitions). Usage : son.py sortie.wav duree clic coupes"""
import sys, wave
import numpy as np
out, D, clic = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]); coupes = [float(x) for x in sys.argv[4].split(',')]
sr = 44100; t = np.arange(int(D * sr)) / sr; g = np.random.default_rng(3); s = np.zeros_like(t)
debut = clic or 0
env = np.clip((t - debut) / 1.5, 0, 1) * np.clip((D - t) / 1.2, 0, 1)
for i, f in enumerate([110, 164.81, 220, 277.18, 329.63]):
    s += np.sin(2 * np.pi * f * t + i) * (.55 + .45 * np.sin(2 * np.pi * (.09 + .03 * i) * t + i)) * env * [.3, .2, .16, .09, .06][i]
if not clic or True:  # pulsation douce toutes les 0,75 s
    for b in np.arange(debut + .02, D - 1, .75):
        x = t - b; m = (x >= 0) & (x < .35); s[m] += np.sin(2 * np.pi * (48 * x[m] + 5 * (1 - np.exp(-x[m] * 40)))) * np.exp(-x[m] * 11) * .5
def souffle(a, d, v):
    x = t - a; m = (x >= 0) & (x < d); n = np.convolve(g.normal(0, 1, m.sum()), np.ones(24) / 24, 'same'); s[m] += n * np.sin(np.pi * x[m] / d) ** 2 * v
for c in coupes: souffle(max(0, c - .25), .5, .55)
if clic:
    s[t < clic] += np.convolve(g.normal(0, 1, (t < clic).sum()), np.ones(60) / 60, 'same') * .06
    for a, v in ((clic - .03, .9), (clic + .05, .45)):
        x = t - a; m = (x >= 0) & (x < .03); s[m] += g.normal(0, 1, m.sum()) * np.exp(-x[m] * 260) * v
s = np.tanh(s * .9); s = s / np.abs(s).max() * .7
w = wave.open(out, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((s * 32767).astype('<i2').tobytes()); w.close()
