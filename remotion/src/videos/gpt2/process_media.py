"""Background-remove people photos and clean logos → public/gpt3/{people,logos}, write media.json.
Input: public/gpt3/raw/{people,logos}/<slug>.<ext>. Run: python3 process_media.py [slug ...]"""
import io, json, pathlib, re, sys
from PIL import Image
H = pathlib.Path(__file__).resolve().parent
PUB = H.parents[2] / "public/gpt3"; RAW = PUB / "raw"
(PUB / "people").mkdir(parents=True, exist_ok=True); (PUB / "logos").mkdir(parents=True, exist_ok=True)
only = set(sys.argv[1:])
MJ = H / "media.json"; media = json.loads(MJ.read_text()) if MJ.exists() else {"people": {}, "logos": {}}

def trim(im: Image.Image, pad=6):
    bb = im.getchannel("A").point(lambda a: 255 if a > 12 else 0).getbbox()
    if bb: im = im.crop((max(0, bb[0] - pad), max(0, bb[1] - pad), min(im.width, bb[2] + pad), min(im.height, bb[3] + pad)))
    return im

people = sorted((RAW / "people").glob("*")) if (RAW / "people").exists() else []
if people:
    from rembg import remove, new_session
    sess = new_session("isnet-general-use")
    for f in people:
        slug = f.stem
        if only and slug not in only: continue
        im = Image.open(f).convert("RGB")
        if im.height > 1600: im = im.resize((int(im.width * 1600 / im.height), 1600), Image.LANCZOS)
        cut = remove(im, session=sess, alpha_matting=True, alpha_matting_foreground_threshold=240, alpha_matting_background_threshold=12, alpha_matting_erode_size=8)
        cut = trim(cut)
        if cut.height > 1000: cut = cut.resize((int(cut.width * 1000 / cut.height), 1000), Image.LANCZOS)
        out = PUB / "people" / f"{slug}.png"; cut.save(out, optimize=True)
        media["people"][slug] = {"file": out.name, "w": cut.width, "h": cut.height}; print("person", slug, cut.size)

for f in sorted((RAW / "logos").glob("*")) if (RAW / "logos").exists() else []:
    slug = f.stem
    if only and slug not in only: continue
    if f.suffix.lower() == ".svg":
        s = f.read_text(errors="ignore"); w = h = None
        m = re.search(r'viewBox="([\d.\-eE]+)[ ,]+([\d.\-eE]+)[ ,]+([\d.eE]+)[ ,]+([\d.eE]+)"', s)
        if m: w, h = float(m.group(3)), float(m.group(4))
        else:
            mw, mh = re.search(r'\bwidth="([\d.]+)', s), re.search(r'\bheight="([\d.]+)', s)
            if mw and mh: w, h = float(mw.group(1)), float(mh.group(1))
        if not (w and h): print("skip svg (no size)", slug); continue
        out = PUB / "logos" / f"{slug}.svg"; out.write_text(s)
        media["logos"][slug] = {"file": out.name, "w": w, "h": h}; print("logo svg", slug, w, h); continue
    im = Image.open(f).convert("RGBA")
    a = im.getchannel("A")
    if a.getextrema()[0] > 250:  # opaque → knock out a near-uniform light or dark background colour taken from the corners
        px = im.load(); corners = [px[0, 0], px[im.width - 1, 0], px[0, im.height - 1], px[im.width - 1, im.height - 1]]
        bg = tuple(sorted(c[i] for c in corners)[1] for i in range(3))
        data = [(r, g, b, 0 if abs(r - bg[0]) + abs(g - bg[1]) + abs(b - bg[2]) < 60 else 255) for r, g, b, _ in im.getdata()]
        im.putdata(data)
    im = trim(im)
    out = PUB / "logos" / f"{slug}.png"; im.save(out, optimize=True)
    media["logos"][slug] = {"file": out.name, "w": im.width, "h": im.height}; print("logo png", slug, im.size)

MJ.write_text(json.dumps(media, indent=1)); print("media.json:", len(media["people"]), "people,", len(media["logos"]), "logos")
