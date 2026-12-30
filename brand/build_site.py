"""Builds the OH Content brand-kit site into brand/site/ from the repo's sources of truth.

Sources: brand/voice.md, brand/script-rules.md, remotion/rounds/*.json (manifests),
remotion/rounds/library.json (approved screens), preview/feedback/round7.json (if present), preview/clips/*.mp4.
Run: python3 brand/build_site.py   (re-run after every review round)
"""
import json, re, html, pathlib, subprocess, shutil, sys

R = pathlib.Path(__file__).resolve().parent.parent
B, OUT = R / "brand", R / "brand" / "site"
CLIPS, FB = R / "preview" / "clips", R / "preview" / "feedback"
FFMPEG = ["npx", "remotion", "ffmpeg"]

# ---------- catalog ----------
lib = json.loads((R / "remotion/rounds/library.json").read_text())
approved = list(lib["approved"])
r7 = FB / "round7.json"
if r7.exists():
    d = json.loads(r7.read_text())
    approved += [{"id": i["id"], "comp": i["comp"], "bg": i["bg"], "name": f"R7 #{i['n']} · {i['comp']}"} for i in d["items"] if i["verdict"] == "keep"]

CAT = {
    "Openers & statements": "HeroV2 BigStat LightStatement ChapterCard Outro OutroV2 ClaimReality QuoteVerdict Notifications Formula",
    "Price & signals": "Candles CandlesV2 CandlesRSI VolumeProfile PositionTool DualPanel Bollinger FibRetracement MAWindow MeanReversion LookAhead EMAWeights",
    "Performance & reporting": "EquityCurve2D EquityCurve3D KPITriad KPIGrid YearBars MonthlyHeatmap Underwater CostWaterfall GrossVsNet MultiEquity TradeLog RollingSharpe Exposure Timeline Dumbbell Radar StrategyCards BarRank Ranking TierList Funnel Pipeline Rings",
    "Robustness & risk": "MonteCarlo WalkForward Heatmap GridSearch Overfit ReturnDist Histogram Scatter VersusV2 Gauge RuinProb KellyCurve VolDrag Compounding SampleSize LuckyMonkeys UnitGrid100 UnitGrid1000 Bubbles CorrMatrix FeeCurve DepthChart OrderMatching SharpeSlope CoinFlips GaltonBoard BayesArea EVTree",
    "Process & code": "CodePanel CodePanelV2 BacktestFlow ChecklistV2 SortBars Genetic DecisionTree KMeans NeuralNet GradientDescent MarkovRegimes",
}
COMP_CAT = {c: k for k, v in CAT.items() for c in v.split()}
def cat(c): return COMP_CAT.get(c, "Concept explainers (math)")
def words(c): return re.sub(r"(?<=[a-z0-9])(?=[A-Z])", " ", c).replace("V2", "").replace("V3", "").strip()

BG_INFO = {
    "mixHorizon": ("Horizon", "Primary. Dark sky, warm light horizon.", "R5S01"),
    "horizonThin": ("Horizon thin", "Light only in the last 8%. Great for diagrams.", "R5S05"),
    "horizonClean": ("Horizon clean", "No clouds. Calmest; best for dense charts.", "R5S09"),
    "ink": ("Deep ink", "Almost black, thin horizon. Maximum contrast.", "R5S20"),
    "nightTeal": ("Night teal", "Cool teal, no warmth. Math and code.", "R5S07"),
    "lavender": ("Lavender dusk", "Soft violet. Use for 1 in 10 screens.", "R5S08"),
    "mixFadeDim": ("Sky veil", "Light sky top under a dark veil. Openers.", "R5S04"),
    "neg": ("Negative", "Warm brown → teal. Charts only; avoid for diagrams (1/7).", "R5S03"),
}

def encode(src: pathlib.Path, dst: pathlib.Path):
    if dst.exists() and dst.stat().st_mtime >= src.stat().st_mtime: return
    subprocess.run(FFMPEG + ["-loglevel", "error", "-y", "-i", str(src), "-vf", "scale=960:-2", "-c:v", "libx264", "-crf", "27", "-preset", "veryfast", "-an", "-movflags", "+faststart", str(dst)], cwd=R / "remotion", check=True)

# ---------- tiny markdown → html ----------
def inline(t):
    t = html.escape(t)
    t = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", t)
    t = re.sub(r"`(.+?)`", r"<code>\1</code>", t)
    return t
