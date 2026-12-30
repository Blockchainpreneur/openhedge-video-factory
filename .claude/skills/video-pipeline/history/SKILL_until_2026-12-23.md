---
name: video-pipeline
description: The APPROVED end-to-end format for every quant-video recreation (OpenHedge channel, Luis's voice), from source video to final mp4. Approved by the user on 2026-11-26 with ORB v2 ("este es el formato que funciona"). Use it for EVERY new video or new version. It covers the script (via the video-script skill), TTS, music and SFX, Remotion acts, the render on the box, review and cleanup. Do not deviate without the user asking.
---

# Video pipeline: the format that works (reference: ORB v2)

**THE LOOK IS MONO (approved 2026-12-23): read `mono-style.md` (same folder) first.** Its FINAL RULES replace every rule in this file about background, colour, line art, density of live elements, music library, SFX kits and voice preset. This file still rules the script, data honesty, CTA order, render on the box, review, delivery and packaging.

**Logo on every video:** small OpenHedge icon and name, bottom right, always in negative against the background (see `mono-style.md`).

**The gold reference is ORB v2:**
- output: `queue/items/hrsyFccgOOE/v2/final_v2.mp4`, 10:56, 1080p30;
- script: `queue/items/hrsyFccgOOE/v2/` (`NN_*.txt`, `script_v2.md`, `sound.json`);
- figures: `remotion/src/videos/orb2/`;
- render: `queue/items/hrsyFccgOOE/v2/render/box_render.sh`.

When in doubt, copy what ORB v2 did.

The user's verdict: "perfecto aplausos, lo estás haciendo finalmente bien, este es el formato que funciona".

## Non-negotiables
- **Script:** always written through the `video-script` skill (`.claude/skills/video-script/SKILL.md`). It sets:
  - the impossible-question hook in the first 5 s;
  - the curiosity ladder up to a grand finale;
  - humor about every 40–60 s;
  - the scored rewrite loop.
- **Visuals:** continuous full-screen motion graphics (see `feedback_video_motion_graphics` in memory):
  - one background;
  - a significant change every ~1–1.5 s (every ~0.7–1 s in the cold open), see 2× DENSITY + HYPER-ANIMATION below;
  - no text slides;
  - scientists, funds and papers shown with photos and logos;
  - **aesthetic:** elegant mathematical geometry, i.e. thin luminous line art (1.5–3 px), rings with radial ticks, waves, lattices and orbits, mint/coral accents, white pills, lots of negative space, one brand background (`brand/motion.md`).
- **NO INVENTED DATA in visuals (user 2026-11-28):** every bar, line, point and counter must come from `numbers.md`/`SRC`. Never draw unlabeled "illustrative" bars or series. If a value is unknown, draw it neutral (a dashed outline or an empty slot) or leave it out.
- **2× DENSITY + HYPER-ANIMATION (user 2026-11-29 and 11-30, applies to every act of every NEW video; never redo finished ones):**
  - **Density.** At least 2 live figures at all times, usually 3–4 per beat, double the earlier baseline: a hero chart, plus a supporting counter or dial, plus a comparison pill, plus the persistent motif. Never one lonely object on black.
  - **Hyper-animated.** NOTHING is static.
    - Every element enters, lives and leaves with motion: staggered springs and overshoot, never a plain fade or a cut.
    - Between beats, animated hand-offs: a value flies from a chart into a counter, a line draws from one figure into the next, shapes morph or merge, the camera pushes or parallaxes.
    - Idle motion runs under everything: breathing rings, drifting ticks and dots, flowing particles, shimmering lattices. Use `useCurrentFrame` loops with different phases so the frame never looks frozen.
    - Counters count (and hold the exact value ≥ 1 s). Bars grow. Curves draw.
    - Pace: a significant new visual event every ~1–1.5 s (every ~0.7–1 s in the cold open), always landing on a spoken cue.
  - **Legibility beats density.**
    - Key values ≥ 44 px, axis labels and pills ≥ 28 px, high contrast.
    - The ONE number that matters in each beat gets a white pill or a big mint value.
    - Secondary elements dim to 30–50 % opacity.
    - Nothing overlaps a number.
    - Always check this on box stills.
  - **MOTION & SOUND GATE (part of step 7).** Before delivering, on the contact sheets (every 2 s): at least 3 live elements per beat, a visible change in each consecutive pair of frames, no beat with a single lonely object, and every key number legible. Fail any → fix and re-render only those acts.
- **FIRST MINUTE (user 2026-12-02):** the opening 60 s must promise something specific, give enough context, hit a new dopamine reward every 5–8 s, and NEVER anticipate that something didn't work (failures are revealed at their rung). The copy there is written 100× better (≤ 9-word sentences, a number within 3 s, zero filler), and the sound and motion are at their most hectic peak. Full checklist: `video-script` SKILL §1b. In the step 7 review, run it on acts 01–02.
- **Context intro (user 2026-11-29):** before scripting, research the real papers, news, people and funds around the topic. The first ~45–60 s is a hook-dense compilation of 3–6 real, dated, sourced artifacts that sets up the impossible question with context. Process: `video-script` SKILL §0; save it to `context.md`.
- **Recurring motifs:** a villain, a hero and a "?" that reappears at the end of every act and becomes "!" in the finale.
- **Closing order:**
  1. product CTA: Lab (program it yourself) vs .xyz (plug and play);
  2. optional casual Hyperliquid +1,600% line, followed by "past results aren't a promise";
  3. "the link is in the description";
  4. founder disclosure and "not financial advice";
  5. part-2 tease (10×);
  6. like and follow, LAST.
- **Never:**
  - show or say the referral code (it goes only in the YouTube description);
  - promise returns;
  - imply that funds endorse OpenHedge;
  - say "done for you".
- **Sound:** follow **SOUND 10×** in step 4: house-identity music plus dense, layered, curated SFX (about 60–90 per video).
- **MUSIC NEVER FROM ELEVENLABS (user 2026-12-15):** the ElevenLabs quota is reserved for Luis's voice (`eleven_v4_turbo`, 0.5 credits/char). Music now comes from **ACE-Step 1.5 (MIT licence) running locally on the box** through `voice/music_ace.py`. Since 2026-12-15 `sound.py gen` never calls the ElevenLabs music API, and custom SFX prompts exit with an error unless you pass `--allow-eleven-sfx`. Reuse `voice/sfxlib/` instead. Check the remaining quota before TTS (`/v1/user/subscription`).
- **Heavy work goes to the box** (`$QV_BOX`, `/root/qv` ONLY, at nice 19). See "Heavy vs light work" below.
  - Touch nothing else on the server.
  - Never close the user's browser.
  - Leave no hung processes: a stale `remotion bundle` once ran for 19 h. Keep Remotion's Chrome at nice 19.
- **Never redo finished or uploaded videos** unless the user asks. New rules apply only to future videos.
- **Shared files:** `remotion/src/videos/thumbs/Thumbs.tsx` (and anything outside your slug folder) gets small exact edits only: add your component and one route line. Never rewrite or restore the whole file.
- **Questions to the user:** always multiple choice (AskUserQuestion, recommended option first).
- **When a video is finished:** `open` the final mp4 on the Mac (user 2026-11-27).
- **Voice speed +7%** (user 2026-11-26; was +13%): `voice/tts.py` SPEED=1.07. To change the speed without new API calls, run `tts.py --reprocess <out> <old_speed>`.
- **Browser work must be invisible to the user** (user 2026-11-26): never open new windows, never bring a tab or window to the front, never resize, and never make the user watch. Work in a background tab of their existing Chrome session via AppleScript JS, and close any tab you opened when done.
- **Never ask for confirmation of safe steps.** Prompts pause the pipeline unnoticed.
- **Secrets:** never print the ElevenLabs key (`~/.config/secrets/elevenlabs.env`).

## Steps (`<id>` = YouTube id, `vN` = version, `<slug>` = Remotion folder, e.g. `orb2`)

### 1. Source
- Download the video and audio on the Mac with yt-dlp; the box's yt-dlp hits a bot check.
- Transcribe on the box with faster-whisper (`/root/qv/yt` venv; convert to wav, pass a numpy array), never on the Mac GPU. If the box is saturated, run one ID at a time at nice 10–19.
- Build frame sheets (one frame every 4 s) into `queue/items/<id>/src/`.
- Collect EVERY exact number into `remotion/src/videos/<slug>/data.ts` as `SRC`. Never invent series: see NO INVENTED DATA.

### 2. Script
Run the `video-script` skill. Write these into `queue/items/<id>/vN/`:
- `NN_<act>.txt`: 8–12 acts with `{cue}` markers AT THE START of each phrase;
- `script_vN.md`, with scores ≥ 9;
- `sound.json`.

Then TTS act 01 alone: `python3 voice/tts.py vN/01_cold.txt vN/audio/01_cold`.
- It must be ≤ 30 s, with the offer fully spoken.
- Then TTS the rest.

### 3. Cues
- `remotion/src/videos/<slug>/build_cues.py`: copy it from `orb2/` and change the paths.
- It writes `cues.json` and copies the wavs to `public/<slug>/`.
- Re-run it after any TTS change.

### 4. Sound
**SOUND 10× (user 2026-11-29 and 11-30):** the old music felt generic and bad, and the SFX felt weak. The target is HECTIC and almost SENSORY: every motion on screen has a sound that matches it in shape, weight and direction, and the music is a real composed score, not a loop. Only future videos are affected; never redo finished ones.
- **Every visual event is sonified.** Entrance, hand-off, counter, pill, slam, transition, reveal, link-draw. The sound follows the animation curve: a riser leads in, the hit lands exactly on the frame, a tail follows the decay. Nothing important moves in silence.
- **Sensory feel.** Layer sub, body and air on the big hits. Use a short silence (about 80–150 ms) right before a major hit. Keep low-level data textures under graphics (ticks, glitch, grain) so the picture always has a pulse. Let the sound's character mirror the motion (fast and light for small pills, heavy and deep for slams and crashes, a rising sweep for growth, a falling one for drops).
- **Music as a score.** One composed arc per video, with changes on act boundaries: tension builds into every rung, drops at the twist, swells in the finale, resolves in the close. It is dark, minimal electronic with the house identity, and it never competes with the voice.
- **Music = the curated Mixkit library `voice/music_mixkit/` by DEFAULT (2026-12-16 v2, MUSIC NEVER FROM ELEVENLABS).** The user judged the ACE beds generic and asked for modern dark techno/electronic with real moods. `python3 voice/sound.py gen <verdir> <cues.json>` (or `python3 voice/music_mixkit.py gen <verdir> <cues.json> [--seg N] [--tag X]`) now assembles each `sound/music_NN.mp3` from 24 Mixkit tracks in seconds on the box (no model, no lock). Check the choice first with `python3 voice/music_mixkit.py plan <verdir> <cues.json>`, which prints the track and window for every act.
  - `index_v2.json` ranks every track per house mood and gives a `voice_score` (low 1–4 kHz energy, steady level), plus BPM, key, loop points, drops and the energy curve. The scores come from box measurements (`voice/mixkit_analyze.py`) plus Mixkit's own tags. Nobody has listened to the tracks, so if a pick sounds wrong, override it in `index_v2.json`. `norm/` holds copies normalised to −17.5 dBFS-RMS, like `music_lib`, and the box copy is `/root/qv/music_mixkit/`.
  - Consecutive acts with the same mood play one track. No track repeats within a video until that mood's pool runs out. The window comes from the track's steady body; the swell/finale starts at the track's biggest drop, and the last act ends on the track's natural outro, using at most its first 6 s, because long Mixkit outros fade to near-silence under the CTA (fixed 2026-12-17; to rebuild an old segment, delete `sound/music_NN.mp3` on the Mac and in `/root/qv/music_work/<tag>/out/` and rerun `gen --seg N`). Longer runs loop between beat-aligned loop points. Tracks join with 3 s equal-power crossfades on act boundaries, mood gain offsets keep the arc, and ducking stays in `mixsh`. `sound/picks.json` logs the track id, title, artist and URL for every act.
  - **Licence caveat:** under the Mixkit Stock Music Free License, commercial use and YouTube are fine and no attribution is needed. NEVER register a video or track in Content ID or any rights-management service, and never redistribute the music on its own. If a video gets claimed, dispute it with the `picks.json` entry and forward to team@mixkit.co. Pixabay blocks automation, so do not scrape it.
  - Fallbacks: `--from-lib` uses the ACE bed library (below). `--ace` generates bespoke music. If `index_v2.json` or `norm/` is missing, the build falls back to `--from-lib` on its own.
- **Old default (`--from-lib`): the shared bed library `voice/music_lib/`.** Generating every segment with ACE cost ~1 h per segment under load and held `render.lock`, which serialised four videos into a day. Now:
  - `voice/music_lib/` (box copy `/root/qv/music_lib/`, mp3 + `index.json` only) holds one seamlessly loopable bed per house mood (`tense curious build suspense dark hopeful swell warm`), 90–120 s each, ACE-Step 1.5 output, loudness-matched like the v1 beds (−17.5 dBFS-RMS), tail silence trimmed, last 4 s crossfaded into the head. `index.json` logs mood, BPM, key, duration, source job, chunk and seed of every bed.
  - `python3 voice/music_ace.py fromlib <verdir> <cues.json> [--seg N] [--tag X]` (also what `sound.py gen --from-lib` runs) assembles every missing `sound/music_NN.mp3` in seconds on the box, with no model and no lock: one bed per act on the act timeline (same segment spans as `plan`), looped from a random offset, slow gain automation, light per-act EQ/low-pass, 3 s equal-power crossfades on act boundaries, then finished exactly like the ACE beds. The variation is seeded by the tag, so a rerun is identical and two videos never sound the same. It writes the same `sound/music_NN.mp3` + `sound/picks.json`, so `mixsh` and `box_render.sh` are unchanged. Segments already finished on the box (`out/music_NN.mp3`) are pulled, not rebuilt.
  - ACE-Step runs only to ADD moods or variants to the library: `python3 voice/music_ace.py libgen <mood>[,<mood>] [--secs 96] [--variant NAME]` (box, 1 take, one job under `render.lock`, then `libpull` brings the mp3s into the repo). Per-video ACE generation (`--ace`, the rules below) is only for when the user asks for bespoke music.
- **ACE-Step 1.5 on the box (library beds, or `--ace`):** a signature sonic identity for the channel, never stock or corporate.
  - `voice/music_ace.py` builds one chunk per act inside each `music[]` segment, so the arc changes on act boundaries.
    - Acts longer than `--max-chunk` (default 60 s) are split into equal parts. Each part uses the same prompt with a different seed (loop-extend).
    - Acts shorter than 8 s merge into a neighbouring act.
  - Every chunk is generated 5.5 s longer than needed and then cut, because ACE leaves 1.8–5 s of near-silent tail (measured 2026-12-16). A take whose audio dies before the cut is logged as `short` and penalised. The chunks are joined with equal-power (`qsin`) crossfades in apt ffmpeg: 3 s on act boundaries and 4 s inside an act.
  - Prompt (caption): the `HOUSE` styles, the mood styles, and the act's own `styles`, plus the BPM, the key (D minor) and "instrumental, no vocals". Keep it concrete (instrumentation, texture, arrangement) and never name artists.
    - There is no negative prompt: turbo runs at guidance 1.0, and naming the negatives would bring them in. The `neg` fields are ignored.
    - The BPM is set once per segment: `bpm`, or else the first mood's BPM.
  - Generate 2 takes per chunk with different seeds (`"takes"`, or `--takes 1` when time is short). `sndscore.music_metrics` scores each take on the part that is kept, and the best one wins. `sound/picks.json` logs each chunk's seeds, md5s, scores, tail length and caption.
- **SFX:** "hectic", meaning a high density of well-curated sensations, each accurate to exactly what moves on screen.
  - Use the curated library `voice/sfxlib/` (consistent house palette). Generate new ones only when nothing fits.
  - Layer the hits: impact + sub + tail. Put a riser 1–2 s before every reveal.
  - Counters get tick-rolls that last as long as the count. Every transition gets a whoosh. Every slam or stamp gets a hit. Data streams get glitch/data textures.
  - Density: about 60–90 SFX per 12 min, so roughly every visual event.
  - Mix the SFX on their own bus (light comp/verb). They must never mask the voice.

**Commands (`voice/sound.py` v3 + `voice/music_ace.py`; old v1 `sound.json` files still work unchanged):**
- `python3 voice/sound.py plan <verdir> <cues.json>` prints the ACE chunk plan (acts, moods, keep/gen seconds, captions) and a box-time estimate. It calls neither the box nor any API. Check it first.
- `python3 voice/sound.py gen <verdir> <cues.json> [--seg 0,2] [--tag X] [--no-pull] [--ace [--takes N] [--max-chunk 60]]`:
  1. copies each referenced palette sound to `sound/lib_<name>.mp3`, plus `sound/ir_short.wav`. A custom `name`/`prompt` SFX that has no `sfx_<name>.mp3` yet stops the run unless you pass `--allow-eleven-sfx`;
  2. calls `music_ace.gen`: by default that is the Mixkit assembly (`--mixkit`); with `--from-lib` it is `fromlib`. Both take minutes at most and are safe to run in the foreground. If the library lacks a mood it waits for a running library job or exits with the `libgen` command to run.
  3. only with `--ace`: per-video ACE generation, as below. It refuses to start below 20 GB free on the box.
     - Work happens in `/root/qv/music_work/<item>_<vN>/`, detached with `setsid nohup`, so an ssh drop does not kill it. Watch `run.log`.
     - It runs one worker per segment, each under `flock /root/qv/render.lock nice -n 19`, and waits for at least 17 GB of available RAM before it takes the lock. It checks again once it holds the lock and releases the lock if RAM has dropped, so it never stalls renders. It never overlaps a Remotion render or another music job: ACE peaks at about 14.7 GB RAM.
     - **RAM caveat:** `render.lock` does not cover the per-video `*_heavy.lock` bundles, stills or the strategy lab. On 2026-12-16 a worker that started at 16 GB was OOM-killed when bundles grew alongside it. The worker runs at `oom_score_adj=1000`, so the kernel kills ACE first, never the lab. If a segment shows `FAILED` with "terminated by signal 9" in `time_NN.txt`, rerun the same command; it resumes. Avoid heavy bundles or stills while music runs.
     - The Mac polls every 30 s and pulls back only `sound/music_NN.mp3` (loudness-matched to the v1 beds at −17.5 dB, peaks ≤ −1 dBFS, at least segment length + 0.5 s, 1.5 s fade-out). It merges `sound/picks.json`.
     - Chunk wavs and takes stay on the box.
     - **Run `gen` in the background** (Bash `run_in_background`): a full video takes hours. Rerunning the same command is safe and idempotent. It re-attaches to a job that is still running (`flock run.lock`), pulls outputs that are already finished, or resumes, reusing finished chunk wavs. An OOM-killed segment retries twice by itself.
     - `python3 voice/music_ace.py pull <verdir> <cues.json>` only fetches finished outputs.
  An existing `music_NN.mp3` is never regenerated; delete it to redo a segment, or pass `--seg N`.
- **Timing (CPU, turbo, 8 steps, no LM):** on an idle box it costs about 4.4 s of compute per second of generated audio, plus about 16 s per call and 20–75 s of model load per segment. That is about 5 min per 60 s of music per take. Under real load on 2026-12-16 it was 5–11 s per second: a 90 s segment with 2 takes took 20–29 min. A full 11–12-min video with 2 takes therefore needs about 2.5–5 h of box time plus waits for `render.lock`, so start the music right after cues, in parallel with building the acts. Use `--takes 1` to halve it. `plan` prints the idle-box estimate. Later on 2026-12-16 the box showed ~50–70 % CPU steal and ACE ran at ~17–22 s per generated second (a 42 s chunk took 12–16 min): that is why per-video ACE is no longer the default.
- `--quant int8_weight_only` works but does NOT lower the ~14.5 GB peak (measured 2026-12-16), so don't bother.
- Only the box runs ACE: venv, repo and 6 GB of checkpoints are in `/root/qv/music_test`, offline (`HF_HUB_OFFLINE=1`). Do not install other music models; the disk floor is 19 GB free.
- `mixsh` is unchanged for `box_render.sh`. The voice comes first:
  - music: 30 Hz HPF, −3 dB dip at 2.8 kHz, sidechain-ducked;
  - SFX bus: comp 3:1, short room IR at `verbDb`, light duck under the voice;
  - limiter at the end.
- `python3 voice/sound.py libgen [names…] --allow-eleven-sfx` (it uses ElevenLabs credits, so only run it when the user asks) rebuilds the palette from `voice/sfxlib/spec.json`. Each sound gets 2 takes, the box keeps the best per kind, then trims it, normalises it to the house level and measures its duration. Add new palette sounds there instead of one-off prompts.
- The palette index is `voice/sfxlib/index.json`: name → kind, measured dur, desc and best use. **Read it before writing `sfx`.**

**`sound.json` v2 schema:**
- `music[]`, one per segment (a segment spans `[start(from) − 0.5, end(to) + 1.5]`):
  - `{"from","to","mood"}`, or `{"from","to","sections":{act: mood | {"mood","styles":[…],"neg":[…]}}}`, plus the optional `"bpm"`, `"key"`, `"styles":[…]` (extra global) and `"neg":[…]`.
  - It becomes an ACE chunk plan with the house identity (`HOUSE` in `sound.py`: dark minimal electronic, analog synth bass ostinato, felt piano motif, dry drum machine, granular ticks, tape warmth, D minor), with one chunk per act whose exact length comes from the timeline. Acts longer than `--max-chunk` are split; acts under 8 s are merged.
  - Moods: `tense` 100, `curious` 96, `build` 104, `suspense` 110, `dark` 70, `hopeful` 98, `swell` 100, `warm` 92 BPM.
  - `{"from","to","prompt"}` is the legacy free prompt. It becomes the ACE caption for every chunk.
- Top level:
  - `"musicModel"` is ignored (ElevenLabs music has been retired);
  - `"takes": 2` sets the ACE takes per chunk;
  - `"house": {"styles","neg","key"}` overrides the identity.
- `sfx[]`, every entry `{"act","cue", …}`:
  - `"lib":"impact_heavy"` plays one palette sound;
  - `"kit":"slam"` plays a curated stack: `slam`, `reveal`, `big_reveal`, `crash`, `cash`, `verdict`, `pill_up`, `pill_down`, `transition`, `zap_link`;
  - `"layers":[{"lib"|"name","off","gain","align"}]` stacks several sounds on one cue (layer gain is added to the entry gain);
  - `"roll":"tick_digital","dur":1.8,"rate":16,"end":"ding_soft"` plays an ease-out tick roll that lasts as long as the on-screen count, with an optional landing hit;
  - `"name","prompt","dur"` is a legacy custom sound.
  - Common fields: `"gain"` in dB. The default is by kind (hit −14, riser/whoosh/tonal −16, tick −20, texture −20); kits and layers default to −14. Also `"off"` (s after the cue) and `"align":"end"` (the sound ENDS at the cue, for risers).
- `"mix": {"musicDb": -20, "sfxDb": 0, "verbDb": -14, "duck": true}`.

**Dense example (cold open):**
```json
{"takes":2,
 "music":[{"from":"01_cold","to":"02_setup","bpm":100,
   "sections":{"01_cold":{"mood":"tense","styles":["starts almost silent with ticking, full pulse by 10 seconds"]},
               "02_setup":{"mood":"curious","styles":["drums thin out, playful felt piano takes the lead"]}}},
  {"from":"03_rung1","to":"05_rung3","sections":{"03_rung1":"build","04_rung2":"build","05_rung3":"suspense"}},
  {"from":"09_finale","to":"10_close","sections":{"09_finale":"swell","10_close":"warm"}}],
 "sfx":[
  {"act":"01_cold","cue":"q1","kit":"slam","gain":-13},
  {"act":"01_cold","cue":"q2","layers":[{"lib":"whoosh_fast"},{"lib":"camera_shutter","off":0.18,"gain":-2}],"gain":-15},
  {"act":"01_cold","cue":"q3","kit":"pill_up"},
  {"act":"01_cold","cue":"q4","kit":"pill_down"},
  {"act":"01_cold","cue":"q5","lib":"heartbeat","gain":-20},
  {"act":"01_cold","cue":"q6","kit":"crash"},
  {"act":"01_cold","cue":"q7","roll":"tick_digital","dur":1.8,"rate":16,"end":"drop_bass","gain":-21},
  {"act":"01_cold","cue":"q9","lib":"riser_2s","align":"end","gain":-17},
  {"act":"01_cold","cue":"q9","kit":"verdict","gain":-13},
  {"act":"01_cold","cue":"o1","kit":"transition"},
  {"act":"01_cold","cue":"o3","kit":"cash"},
  {"act":"01_cold","cue":"o4","layers":[{"lib":"switch_click"},{"lib":"blip_confirm","off":0.12,"gain":-3}]},
  {"act":"02_setup","cue":"a","kit":"big_reveal","gain":-15},
  {"act":"02_setup","cue":"call","kit":"zap_link"}],
 "mix":{"musicDb":-20}}
```
Reference demo, 40 s, 17 events on the opt cold open: `queue/demo/sound_v2_demo.m4a`.

Music prompts follow the arc:

| Segment | Mood | Tempo |
|---|---|---|
| cold open | tense, pulsing | 100 bpm |
| setup | curious, plucky | 96 bpm |
| rungs | investigative, building | — |
| tight rung | suspense | 110 bpm |
| crash | dark, sparse | 70 bpm |
| survivor | hopeful groove | — |
| finale | cinematic swell | — |
| close | warm, confident | — |

The arc maps onto the v2 `mood` keys: cold open = `tense`, setup = `curious`, rungs = `build`, tight rung = `suspense`, crash = `dark`, survivor = `hopeful`, finale = `swell`, close = `warm`. The house preset already forces instrumental ("instrumental, no vocals" in every ACE caption).
- `"mix": {"musicDb": -20}`.
- **Target levels:** voice mean ≈ −21 dB, final mix mean ≈ −20.7 dB, max 0 dB (the limiter catches peaks).

### 5. Figures (Remotion 4.0.545, `remotion/src/videos/<slug>/`)
**Files:**
- `FullVideo.tsx`: shells `<Slug>Full` / `<Slug>Act`, registered in `Root.tsx`.
- `acts/PNN.tsx`: one per act. Hit words with `wt(word, after)` and cues with `cue(name)`.
- `figs/NN.tsx`.
- `BRIEF.md`: what changed, the motifs, which cues need strong visual hits (the SFX cues), and the CTA content.

**Reuse:**
- Reuse verified figures from earlier versions (`../../orb/figs`, `../../gpt2/media` for PersonHero / PersonBadge / LogoAt).
- Media slugs live in `remotion/public/gpt2/media.json`.
- The OpenHedge logo = the globe from openhedge.xyz (`public/gpt3/logos/openhedge.svg`).

**Delegate act building to opus agents** (code), batched about 2–3 acts per agent. Each agent:
- reads the `BRIEF.md` chain;
- runs `npx tsc --noEmit`, which must report 0 errors;
- checks stills on the box with `remotion/box_still.sh <who> <Comp> <act> <frames…>`.

**Timeline:** the first act starts at 0.3 s; each next act starts at the previous start + its dur + 0.5 s. `sound.py` uses the same plan.

### 6. Render on the box
1. Copy `queue/items/hrsyFccgOOE/v2/render/box_render.sh` to `queue/items/<id>/vN/render/`.
2. Replace `orb_v2`, `orb2`, `Orb2Full`, the item id and `final_v2` with the new names.
3. **`chmod +x`**: forgetting it caused "permission denied" on ORB v2.
4. Run it in the background with the log going to `render/render.log`. It:
   1. rsyncs `src` and `public` (excluding `gpt3/raw`);
   2. writes `mix.sh` with `sound.py mixsh`;
   3. bundles;
   4. renders muted chunks per act (`nice -n 19`, `CONC=3`);
   5. concatenates them;
   6. builds the narration `voice.m4a`;
   7. runs `bash mix.sh` (music trimmed and faded, ducked by sidechaincompress, plus the SFX, through `alimiter`) with apt ffmpeg;
   8. muxes the final file and scps it back to the Mac.
5. A full ~11-min video takes ≈ 55–60 min.
6. Rerun only some acts with `box_render.sh 06_tight 09_finale`.

**Box gotchas:**
- **Render detached.** An SSH drop on 2026-11-26 killed two renders silently, and the box sat idle for hours. `box_render.sh` therefore writes the box part to `render/remote.sh`, starts it with `setsid nohup` (writing `remote.log` and `remote.done`) and polls until it finishes. Never run the long render inside a live ssh session.
- Remotion's bundled ffmpeg lacks the tile, afade and sidechaincompress filters. Use apt ffmpeg for mixing and frame extraction, and PIL on the Mac for contact sheets.
- If glyphs come out as tofu, the fonts (noto/dejavu) are missing.

### 7. Review (mandatory before telling the user it's done)
1. On the box:
   - run `ffprobe` (duration, 1920×1080, audio stream present);
   - run `volumedetect` on the final file and on `voice.m4a`;
   - extract frames: the first 32 s at 1.25 fps, plus 1 every 6 s.
2. rsync the frames to the scratchpad and build PIL sheets (8 columns, timestamps).
3. Look at EVERY sheet. Check for:
   - blank frames;
   - wrong numbers, compared against `SRC`;
   - overlaps;
   - the referral code shown anywhere;
   - CTA order.
4. Run the **MOTION & SOUND GATE** (see Non-negotiables):
   - motion: ≥ 3 live elements per beat, visible change between every pair of 2 s frames, legible key numbers;
   - sound: spot-check the mix (`volumedetect` on the final, voice ≈ −21 dB mean, final ≈ −20.7 dB, peak ≤ 0 dB) and count the SFX in `sound.json`: ≥ 60 for a 12 min video, each tied to a visual event.
   - first minute (acts 01–02, `video-script` §1b): promise ≤ 8 s, first number ≤ 3 s, context by ~0:45, no spoiler of failure anywhere in it, a visible and audible event at least every ~1 s.
5. Fix and re-render only the affected acts.

### 8. Deliver and clean
1. Delete ONLY your own box dirs: `/root/qv/<ver_dir>`, `/root/qv/st/<slug>*`, `/root/qv/remotion/out/bundle_<slug>`. Another production may be running in parallel, so never wipe the shared `st/`, `remotion/out` or `remotion/public` unless `ls /root/qv` shows no other `*_v*` version dir.
2. `open` the final mp4 on the Mac when it's done (user confirmed 2026-11-27: keep opening them).
3. Report in Spanish, briefly:
   - path and duration;
   - hook, ladder and finale in one line each;
   - CTA order;
   - sound;
   - known caveats.
4. Offer the YouTube upload (titles, thumbnails, description with "CODE TO APPLY: ABLE"). The tooling is in `upload/`, run in the user's open Chrome session, never a new browser.

## Packaging and upload (learned 2026-11-26 … 11-28)
**Packaging for MAXIMUM views (user 2026-11-27; supersedes the earlier thumbnail notes).** Clickbait-first, but every claim must be literally true.
- **NO NEGATIVE PACKAGING (user 2026-11-27):** title, thumbnail headline, pill and hook paragraph must never frame a loss/failure (no "lost", "−x%", "death", "fails", coral down-lines). Frame the positive promise/curiosity instead (e.g. exits: "The BEST Time to SELL a Stock…" + "BEST TIME TO SELL?" + pill "sell into strength +0.38%", mint rising line). Negatives stay inside the video.
- **SHORT TITLES (user 2026-11-27):** 3–6 words, big name + verb + CAPS, e.g. "I Made CLAUDE Predict BITCOIN". The user suggested "…with 75% accuracy": refused because 75% was the share of random strategies beaten, not accuracy. Every word must stay literally true.
- **IMPACT PSYCHOLOGY (user 2026-11-28):** the title and thumbnail must FORCE the click on their own. Pick the biggest TRUE framing:
  - giant raw counts ("48 MILLION SIGNALS", not "362 signals");
  - time compression ("+3.7% IN 2 WEEKS", not "+3.7% per trade");
  - one promising outlier called out ("ONE: …") as a big mint pill over a dense field with a few blazing survivors;
  - a headline number at 400+ px.
  The user asked for "turned $X into $Y" / "3,700% on 1,000 trades". REFUSED: those numbers don't exist in the source. Never compound, annualize or extrapolate a number that wasn't tested. If a $X→$Y exists in numbers.md, use it. If an explicit packaging request from the user can't be done literally, SAY SO before swapping it and offer true options in their exact format (multiple choice). Never silently substitute (user 2026-11-28).

*Thumbnail* (`Thumb` composition, key `<slug>_vN`, `remotion/src/videos/thumbs/Thumbs.tsx`; approved references: `CarryV3` "THEY GET PAID." and `GptV7` "BIGGER = RICHER?"):
- **Same design language as the videos** (`brand/motion.md`): thin luminous line art (1.5–3 px), elegant mathematical geometry (concentric rings with radial ticks, sine/funding waves, mirrored curves summing to Δ = 0, phyllotaxis/sunflower lattices, orbits, dotted grids), mint and coral accents, small white pills, lots of negative space, brand background.
- **REJECTED by the user:** cartoon or villain silhouettes, neon glow blobs, 3D or flat chunky blocks, busy scenes. "Sober, 2D, aesthetic, interesting math geometry."
- Left side: a bold Geist headline of 2–3 short lines, white, with the last line in a mint gradient (never a coral/loss framing; see NO NEGATIVE PACKAGING). Right side: one geometric focal diagram carrying one sourced positive number in a pill (e.g. "funding +23%/yr", "190×", "ONE BEAT 99% OF SIGNALS").
- The headline is a **curiosity gap or question**, never a summary: "THEY GET PAID.", "BIGGER = RICHER?", "$25K INTO $6.6M". It must NOT repeat the title's words, and must read at 320 px wide.
- Render on the box (`remotion still out/bundle_x Thumb x.png --props='{"v":"<key>"}'`), then `sips -s format jpeg -z 720 1280` into `upload/files/thumb_<key>.jpg`. Look at it yourself before showing it.
- Show the user a YouTube-feed mock (`upload/preview.html`: thumbnail plus title plus channel line, with a `?v=` cache-buster) and open it in their browser. Iterate until they approve.

*Title:*
- A big, bold promise or claim, with the 2–3 KEY words in CAPS. Follow SHORT TITLES (3–6 words). Approved examples: "I Made CLAUDE Predict BITCOIN", "I Tested 48 MILLION Trading Signals", "I Bred 37 MILLION Trading Bots", "How Hedge Funds Operate Crypto".
- Big-name hooks (hedge funds, superintelligence, ChatGPT, Wall Street) and concrete numbers ($, %, ×).
- The title and thumbnail open two different gaps, so the click is needed to resolve them.
- Nothing false: hyperbole about scale is OK when the number behind it is real.

*Description* (`upload/meta.json`, ≈1,700–2,100 characters):
1. Lines 1–3 (visible above "more"):
   - "CODE TO APPLY: ABLE";
   - "Plug-and-play, set-and-forget (nothing to code): apply at https://openhedge.xyz with the code ABLE.";
   - "Want to build and code your own algorithmic models? Apply to OpenHedge Lab: https://openhedge.xyz".
2. A hook paragraph that restates the impossible question with the exact numbers and ends on the open question (do not give the answer away).
3. **Chapters** computed from the final `cues.json` (first act at 0:00; each act starts at the previous start + dur + 0.5 s). The chapter names are curiosity questions ("Q2: Does bigger mean smarter?"), and the last one is "Plug and play, and part 2".
4. Method/data paragraph with every exact parameter, plus the paper or source citation.
5. "I'm the founder of OpenHedge. Not financial advice. Backtests are not live trading, and past results say nothing about the future. Taxes are not included in the numbers."
6. 5 hashtags, with the broad topic first (#crypto #hedgefund … / #AI #trading …).

*Tags:*
- 20 tags, ≤ 500 characters in total.
- Lead with the title's search terms ("hedge funds", "how hedge funds make money", "superintelligence", "AI trading bot", "can AI predict the stock market").
- Then the mechanism terms (funding rate, basis trade, transformer…), then broad terms (quant trading, backtest, algorithmic trading).

*Publishing:*
- **Publish ONE video every 6 h (user 2026-12-18): never publish a batch at once; schedule each ≥ 6 h after the previous publish (count videos already public). Claude picks the order and the slots without asking.**
- In a hidden tab the upload dialog drops the title and description (seen with carry_v3 on 2026-11-27: the title stayed as the filename). ALWAYS run `fix.js` afterwards on `/video/<id>/edit`, then `#save`, reload and verify; tags only render after `#toggle-button` ("show more").
- Scheduling in a hidden tab: calendar day cells never render, so `full2.js` fails at the day click. Instead, find the `input` whose value matches `/nov 2026/`, set its `.value` to e.g. "27 nov 2026", dispatch `submit` on its `closest("form")` (Enter events do nothing), then click the time input and click `tp-yt-paper-item` #IDX (slot = h*4 + min/15, 9:45 a.m. = 39), then `#done-button` (label "Programar").
- REPLACING an existing custom thumbnail: `fix.js` silently does nothing, and the `#save` button stays disabled. What works:
  1. Click the "Miniatura cargada" `#options-button`, then the menu item "Cambiar".
  2. Set `#file-loader.files` to a NEW filename (the old one is cached), and dispatch `input` + `change`.
  3. Check that `#save` is enabled, save, reload, then fetch the `i9.ytimg` mqdefault URL and look at it.
- **Uploaded but not selected:** if "Miniatura cargada" exists but the mqdefault URL has no `v=`, click its `#preview-button` to select it, then save. If the slot stays empty, see the limit below.
- **THUMBNAIL DAILY LIMIT (incident 2026-11-28):** YouTube caps custom-thumbnail uploads per channel per ~24 h.
  - What happened: after about 10 uploads in one day (repeated TA swaps plus double uploads by pub2+fix.js), every new thumbnail failed silently. Studio calls `check_feature_rate_limit` and then shows "Se produjo un error". Turtle and Whales had to be rescheduled.
  - Rules:
    1. Final thumbnail and title are approved in `preview.html` BEFORE any upload. Never swap after upload unless the user insists, and then warn first that it costs quota.
    2. ONE thumbnail upload per video (user 2026-12-16: do ALL checks BEFORE uploading: meta entry, thumb file looked at, title/desc without < >, tab responsive, Range server up, draft-publish flow ready; never upload a thumbnail to "test"). After upload only re-verify with `thumbcheck.sh <id> <key> check` (not counted). ALSO: after `#done-button` always confirm in the content list that visibility is Público, not Borrador; if Borrador click Editar borrador, next x3, PUBLIC, done. pub2 sets it; `fix.js` skips it unless `window.__thumb=true`.
    3. After every upload run `upload/thumbcheck.sh <id> <key>` on the edit page. It verifies the mqdefault URL has `v=` (custom thumbnail live) and logs it to `thumb_log.jsonl`. Keep ≤ 6 uploads per rolling 24 h. If the result is `custom=no`, STOP, tell the user, and don't retry blindly.
    4. Schedule videos so that each thumbnail is verified hours before its slot.
- Studio scripts fetch `meta.json` with `cache:"no-store"` (a cached copy once uploaded a stale title/thumbnail and burned a thumbnail upload). Keep it that way; make sure the approved entry is in `upload/meta.json` BEFORE launching pub2.
- Upload in a hidden background tab: `pub2.js` (with `vis = exists`) for public, `edit2.js` to schedule. Then verify the title, description, thumbnail, tags and visibility in the Content list.

**Studio automation:**
- `upload/pub.js` publishes now (PUBLIC); `full.js` and `edit.js` schedule. Use `__DAY__` for the day and `__IDX__` for the time, a 15-minute slot index (12:30 p.m. = 50).
- When the screen is locked or Chrome is hidden (`document.hidden`), layout is 0×0:
  - `vis()` checks fail, so use `edit2.js` (`vis = exists`);
  - `execCommand` text is silently dropped.
- **Always verify** in the Content list that the title, description, thumbnail, tags and schedule stuck. If they didn't, open `/video/<id>/edit`, run `fix.js` (sets `textContent` plus an input event), click `#save`, reload and check again.


## Heavy vs light work (user 2026-11-28)
The Mac has 8 GB of RAM and thrashes.
- **Box only** ($QV_BOX, /root/qv, nice 19): Remotion renders and stills (thumbnails included), whisper/transcription, ffmpeg encodes and mixes, frame extraction, ML models, backtests, Monte Carlo, mass image processing, and anything that saturates CPU or RAM for minutes.
- **OK on the Mac:** editing files, rsync, `open`, light `sips`, driving the Studio tab, `tsc`/lint/unit tests of a single package, small builds. When several agents run at once, prefer `tsc` on the box anyway.

## Throughput (audit 2026-11-27)
**Bottleneck:** authoring (script, TTS, figures) takes ~5–8 h per video; the box render takes ~1–3 h. Overlap videos:
- Run **2 productions at once** (separate agents, separate slugs and box dirs). Renders still serialize on `flock /root/qv/render.lock`, so they never fight for CPU.
- Prepare **sources for the whole queue in one batch** (a sonnet agent): download, transcribe, frame sheets and a numbers sheet. Each production then starts at the script step.

**Render cost:** the act shell must NOT use full-frame CSS `blur()` or `drop-shadow()` filters. Use `const filter = undefined`, as in `gpt7/FullVideo.tsx`: crossfade with opacity and scale only. With the filters, the CPU render runs ~2× slower. If a glow is wanted, draw it inside the SVG (stacked opacity circles).

**Disk:**
- Mac free space is small (check `df -h /`; keep ≥ 10 GB). Download sources at ≤360p (`-f "bv*[height<=360]+ba/b[height<=360]"`) plus the audio, and delete `src/*.mp4` once the frame sheets exist.
- Box disk is shared with the strategy lab (check `df -h /` before big renders). Delete each version's chunks and frames right after delivery, and never keep two finished bundles.

## Known weak spots to improve next time
- Counters show intermediate values while counting (e.g. 303,003 before 304,026). Hold the exact value on screen ≥ 1 s.
- Missing portraits (Zarattini, Crabel) fall back to monograms. Fetch real photos early.
- Long figure fans (e.g. the slippage ladder) can drag; keep each beat ≤ ~4 s.
