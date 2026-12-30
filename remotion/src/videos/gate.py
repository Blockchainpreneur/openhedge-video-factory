"""The two checks a video must pass before it is rendered (user, 2026-12-29).
  gate.py logos full<N>                  every scene whose sentence names a company or AI shows its real logo
  gate.py density <sheet.jpg> <still...> no saturated screen
Both exit 1 when something fails."""
import json, re, sys, pathlib

H = pathlib.Path(__file__).parent
R = H.parents[2]
norm = lambda w: re.sub(r"[^a-z0-9]", "", w.lower())


def scene_texts(d):
    """(scene id, the narration said while it is on screen), from scenes.txt and the script's voice files."""
    env = dict(l.strip().split("=", 1) for l in open(d / "video.env") if "=" in l and l[0] != "#")
    item = R / f"queue/items/{env['ID']}/{env['V']}"
    out, words, marks, lost = [], [], [], []

    def close():
        for n, (sid, pos) in enumerate(marks):
            end = marks[n + 1][1] if n + 1 < len(marks) else len(words)
            out.append((sid, " ".join(words[pos if n else 0:end])))

    pos = 0
    for line in open(d / "scenes.txt"):
        line = line.strip()
        if not line or line[0] == "#":
            continue
        if line[0] == "[":
            close()
            words = re.sub(r"<[^>]*>|\[[^\]]*\]", " ", (item / f"{line[1:-1]}.txt").read_text()).split()
            words = [w for w in words if norm(w)]
            marks, pos = [], 0
            continue
        sid, rest = line.split(":", 1)
        first = [norm(x) for x in rest.split(" / ")[0].strip().strip("*").split()]
        at = next((q for q in range(pos, len(words)) if [norm(w) for w in words[q:q + len(first)]] == first), None)
        if at is None:
            lost.append(f"{sid}: its first words are not in the script: {' '.join(first)}")
            continue
        marks.append((sid, at))
        pos = at + 1
    close()
    return out, lost


def scene_code(d):
    """scene id -> its code plus the code of every component of the file that it uses."""
    blocks, name = {}, None
    for line in (d / "Scenes.tsx").read_text().splitlines():
        m = re.match(r"(?:export )?(?:const|function) (\w+)", line) or re.match(r"  (\w+): ", line)
        if m:
            name = m.group(1)
            blocks[name] = ""
        elif re.match(r"\S|  //", line):
            name = None
        if name:
            blocks[name] += line + "\n"

    def full(n, seen):
        seen.add(n)
        code = blocks.get(n, "")
        for used in set(re.findall(r"\b[A-Za-z_]\w*\b", code)) & set(blocks):
            if used not in seen and used != "SC":
                code += full(used, seen)
        return code

    return lambda sid: full(sid, set()) if sid in blocks else ""


def logos(video):
    d = H / video
    brands = json.loads((H / "brands.json").read_text())
    have = {p.stem: p.name for p in (R / "remotion/public/logos").iterdir()}
    texts, bad = scene_texts(d)
    code = scene_code(d)
    for sid, said in texts:
        for brand, pats in brands.items():
            if not any(re.search(p, said, re.I) for p in pats):
                continue
            if brand not in have:
                bad.append(f"{sid}: names {brand} and public/logos has no logo for it: add the real one")
            elif f"logos/{have[brand]}" not in code(sid):
                bad.append(f"{sid}: names {brand} without logos/{have[brand]} | «{said[:90]}»")
    for f in sorted(set(re.findall(r"logos/[\w.-]+\.(?:svg|png)", (d / "Scenes.tsx").read_text()))):
        if not (R / "remotion/public" / f).exists():
            bad.append(f"{f} is used and does not exist")
    known = [re.compile(p, re.I) for ps in brands.values() for p in ps]
    names = {w for _, said in texts for w in re.findall(r"(?<=[a-z,] )([A-Z][A-Za-z0-9.]{2,})", said)
             if not any(k.search(w) for k in known)}
    if names:
        print("NAMES TO CHECK (a company or product among them needs a line in brands.json):", " ".join(sorted(names)))
    print("\n".join(bad) if bad else "")
    print(f"logos: {'FAIL ' + str(len(bad)) if bad else 'PASS'} ({len(texts)} scenes)")
    return 1 if bad else 0


def measure(path):
    """(separate elements, share of the screen they occupy) at 320x180, without the source line at the bottom."""
    from PIL import Image, ImageFilter
    t = Image.open(path).convert("L").resize((320, 180))
    e = t.filter(ImageFilter.FIND_EDGES).crop((2, 2, 318, 160)).point(lambda v: 255 if v > 60 else 0)
    cells = sum(1 for v in e.resize((32, 16), Image.BOX).tobytes() if v > 10) / 512
    m = e.filter(ImageFilter.MaxFilter(3))
    w, p, n = m.width, bytearray(m.tobytes()), 0
    for i, v in enumerate(p):
        if v:
            n += 1
            p[i], stack = 0, [i]
            while stack:
                j = stack.pop()
                x = j % w
                for k in (j - 1 if x else -1, j + 1 if x < w - 1 else -1, j - w, j + w):
                    if 0 <= k < len(p) and p[k]:
                        p[k] = 0
                        stack.append(k)
    return n, cells


def density(sheet, stills):
    from PIL import Image, ImageDraw
    res = sorted(((*measure(f), f) for f in stills), key=lambda r: -r[1])
    fail = [r for r in res if r[1] > 0.55 or r[0] > 60]
    look = [r for r in res if r not in fail and (r[1] > 0.45 or r[0] > 40)]
    flagged = fail + look
    if flagged:
        s = Image.new("RGB", (4 * 480, -(-len(flagged) // 4) * 292), (120, 0, 120))
        dr = ImageDraw.Draw(s)
        for i, (n, cells, f) in enumerate(flagged):
            x, y = i % 4 * 480, i // 4 * 292
            s.paste(Image.open(f).convert("RGB").resize((476, 268)), (x, y))
            dr.text((x + 4, y + 272), f"{'FAIL' if i < len(fail) else 'LOOK'} {pathlib.Path(f).name} elements={n} filled={cells:.2f}", fill="white")
        s.save(sheet, quality=88)
    for tag, rows in (("FAIL", fail), ("LOOK", look)):
        for n, cells, f in rows:
            print(tag, pathlib.Path(f).name, f"elements={n} filled={cells:.2f}")
    print(f"density: {'FAIL ' + str(len(fail)) if fail else 'PASS'}, {len(look)} to look at, {len(res)} stills" + (f" -> {sheet}" if flagged else ""))
    return 1 if fail else 0


if __name__ == "__main__":
    sys.exit(logos(sys.argv[2]) if sys.argv[1] == "logos" else density(sys.argv[2], sys.argv[3:]))
