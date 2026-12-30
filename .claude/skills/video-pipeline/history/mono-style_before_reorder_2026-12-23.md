# MONO style: how the videos look and sound

Rules in force since 2026-12-23. The rounds that led here are in `history/`. Engine to copy: `remotion/src/videos/astra2/`.

## Picture
**0. Minimal first (user 2026-12-23, after seeing the full v2).** "Se siente torpe y no es tan minimal; traías un estilo Apple muy minimal, ahora parece presentación. Las animaciones deben ser extremadamente aesthetic, 10x más."
- The `astra2` dashboards (title top left, axes, side panels, several instruments) are **rejected**. Where rules 1, 2 and 4 below ask for them, this rule wins.
- One idea per screen, lots of empty space, but use the whole frame: words large on the left, figure on the right ("todo en el centro" was rejected in round 1).
- **Two materials, never mixed (user 2026-12-23: "que las figuras estén hechas de líneas me gusta, pero las gráficas deben ser entendibles y útiles, y recuerda las siluetas, la ballena").**
  - *Threads*: 90 fine lines that build the figures (banknote, year rings, 24-hour clock, star, lock, switch) and fill the charts. Every figure turns into the next one, with real motion blur.
  - *Silhouettes*: flat solid black, detail only on the contour, never lines inside. The swimming whale with fish, bull against bear with the price as the border, and Luis in the approved poses. At least two of them per minute.
- **Flat 2D figures only (user 2026-12-23: "no figuras 3D, solo 2D… nada de esferas").** No globe, sphere, torus or shaded solid. Lines may hint at depth only inside charts and secondary elements. Use engraved or hatched flat shapes: banknote, year rings, 24-hour clock, star, hatched lock with keyhole, switch, bands on a timeline.
- **Every figure must mean something (user 2026-12-23: "no me gusta porque no significa nada").** The 12-ray star and the banknote are banned. Use interesting mathematical geometry related to the sentence, made of lines, computed from a formula or from the video's data. Library: `preview/estilo2/fig/figs.js` (23 figures); use only the ones marked "si" in `votos8.json`.
- **Charts are readable first:** exact curve in one thick line, axis with values, dates, a value tag at the tip, a dimension line for the comparison that matters ("23 times", "−60%"), title of 2 to 4 words at 84 px, source line at the bottom. The threads only shade the area to the base value.
- Hard cut between black and white every 1.5 to 3 s, on a cue. Night is black, day is white.
- **Hectic sounds always (user 2026-12-23: "incluye los sonidos hectic que tanto nos costó elegir").** Minimal is the picture, not the sound. Every visible movement has its own approved sound: about 9 onsets per second, clicks on the 128 BPM grid that accelerate while a line draws, a hit on each arrival, 120 ms of silence in the music before the biggest hits. **Balance asked by the user after hearing it: deep hits loud (sub, latido, seco, doble, martillo, sello, trote, trago, tock: +4.5 dB over the first mix, no ducking), mid and high clicks soft (−4.5 dB, minus 3 more while he speaks), music 3 dB lower.** `mix.py` sorts them by itself: deep = more than half the energy under 250 Hz. A deep hit never lands at full level on a short word; transcribe the final mix to prove the voice is still clear. Only sounds marked "si"; pitched ones (metal, cuerda, acido, glass) stay out because they clash with music. Copy the score format from `queue/items/qhn71X0E5tI/mini/mix.py`.
- Before every new video, re-read the marks and notes in `preview/estilo2/votos*.json`.
- Engine: `remotion/src/videos/mini/Seda3.tsx`, `seda.sh`, `finish.sh`. **The user approved this look on 2026-12-23 (`prueba_2_1min.mp4`: "ya está, me gusta").** `prueba_3_1min.mp4` only confirms the sound balance.

