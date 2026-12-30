"""Collect v2/audio/*.cues.json into cues.json. Act starts sit on the half-bar grid (128 BPM) and every cue snaps to the nearest 1/16 note, so picture, effects and music share one grid. Run after any TTS change."""
import json,glob,os,pathlib,math
H=pathlib.Path(__file__).resolve().parent;A=pathlib.Path.home()/"code/quant-video/queue/items/qhn71X0E5tI/v2/audio";S=60/128/4;out={};t=S*4
for f in sorted(glob.glob(str(A/"*.cues.json"))):
    n=os.path.basename(f)[:-10];d=json.load(open(f));st=math.ceil((t)/(S*8)-1e-6)*S*8 if out else S*2
    out[n]={"start":round(st,5),"dur":d["dur"],"cues":{k:round(round((st+v)/S)*S-st,5) for k,v in d["cues"].items()},"words":d["words"]};t=st+d["dur"]+.3
json.dump(out,open(H/"cues.json","w"));L=list(out.values())[-1];print({k:(v["start"],round(v["dur"],1)) for k,v in out.items()},"total",round(L["start"]+L["dur"]+2.5,1))
