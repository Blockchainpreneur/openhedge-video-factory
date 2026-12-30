# MONO: how the videos look

Approved by the user on 2026-12-23 ("ya está, me gusta"), refined the same day with the marks of `preview/estilo2/votos8.json`. Before a new video, re-read the marks and notes in `preview/estilo2/votos*.json`.
Engine to copy for a full video: `remotion/src/videos/full15/` (stills on a detached job, the gate, lists that can't saturate; delete its `gate.ok`)
- `scenes.txt`: every scene, the words that start it, its inner cues, `*` = background cut. Written before drawing.
- `build.py`: voice word times + scenes.txt -> `tl.json` (snapped to the music grid) and `data.json`. No cue marks needed in the script.
- `Scenes.tsx` (one function per scene), `draw.tsx` (canvas figures, curves, bars, tags), `mix.py` (sound from the same tl.json), `full.sh stills a b step out.jpg | render`, `fin.sh name` (waits, joins, checks, brings back).
- Act 01 and its parts come from `remotion/src/videos/mini/Seda4.tsx`, `figs.ts`, `kit.tsx`.

## Principles
1. **Minimal, Apple-like.** One idea per screen, lots of empty space, the whole frame used: big word on the left (120 to 260 px, one short line under it), figure on the right. No dashboards, no presentation look, no text screens.
2. **Every figure means something.** Interesting mathematics tied to the sentence, computed from a formula or from the video's data. Banned: decorative stars, banknotes, ornaments.
3. **Flat 2D.** No spheres, no shaded solids, no Blender. Lines may hint at depth only inside charts.
4. **Black and white.** Pure `#000` and `#fff`, changing with a hard one-frame cut on a cue every 1.5 to 4 s. **The main line is always black or white. Green `#12c76a` and red `#ff3b30` only in details:** the chosen path, the tip of a curve, a marker, a loss, the switch.
5. **Never still.** A finished chart or grid keeps living: a light runs along the curve, a wave crosses the grid, the tip pulses, dots travel the branches, and the whole scene grows 2% from start to end. Without this the first full render had 41 frozen moments.
6. **Aesthetic motion.** Everything draws itself, eases hard and never bounces; real motion blur (4 sub-frames). Start a figure up to 0.5 s before its cut so no screen opens blank.

## Figures (library `preview/estilo2/fig/figs.js`, copied to `figs.ts`)
| Figure | Says | Mark |
|---|---|---|
| **Decision tree** (`arbol` radial, `arbolH` wide) | choosing, testing ideas, the rule | "brutal, usa mucho esta y variantes" |
| **Flow** (`corriente`) | money and markets moving, OpenHedge | "me encanta" |
| **Year rings** (`rings` in the engine) | years passing | "me encanta" |
| Apollonian circles (`apolonio`) | 500 companies, few giants | yes |
| Sunflower (`girasol`) | many attempts, one kept | yes |
| Contour map (`descenso`) | improving step by step | yes |
| Territories (`voronoi`) | versions competing | yes |
| Star polygon (`pasos`) | 17.5-hour nights | yes |
| 34 years in a circle (`anios`) | night against day, year by year | yes |
| Squares (`cuadros`), golden spiral (`aureo`) | money multiplying, compounding | yes |
| Galton board (`galton`), random walks (`caminatas`) | luck | yes |
| Cancelling waves (`cancelan`) | gain eaten by cost | yes |
| Round maze (`laberinto`), flat lock | the locked year | yes |
| Switch | plug and play | yes |

Use the tree or a variant at least twice per video. **Rejected:** value spiral, times-table circle, Fourier circles, Lissajous, circular histories, moiré, threads between curves, Hilbert path, cipher, 24-hour clock with hand. New figures follow the same recipe: a formula, lines or dots, one detail in green.

Words beside a figure must end before it starts (x about 860): 13 letters fit at 104 px, 17 at 92 px.

## Silhouettes
Flat, solid, detail only on the contour (`Solid`); never lines inside. At least two per minute.
- Luis is the only person: habla, piensa, manos, movil, perfil3, laptop, perfil, espalda, frente, camina. Liked: from the back facing the big lined circle.
- Whale swimming among fish, bull against bear with the price as the border. Animals: bull5, bison1, bear1, whale1, whale3, shark2, lion1.
- Black on white; white on black only for the bull in the duel.

## Charts
- One exact curve, thick, black or white. Lines shade the area under it.
- Axis with values, dates, title of 2 to 4 words (84 px), value at the tip, source line at the bottom (25 px: data, dates, costs, scale).
- One dimension line for the comparison that matters ("23 times", "−60%").
- Counting numbers and their tags move on whole frames, so they stay sharp.
- Real trades and simulated trades are never confused.

## Real pages and photos
Rules in `recreation.md`. Components `Page` (page with green marker) and the Fama scene in `Seda4.tsx`.

## What fits on one screen
User, 2026-12-29: "el estilo del último video no se me hizo aesthetic, algunas de las pantallas estaban saturadas". A screen is made of exactly these:
- **One figure**, and only one: a chart, or a real page, or a photo, or a logo, or a grid. Two pieces of evidence come one after the other, never stacked.
- **One title** (2 to 4 words) and **one short line** under it, or one big number with its line. 12 words at most besides the source.
- **One source line**, at the bottom.
- **At least half the screen empty.**
- A list: the current step with its small line; the other steps quiet. 5 or more steps: only the current one is named (`Steps` in `full15/kit7.tsx` does it).
- A grid of dots or coins: 50 marks at most (a share out of 100 is drawn as 50).
- A real page: one crop, the headline or two lines of text, at a size that reads without pausing.
- Words never sit on top of a texture (flow lines, rings, grids).

`gate.py density` measures every still: **FAIL** (over 0.55 of the screen filled, or over 60 separate elements) blocks the render; **LOOK** (0.45 or 40) goes to `flag.jpg`, and each one is opened and simplified unless it is a single clean chart.

## Logos of what is named
User, 2026-12-29: "cuando hables de claude usa el logo de claude, lo mismo con openai, grok etc.; siempre usa logos reales de lo que hables".
- **Every scene whose sentence names a company, product or AI shows its real logo**, from `remotion/public/logos/` (`Mono n="logos/claude.svg"`), every time it is named, not only the first.
- The logo is the figure or sits beside it. An AI is its logo: never a robot, a chat bubble, a drawn asterisk or its name set as type.
- A name that isn't in `remotion/src/videos/brands.json`: add its line there and put its official mark in `public/logos/` (official press kit, `@lobehub/icons-static-svg` or `simple-icons`; open it and check it before using it). Do it while writing `scenes.txt`, before drawing.
- `gate.py logos` reads the script against each scene's code and blocks the render. Its "NAMES TO CHECK" line is read every time: a company there with no line in `brands.json` is added.
- Indices that aren't a company (S&P 500) need no logo, and ours is never put next to somebody's index logo.

## OpenHedge logo
Small OpenHedge globe and name, bottom right, on every frame, always the negative of the background. Keep 300 x 90 px free there.

## Banned everywhere
Grey backgrounds, transitions made of bars, bull charge, engraved figures, his photo as sign-off, dot crowd, chaos and fractal scenes, firma4, cima4, escala4, ballena4, duelo5.
