#!/bin/bash
# sound.sh: voice of the item + tl.json -> mix.wav on the box, with its loudness and a transcript of the mix. Run after build.py.
set -euo pipefail
H="$(cd "$(dirname "$0")" && pwd)"; source "$H/video.env"        # per video: video.env
B=${QV_BOX:?set QV_BOX, see env.example}; R=/root/qv/v$N/full; A="$H/../../../../queue/items/$ID/$V/audio"
ssh $B "mkdir -p $R"
for f in $(python3 -c "import json;print(*[a['a'] for a in json.load(open('$H/tl.json'))['acts']])"); do rsync -a "$A/$f.wav" $B:$R/; done
rsync -a "$H/tl.json" "$H/mix.py" "$H/softhigh.py" "$H/mix01.py" $B:$R/
# one detached job on the box (a dropped connection does not kill it), then poll it
ssh $B "cat > $R/snd.sh" <<X
/root/qv/cap.sh \$\$; echo \$\$ > $R/snd.pid; cd $R
nice -n 10 /root/qv/yt/bin/python mix.py || exit 1
nice -n 10 ffmpeg -hide_banner -nostats -i mix.wav -af ebur128=peak=true -f null - 2>&1 | grep -E 'I:|Peak:' | tail -2
nice -n 10 /root/qv/yt/bin/python mixtr.py || exit 1
touch $R/snd.done
X
ssh $B "cat > $R/mixtr.py" <<'X'
import scipy.io.wavfile as wv
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
sr,x=wv.read('mix.wav');x=resample_poly(x.mean(1).astype('f4')/32768,1,3).astype('f4')
s,_=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=1).transcribe(x,beam_size=2);open('mix.tr','w').write(' '.join(q.text.strip() for q in s))
X
ssh $B "cd $R; rm -f snd.done snd.pid mix.tr; setsid nohup bash snd.sh > snd.log 2>&1 < /dev/null & echo started"
while :; do sleep 60; S=$(ssh -o ConnectTimeout=20 $B "if [ -f $R/snd.done ]; then echo done; elif kill -0 \$(cat $R/snd.pid) 2>/dev/null; then echo run; else echo dead; fi" || echo net); case "$S" in done|dead) break;; esac; done
ssh $B "cat $R/snd.log"; [ "$S" = done ] || { echo "sound job died"; exit 1; }
scp -q $B:$R/mix.tr "$H/../../../../queue/items/$ID/$V/tr/mix.tr"
python3 - "$A" "$H" <<'PY'
import sys,json,re,difflib,pathlib
A,H=map(pathlib.Path,sys.argv[1:]);n=lambda t:re.findall(r"[a-z0-9]+",t.lower())
ref=[w for a in json.load(open(H/"tl.json"))["acts"] for _,x in json.load(open(A/f"{a['a']}.cues.json"))["words"] for w in n(x)];hyp=n((A.parent/"tr/mix.tr").read_text())
m=difflib.SequenceMatcher(None,ref,hyp,autojunk=False);ok=sum(b.size for b in m.get_matching_blocks());print("words of the script heard in the final mix: %d of %d (numbers are written differently by the transcriber)"%(ok,len(ref)))
for tag,i1,i2,j1,j2 in m.get_opcodes():
    if tag!="equal":print("  script:",ref[i1:i2],"heard:",hyp[j1:j2])
PY
