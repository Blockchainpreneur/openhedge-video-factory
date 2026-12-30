---
name: video-pipeline
description: End-to-end production of a quant-video (OpenHedge channel, Luis's voice), from source video to final mp4. Use for EVERY new video, version or one-minute test. Decides how the source is recreated (experiment or documentary), extracts what matters from its frames, gathers the real papers, news and photos, and covers script, voice, scenes, sound, render on the box, review gates and delivery.
---

# Video pipeline

| Step or question | File |
|---|---|
| How to recreate the source; papers, news, people | `recreation.md` |
| Script, structure, CTA | `../video-script/SKILL.md` |
| Product facts and limits | `brand/openhedge.md` |
| Look: figures, silhouettes, charts | `mono-style.md` |
| Music, effects, voice, levels | `sound.md` |
| Title, thumbnail, description, upload | `packaging.md` |
| Old rules | `history/` (not in force) |

If two rules clash, the user's newest one wins; then this order: recreation, script, mono-style, sound, this file.

## The rules the user repeats most
1. **Every image means something.** If you can't say in one sentence what a figure shows about the line being spoken, it doesn't go in.
2. **The experiment is mine and it's real.** We run it; first person; nobody else is mentioned.
3. **What is named is shown for real:** the paper's page, the news headline, the person's photo, the company's or AI's logo, in every scene that names it (`mono-style.md`, "Logos").
4. **Minimal picture, hectic sound.** One idea and one figure per screen, few letters, half the screen empty, flat 2D, black and white (`mono-style.md`, "What fits on one screen").
5. **Charts are useful:** values, dates, source, readable at a glance.
6. **Always present:** the public Hyperliquid account with its +1,600%, plug and play, the Lab ("code models").
7. **Title and thumbnail come first** and the first minute keeps their promise (step 3).
8. **Easy to follow:** funny opening, plan as a timeline, rules in numbered steps that stay on screen with an example, recap at the end, no CTA in the middle (`../video-script/SKILL.md` section 4; figures in `remotion/src/videos/full1/Rules.tsx`).
9. **What worked first, complete; the typical mistakes after, never mixed** (`../video-script/SKILL.md` section 4). Music in 70%, no long gaps (`sound.md`).
10. No invented data, no promised returns, no failure spoilers in the first minute.

## Steps (`<id>` YouTube id, `vN` version)
1. **Source.** On the Mac: yt-dlp at 360p or less, plus audio. On the box: transcript and frame sheets, into `queue/items/<id>/src/`.
2. **Classify and extract** with `recreation.md`: experiment or documentary; fill in `vN/extract.md`.
3. **Title and thumbnail BEFORE the script** (user, 2026-12-24: "siempre iniciamos con el título y miniatura para tomarlo de hook y cumplir en el primer minuto con esa narrativa").
   - Write `vN/hook.md`: 3 titles and 2 thumbnail ideas (`packaging.md` rules), pick one pair, and in one line **the promise** a viewer has in mind when they click.
   - It can be drafted before the experiment, but it's locked only with a number that the experiment confirmed. If the data changes the promise, change title and thumbnail, never the data.
   - Show the pair to the user with the recommended one first. Don't stop the experiment or the evidence while waiting. The final script and the voice start from the locked pair.
4. **Experiment** (experiment videos): `vN/exp/` with data, fixed engine with fees and a look-ahead check, the AI's log, the final rule locked. The sealed period stays on the box, out of the AI's reach, and is opened once. Every number goes to `numbers.md`.
5. **Evidence:** papers, news and photos into `vN/evidence/`, with `evidence.md` (URL, date, licence, credit).
6. **Script** with `video-script`: acts, scores. Act 01 is written from `hook.md`.
7. **Voice:** `python3 voice/tts.py vN/01_cold.txt vN/audio/01_cold`, then the rest. Check the ElevenLabs quota first. Transcribe on the box and compare every number.
8. **Cues** on the 128 BPM grid. Rerun after any voice change.
9. **Scenes.** Copy the newest engine (`mono-style.md`). `full.sh stills <dir>` (no frames) until it prints `GATE: PASS`, then one still per second on the box, every one looked at. `render` refuses to start without the pass; it is never bypassed by editing `gate.ok`, the thresholds or `brands.json` to silence a real name.
10. **Sound** with `sound.md`.
11. **Render** on the box, mux, bring back, compare md5.
12. **Review gates**, then open the mp4, tell the user in plain Spanish what to look at, and wait.

**New style or big change: one-minute test first.** Don't build the full video until the user approves the test. Nothing is uploaded without the user's OK.

## Review gates (all must pass)
- **Promise:** cover the rest and look only at title, thumbnail and first minute. The number or image of the thumbnail appears within 5 s, the title's question is said out loud, and by 60 s the viewer knows they're in the video they clicked. If not, rewrite act 01.
- **Meaning:** for each scene, one sentence saying what the figure shows. No sentence, no scene.
- **Real:** every paper, headline, person and company named appears for real, with its credit in `evidence.md`.
- **Logos:** `gate.py logos` passes, the thumbnail included by eye.
- **Not saturated:** `gate.py density` passes and every `LOOK` still of `flag.jpg` was opened.
- **Reading:** key values stay at least 1.5 s; numbers that count are sharp (computed on whole frames); nothing cut, overlapped or under 25 px.
- **Rhythm:** a visible change every 1 to 1.5 s, no blank screen longer than 0.3 s, no freeze over 0.8 s (`freezedetect=n=0.0003:d=0.8`).
- **Flat:** no spheres, no shaded solids, no 3D.
- **Colour:** main lines black or white; green and red only in details.
- **Truth:** every number against `numbers.md`; simulated trades are called simulated; no trace of the source; no referral code.
- **Order:** what works (result, rules, origin, proof) ends before the first mistake appears.
- **CTA:** the required items of `video-script`, in order.
- **Technical:** 1920x1080, 30 fps, -14 LUFS, peak under -1 dB, voice transcribed from the final mix matches the script.

## Machine rules
- **Box** (`$QV_BOX`, only `/root/qv`, `nice`): renders, stills, ffmpeg, whisper, backtests. Touch nothing else on the server. Long jobs detached (`setsid nohup`). **CPU limit (user, 2026-12-24): other services share the server, video work stays under 10 %.** Start every heavy command with `/root/qv/cap.sh $$;` (one shared hard limit, 0.75 of 8 cores; recreates itself after a reboot).
- **Mac** (8 GB): editing, downloads, `open`. No ffmpeg, no `tsc` on the whole project. Page captures: headless Chrome with its own profile (the box's headless shell hangs on `--screenshot`); PDF page to image: `qlmanage -t -s 2200`.
- `pkill -f` over ssh also kills its own shell if the pattern is in the command.
- Remotion: images inside SVG go as `<foreignObject><Img/></foreignObject>`: a plain `<image>` can render half loaded.
- Browser: background tabs only unless the user asks to see something. Never close the user's browser.
- Before deleting media, list the exact files. Never delete an unpublished final. Never redo published videos unless asked. Never print the ElevenLabs key.
