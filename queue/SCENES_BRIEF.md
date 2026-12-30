# Brief: from final script and voice to a finished picture and mix (videos 3 to 6)
You make ONE video, number N, folder `remotion/src/videos/fullN/`. The scripts, voice, title and thumbnail are final: don't change words. The experiment's numbers are final: `queue/items/<ID>/v1/numbers.md` (first section wins over the rest).

## Fixed parts since 2026-12-24
Opening joke with `Head`, `Plan` in act 01, `StepList` with one moving figure for the rule, the act `09b_rules`, no OpenHedge scene in the middle: see the block at the end of full3, full5 and full6 `Scenes.tsx`, and `full1/Rules.tsx`.

## Read first, in this order
1. `.claude/skills/video-pipeline/mono-style.md` and `sound.md`: the approved look and sound. They win over your taste.
2. `queue/items/<ID>/v1/hook.md` (the locked pair), all `[01][0-9]_*.txt`, `numbers.md`, `evidence.md`.
3. The approved example, whole: `remotion/src/videos/full2/{scenes.txt,build.py,Scenes.tsx,mix.py,full.sh}`, `full1/draw.tsx`, the exports of `full1/Scenes.tsx`, `mini/Seda4.tsx`, `mini/figs.ts`. Look at the finished video 2 as pictures: `/tmp/qv

## Make
- `scenes.txt`: 45 to 58 scenes over the ten acts, a visible change every 1.5 to 4 s, `*` for the black/white flip. Act 10 reuses the ids s10b..s10k of full2 as they are, with your own j1 and j2 for the first and the "next part" lines.
- `data.py`: run by build.py after the timeline (variables H, I, np, json, pathlib are there). Reads the experiment's result files and writes `data.json`. No typed-in numbers where a file has them. Keep json under 400 KB.
- `Scenes.tsx`: export `SC` like full2. New figures welcome, with the recipe of mono-style.md: a formula or the video's data, flat 2D, lines and dots, one detail in green. Don't reuse full2's scenes one after another: each video needs its own figures for its own idea; only the grammar is shared.
- `mix.py`: copy full6's (sound rule of 2026-12-24, top of sound.md). Change ONLY: the EX list of extra hits (your scene ids), `MUS` (key moments and their techno track, under half of the video) and the ids in the "real silence" list. Same effects and levels.

## The rules that were broken before
- The first picture says what the thumbnail says, within the first 3 s, and the first minute shows the title's promise.
- No screen is only words: a figure, a chart, a person or a real page always shares it. Few words: the big one plus one short line. Never the sentence being spoken.
- Charts are readable: title of 2 to 4 words, axis values, dates, value at the tip, and the source line at the bottom that says simulated, period, costs, scale. "Rebuilt before 2010" where it applies.
- Nothing overlaps or leaves the frame: check labels at the START, MIDDLE and END of every scene, big numbers above bars above all. Keep the bottom right 300x90 px free for the logo.
- Flat 2D only, no 3D, no spheres. Main lines black or white; green and red only in details.
- Decision tree or a variant at least twice. Silhouettes at least twice a minute. Real pages and photos whenever the script names a paper, a person or a news item (crop to title and marked sentence; copy images to `remotion/public` the way full2 does with its pages, and to the box: `rsync -a <files> $QV_BOX:/root/qv/qhn7b/pub/<same path>`).
- Never still: every finished figure keeps moving (light on the curve, wave on the grid, pulsing tip).
- The +1,600% scene carries "before profit fees. Deepest fall along the way: 60%", as in full2.

## Work and check
- `python3 build.py` (light, on the Mac). `./full.sh stills <first> <last> <step> <out.jpg>` renders frames on the box (compiles too: fix every tsc line it prints). Look at the sheets yourself, at a size where text can be read, 3 frames or more per scene, until every scene is right.
- `./freeze.sh` once the picture is done: it must print no still moments. It waits its turn if another video is using the box.
- Mix: copy `audio/*.wav` (the ten finals, not _raw), `tl.json`, `mix.py` to `/root/qv/vN/full/` and run there with `PYTHONDONTWRITEBYTECODE=1 nice python3 mix.py` with `/root/qv/yt/bin/python`. Read its report: techno share under 0.5, quiet seconds empty.
- Do NOT start the final render, upload, or touch other folders, other videos, full1, full2, mini, estilo2, or anything outside /root/qv on the box. Never use pkill or pgrep -f over ssh. Nothing heavy on the Mac (8 GB). Don't spawn subagents. Scratch files: `/tmp/qv
- If a spoken number disagrees with numbers.md, or a claim in the script looks false, don't hide it: report it.

## Report (under 250 words)
Scenes made, what the first 10 seconds show, result of tsc, freeze and mix, path of a contact sheet with 2 frames per scene, and anything doubtful.
