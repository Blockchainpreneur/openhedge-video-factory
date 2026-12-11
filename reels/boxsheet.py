"""Runs ON THE BOX (PIL): contact sheets and panel-content stats.
  source <frames_dir> <out.jpg>          # f_*.jpg every 2 s
  qc <qc_dir> <scenes.json>              # f_<centiseconds>.png -> sheet.jpg + panels.json"""
import json, math, pathlib, sys
from PIL import Image, ImageDraw, ImageStat


def sheet(items, cols, size, head, out):
    w, h = size; rows = math.ceil(len(items) / cols); s = Image.new("RGB", (cols * w, rows * (h + head)), "white"); d = ImageDraw.Draw(s)
    for i, (f, label) in enumerate(items):
        x, y = (i % cols) * w, (i // cols) * (h + head); s.paste(Image.open(f).convert("RGB").resize((w, h)), (x, y + head))
        d.text((x + 5, y + 3), label, fill="black")
    s.save(out, quality=88)


if sys.argv[1] == "source":
    fs = sorted(pathlib.Path(sys.argv[2]).glob("f_*.jpg"))
    if fs: sheet([(f, f"{i * 2}s") for i, f in enumerate(fs)], 8, Image.open(fs[0]).size, 16, sys.argv[3])
else:
    q = pathlib.Path(sys.argv[2]); sb = json.loads(pathlib.Path(sys.argv[3]).read_text()); fs = sorted(q.glob("f_*.png")); panels = []
    for f in fs:
        t = int(f.stem[2:]) / 100; sc = next((s for s in sb["scenes"] if s["t0"] <= t < s["t1"]), sb["scenes"][-1])
        im = Image.open(f).convert("L"); W, H = im.size; cut = int(H * sc.get("split", sb.get("split", 0.5)))
        top = ImageStat.Stat(im.crop((0, 60, W, cut - 60))).stddev[0]; bot = ImageStat.Stat(im.crop((0, cut + 60, W, H - 60))).stddev[0]
        panels.append({"t": t, "scene": sc["id"], "type": sc["type"], "top_std": round(top, 1), "bottom_std": round(bot, 1)})
    (q / "panels.json").write_text(json.dumps(panels))
    sheet([(f, f"{int(f.stem[2:]) / 100:.2f}s") for f in fs], 6, (180, 320), 22, q / "sheet.jpg")
