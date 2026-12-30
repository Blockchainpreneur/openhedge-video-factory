#!/bin/bash
# voice of videos 3-6: three acts at a time; skips what exists
cd ${QV_REPO:?}; export QV_VOICE_PRESET=asmr_puro
one(){ o="$(dirname $1)/audio/$(basename $1 .txt)"; mkdir -p "$(dirname $o)"; [ -s $o.cues.json ] && [ -s $o.wav ] || python3 voice/tts.py $1 $o > $o.log 2>&1 || echo "FAILED $1"; }; export -f one
ls queue/items/{Sz27IEzQN00,9WR5vrDemmA,VFZqUStxmH8,kv3Q4T-XoeE}/v1/[01][0-9]_*.txt | xargs -P3 -I{} bash -c 'one {}'
for v in Sz27IEzQN00 9WR5vrDemmA VFZqUStxmH8 kv3Q4T-XoeE; do python3 - $v <<'P'
import json,sys,glob
print(sys.argv[1],[round(json.load(open(f))["dur"],1) for f in sorted(glob.glob(f"queue/items/{sys.argv[1]}/v1/audio/*.cues.json"))])
P
done
