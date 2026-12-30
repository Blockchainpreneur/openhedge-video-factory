"""Cut one short clip per figure of the GPT v2 video into brand/site/motion/ and write brand/motion_figures.json.
Needs: v5/render/<act>.mp4 chunks + plan.txt, and the figure timeline from remotion/scripts/list_figs.tsx."""
import json, pathlib, subprocess, sys, tempfile
R = pathlib.Path(__file__).resolve().parent.parent; RM = R / "remotion"
D = R / "queue/items/_Rs1u5JwgLg/v5/render"; OUT = R / "brand/site/motion"; OUT.mkdir(parents=True, exist_ok=True)
tmp = pathlib.Path(tempfile.mkdtemp())
subprocess.run(["npx", "esbuild", "scripts/list_figs.tsx", "--bundle", "--platform=node", "--jsx=automatic", "--loader:.json=json", "--log-level=error", f"--outfile={tmp}/lf.js"], cwd=RM, check=True)
figs = json.loads(subprocess.run(["node", f"{tmp}/lf.js"], capture_output=True, text=True, check=True).stdout)
cues = json.loads((RM / "src/videos/gpt2/cues.json").read_text())
plan = {l.split()[0]: int(l.split()[1]) for l in (D / "plan.txt").read_text().splitlines()}
man = []
for i, f in enumerate(figs):
    chunk = D / f"{f['act']}.mp4"
    if not chunk.exists(): continue
    local = f["start"] - plan[f["act"]] / 30 + 0.35; dur = max(1.5, min(3.6, f["end"] - f["at"] - 0.3))
    name = f"{f['act'][:2]}_{i:03d}_{f['name']}.mp4"; dst = OUT / name
    if not dst.exists():
        subprocess.run(["npx", "remotion", "ffmpeg", "-loglevel", "error", "-y", "-ss", f"{local:.2f}", "-i", str(chunk), "-t", f"{dur:.2f}", "-vf", "scale=960:-2", "-c:v", "libx264", "-crf", "28", "-preset", "veryfast", "-an", "-movflags", "+faststart", str(dst)], cwd=RM, check=True)
    say = " ".join(w for t, w in cues[f["act"]]["words"] if f["at"] - 0.05 <= t < f["at"] + 3.2)
    man.append({"act": f["act"], "at": f["at"], "name": f["name"], "clip": name, "say": say})
(R / "brand/motion_figures.json").write_text(json.dumps(man, indent=1))
print(len(man), "clips")