**1. Constant stages, dense motion (user 2026-12-23, after the first MONO video).**
"2x más densidad de animaciones; en lugar de animaciones muy grandes y cambiar pantalla cada pocos segundos, más animaciones y pantallas más constantes, para no perder la información y lograr entender."
- A scene lasts 10 to 25 s. The stage (axes, clock, desk, map) stays in place while things happen on it. At most 6 or 7 scenes a minute, never a new screen per sentence.
- Each scene carries 3 to 5 connected instruments: one main chart (about 60% of the frame) and smaller ones around it that react to the same event. Example: a trade opens on the chart, the clock hand moves, the account counter ticks, the toll coin drops.
- Something new happens every 0.7 to 1 s inside the stage. What has appeared stays, dimmed if needed, so the viewer can go back to it.
- Nothing fills the frame by itself. A key number is 90 to 170 px, next to the thing it measures. No 400 px numbers.
- What's new is highlighted (green, red or full contrast); the rest rests at 35 to 55%.

**2. No text screens.** "Evita pantallas de puras letras o de más letras que animaciones."
- Never a screen whose main content is words. Text is a label (30 to 48 px), a scene title of up to 5 words (56 to 72 px, top left) or a value. All text together covers under 15% of the frame.
- A spoken line isn't repeated as a sentence on screen.

**3. Black and white.** Only pure `#000` and `#fff`. The background changes with a hard one-frame cut, only between scenes or at a scene's big turn: about every 8 to 20 s. Night is black and day is white when the story allows it. Green `#12c76a` and red `#ff3b30` only inside charts and marks.

**4. Exact charts.** Real data with axis, units, dates and dimension lines. Never invented heights. Footnotes say where our data comes from, never "published report".

**5. Silhouettes.** Flat, solid, detail only on the contour (`Solid`). Luis is the only person; approved poses: habla, piensa, manos, movil, perfil3, laptop, perfil, espalda, frente, camina. Animals: bull5, bison1, bear1, whale1, whale3, shark2, lion1. They take part in the scene (watching the chart, pushing a line), at 30 to 50% of the height. Black on white; white on black only for the bull in the duel.

**6. Logo on every frame:** small OpenHedge globe and name, bottom right, always the negative of the background (`Brand`). Keep 300 x 90 px free there.

**Liked:** demo4, ballena5, duelo4, diez4, agua4, ciclo4, vela4, moneda4, reloj, caidas, extremos. **Banned:** 3D and Blender, grey backgrounds, transitions made of bars, bull charge, engraved figures, his photo as sign-off, firma4, cima4, escala4, ballena4, duelo5, dot crowd, chaos and fractal scenes.

## Music
- **At most half of each video is minimal techno. At least half is something else** (user 2026-12-23): relaxed, modern, easy to like, hypnotic. Alternate by act; calm beds go under explanations, techno under tests and tension.
- Relaxed tracks: the ones marked "si" in `preview/estilo2/votos7.json` (board `ronda7.html`, licences in `r7/licencias.json`). Marked "si" on 2026-12-23: Night Owl (credit required), Down the River, Soul Damage, Washed Up, Lonerism, Floating Cities (credit required), Pop Track 03, Curiosity. Rejected: My Always Mood, Day Bird, Atoms in Peace, Enthusiast, Farewell, Roof Tops, Kitsune, Pilates and Yoga. In the mix they are `night river soul washed lonerism floating pop curiosity` (box, estilo2/pub/mus). Real tracks with a licence that covers monetised YouTube. Never ElevenLabs, never commercial songs.
- Techno he likes: viaje4, intriga, mate, frenesi, hipnosis, tension, caceria, latido, cursor, Mixkit 161, 160, 134. **Rejected: every other bed we synthesised** (gancho, profundo, resultado, all of rounds 5 and 6). Don't synthesise more: look for real tracks.
- No bells. Beds with a different tempo join through a cut or a silence.

## Effects
Percussive, tied to what moves, quieter than before because there are twice as many events (about -3 dB each, one accent per second at most).
Allowed: rafaga, teletipo, geiger, cartas, redoble, obturador, seco, doble, martillo, latido, derrumbe, trago, burbujas, persiana, canicas, sello, cerrojo, palmada, trote, cremallera, tick, tick_hi, tock, snap, sub, zoom. Banned: metralla, and anything pitched over music.

## Voice and level
`QV_VOICE_PRESET=asmr_puro`. Final file at -14 LUFS and peak under -1 dB, measured with ffmpeg `ebur128` (`master.lufs` is mono and reads 3 dB low).
