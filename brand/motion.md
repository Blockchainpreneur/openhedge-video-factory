# Motion system v2 — full-screen scientific geometry

> **Where this disagrees with `.claude/skills/video-script/SKILL.md` or `.claude/skills/video-pipeline/mono-style.md` (2026-12-23), those two win.**

Approved by the user on 2026-11-24 after three rejected directions. This is the standard for every video; the v1 scene library below it is reference material only.

## What was rejected, and why
- **Scene per paragraph** (v1, rated 1/10): it felt like a PowerPoint, nothing moved between cards, and charts lacked detail.
- **Sparse prototype**: thin primitives on an empty canvas, basic and not aesthetic.
- **Dashboard board**: one persistent board with panels. The user liked the motion but rejected the layout: "take me full screen to each thing separately".

## The rules
1. **One constant sky for the whole video**: `mixHorizon` plus a soft dark radial pool behind the figure. Never change the background between scenes.
2. **Full screen, one figure at a time.** No cards, panels or dashboards. Geometry floats on the sky.
3. **A strong geometric hook every 3–5 s**, starting on a spoken word. Inside each figure something meaningful changes at least every ~2 s: a draw-on, a morph, a counter, a second layer, an algorithm step.
4. **Every figure is a real applied-math or science object** that explains the sentence being spoken. Examples: a quantization staircase, golden-angle phyllotaxis, a causal attention matrix, Minkowski light-cones, Moiré interference, hidden-Markov diagrams, Lotka–Volterra phase portraits, log-log scaling laws with iso-FLOP valleys, √n envelopes, Galton boards, Black–Scholes fans, Roll's lag-1 autocovariance.
5. **No sentences, titles or statement cards.** Allowed:
   - numbers, years, tickers, formulas and symbols;
   - short data labels attached to a mark (4 words or fewer);
   - white pills for tags.
6. **Charts carry their details**: axes, ticks, units, the exact source numbers.
7. **Accuracy**: labelled numbers come only from the source video or the narration. Illustrative shapes never get invented values.
8. **Transitions**: blur + slight scale crossfade (0.4 s), a soft peach glow and a drop shadow on the figure.
9. **Never**:
   - camera zoom or push on the whole frame;
   - light sweeps;
   - floating bokeh or decorative drifting particles (particles only when they ARE the data);
   - split backgrounds;
   - black text on light;
   - important content below y ≈ 900, which is the light horizon band.

## Story and CTAs
- **The personal story is context only.** Write in first person and never force it.
- **Deepen every technical point.** Name the recognised funds and papers and say how they apply the concept, using sourced facts only.
- **Promise a part 2** (10× bigger) whenever something interesting appears, with "like and follow for part 2".
- **Mid and final OpenHedge CTAs.** Never say or show the referral code; say "the code and the link are in the description".
- **Voice**: ElevenLabs v4 clone, pitch −0.7 %, speed +7 % (user 2026-11-26; was +13 %) (`voice/tts.py`).

## How to build a video (pipeline v2)
1. **Write narration per act** in `queue/items/<id>/v5/NN_name.txt`, with `{cue}` markers before the words where something should change (one every ~5–7 words).
2. **Voice**: run `python3 voice/tts.py NN_name.txt NN_name` to produce `NN_name.wav` and `NN_name.cues.json` (word-level times, already sped up). Then run `build_cues.py` to collect everything into `cues.json` and copy the wavs to `public/`.
3. **Acts**: `acts/AXX.tsx` exports `build(cue) → Spec[]`. Each `{ at: cue("x"), native: true, el: (t) => <Figure t={t} b={[cue("y") - cue("x")]} /> }`; beat offsets put internal changes on spoken words. The first spec starts at 0, and the act is covered to its end.
4. **Figures** live in `figs/AXX.tsx`: native 1920×1080 SVG, Geist, numbers at weight 300 with tabular digits. Helpers come from `hooks.tsx`, exact numbers from `data.ts` (`SRC`).
5. **Shell**: `FullVideo.tsx` is the same for every video (sky, pool, crossfades, audio, progress bar). Composition `GPTAct` with `{"only": "<act>"}` previews one act.
6. **Verify**: render stills every 2–3 s and look at them (overlaps, clipping, empty frames, label size).
   - Check that the gap between figure changes is ≤ 5 s.
   - `scripts/list_figs.tsx` prints the figure timeline.
7. **Render**: run `render.sh` for muted per-act chunks at concurrency 1 (re-render only the acts you changed), then `assemble.sh` to concat, add the narration track and mux.
