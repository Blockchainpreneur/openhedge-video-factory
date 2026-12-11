# Brief v6 — rebuild the video on the new script

Read `BRIEF.md` first: architecture, style rules, accuracy and verification all still apply. This file adds what changed.

## What the user said about v5
- They liked the direction.
- They asked for a script 10× better:
  - the opening promises every outcome the viewer gets by the end;
  - a story with a clear timeline (in v5 "you get lost");
  - CTAs that feel implicit and natural.
- **Whenever a person is referenced, show a good background-free photo of them. Same for logos when an organisation is referenced.**

## The new script (v6)
- Narration: `~/code/quant-video/queue/items/_Rs1u5JwgLg/v6/NN_*.txt`. The `{markers}` are cue names; times are in `cues.json` (already rebuilt for v6).
- Structure: promise → roadmap of 6 steps → step 1 idea → 2 language → 3 rules (+ the bug story) → 4 training → 5 vault → what the 1.6% is (direction / volatility / the false discovery) → 6 money → why → close (promises delivered, part 2, CTA).
- The viewer must always know where they are. **At every `{step}` cue, open the act with `<Roadmap t={t} step={N} />`** (from `story.tsx`) for ~2–3 s, then cut to the figure.
  - Act 01 introduces the roadmap: `{road}` then `s1…s6` as beats, `<Roadmap t={t} step={1} beats={[…]} />`.
  - Act 01 shows the 4 promises with `<Promises t={t} on={[…]} />` on `p1…p4`.
  - Act 13 ticks them off with `check={[…]}` on `d1…d4`.

## People and logos (blocking)
- Components in `media.tsx`:
  - `PersonHero`: a full-screen portrait moment, about 2–3 s, used when a person is introduced.
  - `PersonBadge`: a portrait badge to overlay on a figure, used for a second mention or when the figure must stay.
  - `LogoAt` / `Logo`: white monochrome, background-free.
  - Assets are listed in `media.json`. A component handles a missing asset gracefully: no photo shows, but the name pill still does. **Always pass the slug even if the asset is not there yet; it will be filled in.**
- Person slugs: `jim-simons`, `peter-brown`, `robert-mercer`, `benoit-mandelbrot`, `robert-engle`, `richard-roll`, `marcos-lopez-de-prado`, `richard-grinold`, `david-mclean`, `jeffrey-pontiff`, `gregory-zuckerman`, `greg-jensen`.
- Logo slugs: `openai`, `amazon`, `tsinghua-university`, `ibm`, `renaissance-technologies`, `google-deepmind`, `aqr-capital`, `cme-group`, `xtx-markets`, `bridgewater-associates`, `man-group`, `jane-street`, `optiver`, `two-sigma`, `nobel-prize`, `truth-social`, `openhedge`.
- **When to use them:**
  - When the narration names a person: a PersonHero on that word, with role and year as short labels (e.g. "Robert Engle" · "ARCH · Nobel 2003", logo `nobel-prize`).
  - When it names a firm or institution: its logo appears on that word, as a LogoAt over the figure or a short logo moment.
  - **Examples:** ChatGPT → `openai`; IBM speech → `ibm`; Renaissance → `renaissance-technologies`; Chronos → `amazon`; Kronos → `tsinghua-university`; Chinchilla → `google-deepmind`; López de Prado → `aqr-capital`; Man AHL → `man-group`; Jane Street and Optiver; CME → `cme-group`; XTX → `xtx-markets`; Bridgewater → `bridgewater-associates`; OpenHedge → `openhedge`.
- A logo or portrait is an accent, not a slide. Keep the geometry dominant and the pacing at a figure change every 3–5 s.

## Reuse
- `FIGS_CATALOG.md` lists the 193 v5 figures. Their wiring is in `acts_v5/AXX.tsx.txt`.
- **Reuse a figure whenever the sentence is the same idea**: import it from `figs/*` or `hooks`, re-time it to the v6 cues, and fix anything weak.
- New sentences need new figures, in your own `figs/V6_<act>.tsx` file. Do not edit existing `figs/*.tsx`, `hooks.tsx`, `media.tsx` or `story.tsx`. If a reused figure needs a change, copy it into your file under a new name.
- Implicit CTAs (09 volatility → OpenHedge leveraged S&P; 12 why → OpenHedge agent) must feel like the story's conclusion:
  - geometry that grows out of the preceding figure, e.g. the vol-target hyperbola becoming the strategy's in/out regime bands;
  - plus a small `openhedge` logo;
  - no hard-sell visuals.

## Ownership
Each agent owns `acts/AXX.tsx` for its acts plus `figs/V6_AXX.tsx`. `acts/index.ts` is already set to the v6 ids.
