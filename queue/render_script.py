"""Render a queue item's script.md to a readable HTML page (for review). Usage: python3 queue/render_script.py <item_id>"""
import html, re, sys, pathlib
d = pathlib.Path(__file__).resolve().parent / "items" / sys.argv[1]
md = (d / "script.md").read_text()
def inline(t):
    t = html.escape(t)
    t = re.sub(r"⟦(.+?)⟧", r'<span class="tbd">\1</span>', t)
    t = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", t)
    t = re.sub(r"\*(\[.+?\])\*", r'<span class="vis">\1</span>', t)
    t = re.sub(r"\*(.+?)\*", r"<i>\1</i>", t)
    return t
out = []
for block in re.split(r"\n\s*\n", md.strip()):
    b = block.strip()
    if b.startswith("# "): out.append(f"<h1>{inline(b[2:])}</h1>")
    elif b.startswith("## "): out.append(f"<h2>{inline(b[3:])}</h2>")
    elif b == "---": out.append("<hr>")
    elif all(l.startswith("- ") for l in b.splitlines()): out.append("<ul>" + "".join(f"<li>{inline(l[2:])}</li>" for l in b.splitlines()) + "</ul>")
    elif b.startswith("*[") : out.append(f'<p class="visual">{inline(b)}</p>')
    else: out.append("<p>" + "<br>".join(inline(l) for l in b.splitlines()) + "</p>")
words = len(re.sub(r"\*\[.*?\]\*", "", md).split())
page = f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Script · {html.escape(sys.argv[1])}</title><link href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500&display=swap" rel="stylesheet">
<style>body{{margin:0;background:#04090D;color:#fff;font:19px/1.7 Geist,system-ui,sans-serif}}main{{max-width:820px;margin:0 auto;padding:60px 24px 120px}}
h1{{font-weight:300;font-size:44px;letter-spacing:-.03em;line-height:1.1}}h2{{font-weight:500;font-size:22px;margin:56px 0 10px;color:#F2D3BE}}p{{color:rgba(255,255,255,.88)}}li{{color:rgba(255,255,255,.72)}}
.tbd{{background:rgba(242,211,190,.18);border:1px solid rgba(242,211,190,.5);border-radius:6px;padding:0 6px;color:#F2D3BE}}.visual{{color:#9FC9D6;font-size:15px;border-left:2px solid #9FC9D6;padding-left:14px}}.vis{{color:#9FC9D6}}hr{{border:0;border-top:1px solid rgba(255,255,255,.12);margin:36px 0}}
.meta{{position:sticky;top:0;background:rgba(4,9,13,.85);backdrop-filter:blur(10px);padding:10px 24px;font-size:14px;color:rgba(255,255,255,.7);border-bottom:1px solid rgba(255,255,255,.1)}}</style></head>
<body><div class="meta">{words} spoken words · ≈{words/165:.0f} min after +10% speed · <span class="tbd">peach</span> = number from our run · <span class="vis">blue</span> = visual note (not narrated)</div><main>{''.join(out)}</main></body></html>"""
(d / "script.html").write_text(page); print(d / "script.html")
