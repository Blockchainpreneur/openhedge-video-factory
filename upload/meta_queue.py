#!/usr/bin/env python3
"""meta_queue.py <N>: builds the upload entry qN_v1 (title, description with chapters from the real timeline, tags, thumb, video link)
from remotion/src/videos/fullN and the item folder. Run after the render is back as <item>/<v>/final_v1.mp4."""
import json, sys, os, pathlib, shutil
N = sys.argv[1]; R = pathlib.Path(__file__).resolve().parent.parent; U = R / "upload"
F = R / f"remotion/src/videos/full{N}"
env = dict(l.strip().split("=", 1) for l in open(F / "video.env") if "=" in l and l[0] != "#")
I = R / f"queue/items/{env['ID']}/{env['V']}"; K = f"q{N}_v1"; mp4 = I / "final_v1.mp4"
assert mp4.is_file() and mp4.stat().st_size > 5e7, f"no finished video: {mp4}"
u = json.load(open(I / "upload.json")); acts = json.load(open(F / "tl.json"))["acts"]
assert len(acts) == len(u["chapters"]) == 11, (len(acts), len(u["chapters"]))
ch = "\n".join(f"{int(s//60)}:{int(s%60):02d} {t}" for s, t in zip([0] + [a["start"] for a in acts[1:]], u["chapters"]))
desc = (I / "desc.txt").read_text().strip(); assert "{CHAPTERS}" in desc
desc = desc.replace("{CHAPTERS}", ch); assert len(desc) <= 4900 and "<" not in desc and ">" not in desc and len(u["title"]) <= 100
thumb = f"thumb_{K}.jpg"; shutil.copy(U / f"files/thumb_q{N}.jpg", U / "files" / thumb)
link = U / "files" / f"{K}.mp4"
if link.is_symlink() or link.exists(): link.unlink()
link.symlink_to(mp4)
M = [e for e in json.load(open(U / "meta.json")) if e["key"] != K]
M.append(dict(key=K, file=str(mp4), thumb=thumb, title=u["title"], desc=desc, tags=u["tags"],
              note="Title and thumbnail chosen by the user 2026-12-26. User OK to upload the first when ready and schedule the rest every 6 h (2026-12-26)."))
for p in (U / "meta.json", U / "files/meta.json"):
    p.write_text(json.dumps(M, indent=1, ensure_ascii=False))
print(K, u["title"], f"| desc {len(desc)} chars | {mp4.stat().st_size/1e6:.0f} MB\n{ch}")
