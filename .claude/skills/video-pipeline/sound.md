# Sound: music, effects, voice

## CURRENT RULE (user 2026-12-26, after publishing the six videos). It wins over anything below that disagrees
"Usa música en el 70% del video y no permitas que los espacios sin música duren tanto, para darle emoción. La música va en la explicación de las cosas principales que hacen la diferencia y en los resultados positivos."
- **Music in about 70% of the video** (0.67 to 0.73), measured in `mix.py`; it stops outside that range.
- **Where it goes first:** the explanation of what makes the difference (the winning rule and how it was found) and every positive result. Then the opening, the finale question, the public account and the recap. The dry 30% goes to setup, caveats and the typical mistakes.
- **No long gap:** no stretch without music over 12 s (our number for "no duren tanto"); `mix.py` prints the longest one and stops if it's over.
- **Only the techno he chose**: viaje4, hipnosis, mate, tension, intriga, caceria, frenesi. Change track by act so it doesn't tire. No relaxed beds.
- **Real silence** stays as a tool: 1.4 s without music or effects, only the voice, before the 7 biggest hits.
- **Half the effects:** a deep hit opens each scene, every second cue sounds, clicks are halved. About 1,200 sounds in 10 minutes instead of 3,600.
- **No heartbeat, ever** ("ese fuera"): the `latido` effect that filled every pause is banned, and so is `doble`, a double thud that sounds like one. The `latido` music track is out too. Pauses stay empty: no constant or repeated filler sound.
- Same sounds and same levels as before.
- Copy `full6/mix.py` + `softhigh.py` and change its music limit (it still stops at 0.5) to the range and gap check above. `mix_v1.py` is the old dense version, don't use it.

## Balance (user 2026-12-23, after hearing the tests)
"Baja el volumen de la música un poco y de los sonidos medios y agudos, y sube el de los hectic graves."
- Copy `queue/items/qhn71X0E5tI/mini/mix.py`: it sorts each effect by itself (deep = more than half its energy under 250 Hz).
- **Deep** (sub, trago, seco, sello, trote, martillo, tock): +4.5 dB, no ducking.
- **Mid and high** (the rest): -4.5 dB, 3 dB less while he speaks.
- **Music:** about 11 dB under the voice, ducked while he speaks.
- A deep hit never lands at full level on a short word. Transcribe the final mix: every word must come out.
- Final file -14 LUFS and peak under -1 dB, measured with ffmpeg `ebur128` (`master.lufs` is mono and reads 3 dB low).

## Effects: hectic sounds, half as many (see the current rule)
Minimal is the picture, not the sound. **Every visible movement has its own sound**: 7 to 10 onsets per second, clicks on the 128 BPM grid that speed up while something draws, a deep hit on each arrival and each background cut, 120 ms of silence in the music before the two or three biggest hits.
Allowed: rafaga, teletipo, geiger, cartas, redoble, obturador, seco, martillo, derrumbe, trago, burbujas, persiana, canicas, sello, cerrojo, palmada, trote, cremallera, tick, tick_hi, tock, snap, flick, run_fast, sub, zoom. Out: metralla, and anything pitched (metal, cuerda, acido, glass): it clashes with the music.

**APPROVED REFERENCE (user 2026-12-24, about `qhn71 v3/final_v3b.mp4`: "los sonidos aquí están perfectos, usa esos mismos sumando las nuevas músicas").** Every new video uses this same effects setup without changes: copy `full1/mix.py` + `softhigh.py`, same sounds, same levels, only the scene cues change. What varies between videos is the music: the relaxed tracks he marked "si" (below), in a different order each time, plus his techno for at most half.

**High sounds tire the ear (user 2026-12-24): use them 60% less, above all the long ones.** High = cartas, persiana, geiger, palmada, teletipo, cremallera, tick_hi. `full1/softhigh.py` does it for every mix: keeps 2 of every 5, cuts them at 0.34 s, softens everything over 3 kHz and takes 3 dB off. Mid and deep effects stay as they are: he likes them. New effects: measure pitch and length first; anything bright and longer than half a second goes on that list.

## Music (track lists; the share and the relaxed beds are replaced by the current rule)
- **At most half of each video is minimal techno. At least half is something else** (user 2026-12-23): relaxed, modern, easy to like, hypnotic. Alternate by act; calm beds go under explanations, techno under tests and tension.
- Relaxed tracks: the ones marked "si" in `preview/estilo2/votos7.json` (board `ronda7.html`, licences in `r7/licencias.json`). Marked "si" on 2026-12-23: Night Owl (credit required), Down the River, Soul Damage, Washed Up, Lonerism, Floating Cities (credit required), Pop Track 03, Curiosity. Rejected: My Always Mood, Day Bird, Atoms in Peace, Enthusiast, Farewell, Roof Tops, Kitsune, Pilates and Yoga. In the mix they are `night river soul washed lonerism floating pop curiosity` (box, estilo2/pub/mus). Real tracks with a licence that covers monetised YouTube. Never ElevenLabs, never commercial songs.
- Techno he likes: viaje4, intriga, mate, frenesi, hipnosis, tension, caceria, latido, cursor, Mixkit 161, 160, 134. **Rejected: every other bed we synthesised** (gancho, profundo, resultado, all of rounds 5 and 6). Don't synthesise more: look for real tracks.
- No bells. Beds with a different tempo join through a cut or a silence.

## Voice
`QV_VOICE_PRESET=asmr_puro`, Luis's own voice, no ElevenLabs tags.