def md(text):
    out, lines, i = [], text.strip().splitlines(), 0
    while i < len(lines):
        l = lines[i]
        if l.startswith("# "): i += 1; continue  # page provides its own h2
        if l.startswith("## "): out.append(f"<h3>{inline(l[3:])}</h3>")
        elif l.startswith("> "): out.append(f'<blockquote class="cta">{inline(l[2:])}</blockquote>')
        elif l.startswith("|"):
            rows = []
            while i < len(lines) and lines[i].startswith("|"):
                if not re.match(r"^\|[\s\-|]+\|$", lines[i]): rows.append([c.strip() for c in lines[i].strip("|").split("|")])
                i += 1
            out.append("<div class='tw'><table><thead><tr>" + "".join(f"<th>{inline(c)}</th>" for c in rows[0]) + "</tr></thead><tbody>" + "".join("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>" for r in rows[1:]) + "</tbody></table></div>")
            continue
        elif re.match(r"^(\d+\.|-) ", l):
            tag = "ol" if l[0].isdigit() else "ul"; items = []
            while i < len(lines) and re.match(r"^(\d+\.|-|   ) ?", lines[i]) and lines[i].strip():
                s = lines[i]
                if s.startswith("   ") and items: items[-1] += " " + s.strip()
                else: items.append(re.sub(r"^(\d+\.|-) (\[ \] )?", "", s))
                i += 1
            out.append(f"<{tag}>" + "".join(f"<li>{inline(x)}</li>" for x in items) + f"</{tag}>")
            continue
        elif l.strip(): out.append(f"<p>{inline(l)}</p>")
        i += 1
    return "\n".join(out)

# ---------- build ----------
(OUT / "clips").mkdir(parents=True, exist_ok=True)  # keep OUT/.vercel (project link) between builds
cards, missing = [], []
for it in approved:
    src = CLIPS / f"{it['id']}.mp4"
    dst = OUT / "clips" / f"{it['id']}.mp4"
    if src.exists(): encode(src, dst)
    elif not dst.exists(): missing.append(it["id"]); continue
    cards.append(it)
for bg, (_, _, cid) in BG_INFO.items():
    if (CLIPS / f"{cid}.mp4").exists(): encode(CLIPS / f"{cid}.mp4", OUT / "clips" / f"{cid}.mp4")

cats = list(CAT) + ["Concept explainers (math)"]
counts = {c: sum(1 for x in cards if cat(x["comp"]) == c) for c in cats}
grid = "\n".join(
    f'<figure class="card" data-cat="{html.escape(cat(x["comp"]))}"><video src="clips/{x["id"]}.mp4" muted loop playsinline preload="none"></video>'
    f'<figcaption><b>{html.escape(words(x["comp"]))}</b><span>{html.escape(BG_INFO.get(x["bg"], (x["bg"],))[0])} · {x["id"]}</span></figcaption></figure>'
    for x in sorted(cards, key=lambda x: (cats.index(cat(x["comp"])), x["comp"])))
filters = '<button class="on" data-f="all">All · ' + str(len(cards)) + "</button>" + "".join(f'<button data-f="{html.escape(c)}">{html.escape(c)} · {counts[c]}</button>' for c in cats if counts[c])
bgs = "\n".join(f'<figure class="bg"><video src="clips/{cid}.mp4" muted loop playsinline autoplay></video><figcaption><b>{n}</b><span>{d}</span><code>{k}</code></figcaption></figure>' for k, (n, d, cid) in BG_INFO.items())

# ---------- motion v2 gallery (brand/motion_figures.json, clips in site/motion/) ----------
MF = B / "motion_figures.json"; mfig = json.loads(MF.read_text()) if MF.exists() else []
mfig = [x for x in mfig if (OUT / "motion" / x["clip"]).exists()]
macts = []
for x in mfig:
    if x["act"] not in macts: macts.append(x["act"])
mgrid = "\n".join(f'<figure class="card" data-cat="{html.escape(x["act"])}"><video src="motion/{x["clip"]}" muted loop playsinline preload="none"></video>'
    f'<figcaption><b>{html.escape(words(x["name"]))}</b><span>{html.escape(x["act"])} · {x["at"]:.1f}s</span><span style="display:block;opacity:.8">“{html.escape(x["say"])}”</span></figcaption></figure>' for x in mfig)
mfilters = '<button class="on" data-f="all">All · ' + str(len(mfig)) + "</button>" + "".join(f'<button data-f="{html.escape(a)}">{html.escape(a)}</button>' for a in macts)

tpl = (B / "site_template.html").read_text()
page = (tpl.replace("{{VOICE}}", md((B / "voice.md").read_text()))
           .replace("{{RULES}}", md((B / "script-rules.md").read_text()))
           .replace("{{STORY}}", md((B / "storytelling.md").read_text())).replace("{{OH}}", md((B / "openhedge.md").read_text())).replace("{{NARR}}", md((B / "voice-direction.md").read_text()))
           .replace("{{MOTION}}", md((B / "motion.md").read_text())).replace("{{MGRID}}", mgrid).replace("{{MFILTERS}}", mfilters).replace("{{MN}}", str(len(mfig)))
           .replace("{{GRID}}", grid).replace("{{FILTERS}}", filters).replace("{{BGS}}", bgs)
           .replace("{{N}}", str(len(cards))).replace("{{T}}", str(len({x['comp'] for x in cards}))))
(OUT / "index.html").write_text(page)
print("site ok:", len(cards), "screens,", len({x['comp'] for x in cards}), "templates; missing clips:", missing)
