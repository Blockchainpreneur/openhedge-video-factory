---
name: video-pipeline
description: End-to-end production of a quant-video (OpenHedge channel, Luis's voice), from source video to final mp4. Use for EVERY new video or version. Covers our own experiment, script (via video-script), voice, scenes, sound, render on the box, review gates and delivery. The look and music are in mono-style.md, titles and uploads in packaging.md.
---

# Video pipeline

| Need | File |
|---|---|
| Script, first person, CTA | `../video-script/SKILL.md` |
| Product facts | `brand/openhedge.md` |
| Look, music, effects | `mono-style.md` |
| Title, thumbnail, description, upload | `packaging.md` |
| Old rules, ACE-Step and Mixkit manuals | `history/` (not in force) |

If two rules clash, the newest one from the user wins, then this order: script skill, mono-style, this file.

## The five rules the user has repeated most
1. The experiment is mine and it's real: we run it, first person, nobody else is mentioned.
2. Constant stages with dense motion. No text screens, no giant lone objects.
3. The viewer must understand: every number explained, nothing disappears before it's read.
4. Every video names the public Hyperliquid account, plug and play, and the Lab ("code models").
5. No invented data, no promised returns, no failure spoilers in the first minute.

## Steps (`<id>` YouTube id, `vN` version, `<slug>` Remotion folder)
1. **Source.** On the Mac: yt-dlp at 360p or less, plus audio. On the box: transcript and frame sheets, into `queue/items/<id>/src/`.
2. **Experiment.** `vN/exp/`: data, fixed engine with fees and a look-ahead check, the AI's log, final rule locked. The sealed period stays on the box, out of the AI's reach, and is opened once. Write `numbers.md`. State on screen the AI, data and dates really used.
3. **Script** with `video-script`: acts, `scenes.md`, scores.
4. **Voice.** `python3 voice/tts.py vN/01_cold.txt vN/audio/01_cold`, then the rest. Check the ElevenLabs quota first. Transcribe on the box and compare every number.
5. **Cues.** `build_cues.py` puts everything on the 128 BPM grid. Rerun after any TTS change.
6. **Scenes.** Copy the newest engine. Look at stills on the box (`still.sh`), three per scene at least, before rendering.
7. **Sound.** `sound.json` and `mix.py`: music by act (half of it not techno), effects per cue.
8. **Render.** `box_render.sh`: muted chunks per act, detached, under `render.lock`, then mix and mux. Rerun only the acts that change.
9. **Review gates** (below), then `open -g` the mp4, tell the user in plain Spanish what to look at, and wait for approval before packaging.

## Review gates (all must pass)
Contact sheets at one frame per second, every one looked at, plus stills at full size of each scene.
- **Constancy:** scenes of 10 to 25 s; no more than 7 stage changes in any minute.
- **Density:** 3 to 5 live instruments per scene; every pair of consecutive frames differs in something meaningful; no freeze longer than 1.5 s (`freezedetect`).
- **Text:** no frame where words are the main content; under 15% of the area; nothing cut, overlapped or under 28 px.
- **Understanding:** key values stay at least 2 s; someone without sound could say what the scene shows.
- **Truth:** every number against `numbers.md`; no trace of the source; no referral code.
- **CTA:** the seven required items of `video-script` section 7, in order.
- **Technical:** `ffprobe` (1920x1080, 30 fps, audio), -14 LUFS, peak under -1 dB, voice clear over the music.

## Machine rules
- **Box** (`$QV_BOX`, only `/root/qv`, `nice`): renders, stills, ffmpeg, whisper, backtests, simulations. Touch nothing else on the server. Run long jobs detached (`setsid nohup`): an ssh drop kills them.
- **Mac** (8 GB): editing, downloads, `open -g`. No ffmpeg, no `tsc` on the whole project.
- `pkill -f` over ssh also kills its own shell if the pattern is in the command: use `pgrep` with a bracket, like `[r]ec.py`.
- Remotion: no full-frame CSS `blur()` or `drop-shadow()`: twice as slow.
- Browser: background tabs only, never steal focus. Never close the user's browser.
- Before deleting media, list the exact files. Never delete an unpublished final.
- Never redo published videos unless asked. Never print the ElevenLabs key.
- Shared files (`Thumbs.tsx`, `Root.tsx`): small exact edits.
