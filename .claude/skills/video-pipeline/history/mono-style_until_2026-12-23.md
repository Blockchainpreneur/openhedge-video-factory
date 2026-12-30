# MONO style: the approved look (rounds 1 to 4 marked, in production since 2026-12-23)

First video made with it: `qhn71X0E5tI` (`remotion/src/videos/astra/`). Copy its engine for the next ones.
It replaces the LOOK, the SFX palette, the music and the voice finish. Script, storytelling, data rules, CTA and render steps in SKILL.md stay.
**This section wins over everything below it.** Later sections are history: use them only for what this one doesn't cover.

## FINAL RULES (marks of round 4 in `preview/estilo2/votos4.json`)
- **OpenHedge logo on EVERY video (user 2026-12-23):** globe icon plus the word "OpenHedge", small and discreet, bottom-right corner, from the first frame to the last. It must always be the negative of the background and change with it: one white layer with `mix-blend-mode: difference` on top of everything (component `Brand` in `astra/kit.tsx`). Keep that corner free of text and charts (about 300 x 90 px).
- **Background changes: hard cut, in one frame.** He prefers it ("el efecto que cambia de golpe me gusta mas"). The change made of many bars/lines (`barras`) is banned. Silhouettes may also carry the change: head (`p-cabeza`), whale (`p-ballena`), back (`p-espalda`). The bull charge (`p-toro`) is banned.
- Only pure `#000` and `#fff`, flipping constantly. Green `#12c76a` and red `#ff3b30` only inside charts.
- Silhouettes: flat, solid, detail on the contour only (`Solid`). Black on white; white only for the bull in the duel.
- **Liked scenes:** demo4 (the whole mix), ballena5 (swimming whale), duelo4 (the border is the price), diez4, agua4, ciclo4, vela4, moneda4.
- **Rejected scenes:** firma4 (candle inside the head), cima4 (him on the summit), escala4 (him facing the whale), ballena4, duelo5.
- **Music:** viaje4 (several beds in one journey), intriga, mate, frenesi, hipnosis, tension, caceria, latido, Mixkit 161/160/134. Rejected: gancho, profundo, resultado. `caida2` has no mark: don't use it. **From the second video of the queue on (user 2026-12-23):** alternate with beds that have the character of the "clicky" demos; of round 5 he liked only `cursor` (132 BPM, `voice/techno5.py`), the rest of round 5 is rejected. 132 and 128 BPM beds join only through a cut or a silence.
- **Sounds:** rafaga, teletipo, geiger, cartas, redoble, obturador, seco, doble, martillo, latido, derrumbe, trago, burbujas, persiana, canicas, sello, cerrojo, palmada, trote, cremallera, plus tick, tick_hi, tock, snap, sub, zoom. Rejected: metralla. No pitched sounds over music.
- **Voice:** `QV_VOICE_PRESET=asmr_puro`.
- **Loudness:** -14 LUFS measured with ffmpeg `ebur128` on the final file, not with `master.lufs` (it is mono and reads 3 dB low on our mixes). `mix.py` of qhn71X0E5tI/v1 already corrects it: copy that one.
- **Candidates waiting for marks:** `voice/techno6.py` (132 BPM: vacio, puntero, nube, colmena, destello, chispa, viaje6), board `ronda5.html`, marks in `votos5.json` under `mus6-*`. Use only the ones he likes.
- One scene per idea, a visible change every 1 to 1.5 s, charts exact with source, dates and dimension lines.

## History: rules written before round 4 (marks of round 3)
- **"Detailed silhouette" means a flat, solid shape with the detail on the CONTOUR only**: loose hair, stubble, fur. Never lines, engraving or shading inside. Model: the backlit head in `cDb-wPq0Iyk` (5-9 s). This replaces the engraved `Ink` figures, which were all rejected.
- Silhouettes are black on white. White on black only for the bull in the duel. A black screen is the inside of a silhouette.
- Use `Solid` in `scenes4.tsx` with `sil4.json` (built by `voice/sil4.py`): vector, hairs that sway, `swim` and `gait` for body movement.
- Liked whale: round 1 (`ballena`). Liked duels: `duelo` and `duelo2`. Liked charts: reloj, caidas, extremos, plus the picture of vela and moneda.
- Rejected: his photo as sign-off (`cierre`), the pose montage, the chaos and fractal scenes, the drawn transitions.
- **No bells or plucks in music, and no pitched effects over it** (no glass, metal, cuerda in a mix). Effects are percussive and sit on the 128 BPM grid.
- Beds approved: tension, caceria, latido, Mixkit 161, 160, 134. New candidates: `voice/techno4.py`.
- Sounds approved: rafaga, teletipo, geiger, cartas, redoble, obturador, seco, doble, martillo, latido, metal, cuerda, acido, derrumbe, trago, burbujas.
- **Voice decided: `asmr_puro`** (no added breaths or mouth sounds).
- Board: `preview/estilo2/ronda4.html`, marks in `votos4.json`.

