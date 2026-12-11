"""Collect <ver>/audio/*.cues.json into cues.json and copy the wavs to public/carry. Run after any TTS change."""
import json, glob, os, shutil, pathlib
H = pathlib.Path(__file__).resolve().parent
A = pathlib.Path.home() / f"code/quant-video/queue/items/Iurt1sAB7HE/{os.environ.get("VER", "v1")}/audio"
PUB = H.parents[2] / "public/carry"; PUB.mkdir(parents=True, exist_ok=True)
out = {}
for f in sorted(glob.glob(str(A / "*.cues.json"))):
    n = os.path.basename(f).replace(".cues.json", ""); d = json.load(open(f))
    out[n] = {"dur": d["dur"], "cues": d["cues"], "words": d["words"]}
    shutil.copy2(A / f"{n}.wav", PUB / f"{n}.wav")
json.dump(out, open(H / "cues.json", "w"))
print(len(out), "acts:", ", ".join(f"{k} {v['dur']:.0f}s" for k, v in out.items()), "| total", round(sum(v["dur"] for v in out.values())), "s")
