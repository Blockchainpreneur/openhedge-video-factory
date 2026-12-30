# Video factory

Turns a source YouTube video into an original, narrated motion-graphics video: script, cloned-voice narration, music and SFX, Remotion animation, render on a server, thumbnails and upload to YouTube Studio. It is driven by [Claude Code](https://claude.com/claude-code) using the skills in `.claude/skills/`.

## What is in here

| Path | What it does |
|---|---|
| `.claude/skills/video-pipeline` | The whole process, step by step, with the quality gates. **Read this first.** |
| `remotion/src/videos/gate.py`, `brands.json` | The check before every render: every company or AI that is named shows its real logo, and no screen is saturated |
| `remotion/src/videos/full15` | The engine to copy for a new video (with `full1`, `mini`, `astra2`, `estilo2`) |
| `.claude/skills/video-script` | How scripts are written (hook, curiosity ladder, scoring loop) |
| `.claude/skills/instagram-reels` | Vertical short-form variant |
| `brand/` | Voice, storytelling, motion and script rules |
| `voice/` | `tts.py` (narration with word cues), `sound.py` (music and SFX), `sfxlib/spec.json` (SFX prompts) |
| `remotion/` | All animation code; one folder per video in `src/videos/`, thumbnails in `src/videos/thumbs/` |
| `queue/` | Ingest scripts and one full reference video: `items/hrsyFccgOOE/v2` + `remotion/src/videos/orb2` |
| `upload/` | YouTube Studio automation (macOS + Chrome) |

## What is NOT in here (bring your own)

- API keys, server address, voice ID.
- Media: rendered videos, narration audio, SFX files, photos and logos in `remotion/public/<video>/`. Old videos therefore will not render as they are; they are code examples.
- Source videos and their transcripts (third-party content).
- Silhouettes and account history: `remotion/src/estilo2/sil*.json` holds one generic figure and `mini/seda.json` made-up numbers. Replace them with yours.
- Brand facts about the product being promoted. Create `brand/openhedge.md` (or your own) with your product one-liners and calls to action, and change the names in the skills.

## Requirements

- macOS (for the Studio automation) with Claude Code, Node 20+, Python 3.11+, `yt-dlp`, `rsync`, `ssh`.
- A Linux render server with Node 20+ and ffmpeg. The scripts use `/root/qv/` on it: `remotion/` (with `npm ci` done), `node/bin/` (Node), and `yt/` (a Python venv with `faster-whisper` and `numpy`).
- An ElevenLabs account (text-to-speech, music, sound effects). These cost credits.
- Remotion needs a [company license](https://www.remotion.dev/license) for teams above its free tier.

## Setup

```bash
git clone <this repo> ~/code/quant-video      # the scripts assume this path
cd ~/code/quant-video
cp .env.example .env && $EDITOR .env && source .env
mkdir -p ~/.config/secrets && echo "ELEVENLABS_API_KEY=..." > ~/.config/secrets/elevenlabs.env
chmod 600 ~/.config/secrets/elevenlabs.env
(cd remotion && npm ci && bash get_logos.sh)
python3 voice/sound.py libgen                 # builds the SFX library (uses ElevenLabs credits)
```

## Make a video

Open Claude Code in the repo and say:

> Use the video-pipeline skill to produce a video from <YouTube URL>. Do not upload anything.

It runs: source download and transcript → fact collection → script → narration → sound → animation → render on the server → review → final mp4. Then:

> Show me 6 thumbnail and title options.

Thumbnails render with `bash remotion/box_thumbs.sh /abs/output/dir key1 key2 ...`.

## Upload to YouTube

1. Copy `upload/meta.example.json` to `upload/files/meta.json`; put the mp4 and thumbnail next to it, named after the key.
2. `python3 upload/serve.py "$PWD/upload/files"` (local server on port 8799).
3. In Chrome, enable View → Developer → Allow JavaScript from Apple Events, and open YouTube Studio in a tab.
4. From `upload/`: `./js.sh "$(cat lib.js)"`, then `./js.sh "$(sed 's/__KEY__/<key>/' pub2.js)"`. Poll `./js.sh 'JSON.stringify(window.__st)'` until `ready`.
5. Wait for "upload complete", click `#done-button`, then open the video's edit page, run `lib.js` and `fix.js` (same key), click `#save`, reload and check title, description and thumbnail.

The scripts match the Studio UI in Spanish (button texts such as "Subir video") and break when YouTube changes its page, so check every step.

**Scheduling** is less reliable. In a background tab: do not reload the page before the file upload finishes; on the visibility step click `#second-container-expand-button`; set the date by typing into the date picker input and submitting its `#form`; pick the time by clicking the item in the time dropdown (typing it leaves the button disabled); click the button inside `#done-button`; confirm the "scheduled" dialog. `sched2.js` does not work in a background tab.

YouTube limits custom thumbnail uploads per day.

## Rules worth keeping

- Never invent data in a chart. Label drawings as drawings.
- Credit the source; check its claims before repeating them.
- Never promise returns. Keep the disclaimers.
