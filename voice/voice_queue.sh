#!/bin/bash
# voice for every act of each item id given; skips acts already recorded
cd ${QV_REPO:?}
for i in "$@"; do V=queue/items/$i/v1; mkdir -p $V/audio
  for f in $V/[0-9]*.txt; do a=$(basename $f .txt); [ -f $V/audio/$a.cues.json ] && continue
    for n in 1 2 3 4 5; do
      python3 voice/tts.py $f $V/audio/$a > $V/audio/$a.log 2>&1 && break
      echo "retry $n $i $a (killed or failed: $(tail -1 $V/audio/$a.log | cut -c1-150))"; [ $n = 5 ] && exit 1; sleep $((n*60))
    done
  done
  python3 -c "
import json,glob;L=sorted(glob.glob('$V/audio/*.cues.json'));d=[json.load(open(f)) for f in L]
print('$i', len(L),'acts', round(sum(x['dur'] for x in d)), 's, opening', round(d[0]['dur']), 's')"
done
echo VOICES DONE