## Round 3 rules (history, 2026-12-23)
- **Only pure black `#000` and pure white `#fff` backgrounds, no grey, flipping from one to the other constantly.** Small chart elements may use another colour (green, red). This replaces graphite `#1b1b1b` and the old ban on pure black.
- **His silhouette keeps the small details**: hair, necklace, clothing creases. Never the smooth one. Files: `pub/ink/*_{b,w}.png` on the box, component `Ink` in `scenes3.tsx`.
- **His photo is used directly, with no reveal effect, and rarely**: only sometimes at the very start or end. "Almost always on screen" was rejected.
- Animals act: the whale swallows fish, bull and bear fight over the chart. Very dynamic. Avoid generic figures.
- Scientific, exact charts matter as much as the animals: always with dimension lines, labels, source and date. Never invent heights or times for decoration.
- Hectic sounds, and hectic minimal techno beds, a different one per emotion (`techno3.py`, 128 BPM, all joinable).
- Voice: `firma_intima` and `firma_trailer` liked, `firma` rejected; he asked for more ASMR on the intimate one (small breaths). Round 3 candidates: `asmr_puro`, `asmr_respira`, `asmr_total`.
- Poses liked: habla, piensa, manos, movil, perfil3, laptop, perfil, espalda, frente, camina1. The rest are banned.
- Board: `preview/estilo2/ronda3.html` (`build3.py`, `server.py` on :8791), marks in `votos3.json`. **Read votos3.json before producing.** Scenes: `scenes3.tsx`; run with `r3.sh stills|render`.

## Decided by the user in rounds 1 and 2 (history)
- **Flat 2D only. No 3D figures**: no glossy candles, no lighting on objects, no Blender.
- **Every human silhouette is Luis**, traced from the photos he liked in Higgsfield (`sil2.json`, `l_*`; matching black-and-white photos in `public/luis/`). He wants more presence for himself, with varied poses. The generic person is banned.
- **People named in the script**: their real photo, black and white, plus their name. **Everything named (firm, exchange, coin, product)**: its real logo. Log the photo licence in the video's credits.
- **Charts must be instantly clear**: one idea, big labels, real data with source and date. Any exaggerated scale is stated on screen.
- **Interesting mathematical geometry**, computed for real (Fourier circles, Galton board, times-table circle, root-time cone).
- Backgrounds: flat graphite `#1b1b1b`, pure white, studio white. Banned: pure black, halo, top light, half and half, dot grid.
- Accent: none, green or red. Banned: amber, blue.
- Animals: bull5, bison1, bear1, whale1, whale3, shark2, lion1, lion2. No others.
- Liked scenes: giant silhouette, half-and-half duel. Banned: dot crowd.
- "Everything in the centre" was rejected: use the whole frame, large and off-centre.
- "Every shape becomes the next one" was approved.
- Sound: the "cine" density. Allowed: tick, tick_hi, tock, snap, lid, flick, run_fast, morph, zoom, glass, sub. Banned: run_up, air, air_fast, sonar, riser, impact, suck.
- Voice: liked `asmr` and `cine`, rejected the rest including the AI step. `firma` blends both; round 2 picks between `firma`, `firma_intima`, `firma_trailer`.

## Picture
- **Never Blender or any 3D program (user 2026-12-23).** Emulate the look in code only: Remotion, SVG, canvas and gradients, rendered on the box.
- Two worlds only: white shapes on graphite, or black shapes on white. Flat fills, no shading.
- **The signature move:** the object goes flat white, the camera pulls back, and the black screen turns out to be the inside of a silhouette. Use it at act changes and big answers, not on every beat.
- **Every shot becomes the next one.** No cross-dissolves, no cuts between unrelated shapes. Ask of each beat: how does this shape turn into that one?
- Text sits beside the subject, small caption under a big number.
- Something always moves, even if only a slow camera push. Fast moves overshoot nothing: ease out hard, never bounce.
- Words slide up from behind a mask one after another and leave upwards with blur. Never fade letters, never bounce text.
- One idea per frame. This deliberately relaxes the old "at least 3 live elements" gate: big negative space is the style. Pace stays: a visible change every 1-1.5 s.
- Data stays honest: charts only from `SRC`; silhouettes and shapes carry the metaphor, never fake numbers.

## Building blocks (`remotion/src/estilo2/`)
- `scenes2.tsx`: the current scenes and the `Luis` component (silhouette to photo). Start here.
- `kit.tsx`: `Sil` (public-domain silhouettes from PhyloPic, CC0 or public domain mark), `Words`, `Sfx`, easings.
- `scenes.tsx`: round 1, reference only (contains banned 3D candles).
- Check a silhouette by eye before using it: `bull1`-`bull3` are cows, one with udders. Bulls are `bull5`, `bull6`, `bison1`.
- `box.sh stills comp:frame ...` and `box.sh render comp ...` run everything on the box.

## Sound (`voice/sfx_mono.py`, synthesised here, no samples, no ElevenLabs)
Measured on the Spotify spot: about 4 onsets per second, most energy under 150 Hz, clicks that climb in pitch every ~120 ms, 0.5 s air sweeps at 2-6 kHz, a 60 Hz sub under each arrival, a sonar glide that rises and holds.
- Arrival = `sub` + `snap`. Shape change = `lid` or `morph`. Camera move = `zoom`. Counter or chart drawing = `run_fast`. Pulse = `tock`. Answer = `glass`.
- Each word of on-screen text gets one `tick`. Leave ~90 ms of silence before a big hit.

## Voice (`voice/master.py`, wired into `voice/tts.py`)
- ElevenLabs is requested as `pcm_48000`, never MP3. The model still outputs nothing above 16 kHz, so the mastering generates that air.
- Always Luis's own ElevenLabs voice; only the finish changes. The user wants "super crisp, ultra-professional mic, almost ASMR" (2026-12-23).
- Presets: `clean`, `crisp` (default until the user votes), `asmr`, `asmr_ai`, `broadcast`, `cine`. Choose with `QV_VOICE_PRESET`. Timing never changes, so cues stay valid.
- Old audio can be upgraded for free: `python3 voice/tts.py --reprocess <out> 1.07`.
- Set `"mix": {"lufs": -14}` in every new `sound.json`. Our finals measured about -20 LUFS, quieter than the rest of YouTube.
