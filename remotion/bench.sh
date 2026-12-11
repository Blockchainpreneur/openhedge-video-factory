#!/bin/bash
# Renders each preview clip at concurrency 1, recording wall time and peak RSS of render processes.
out=out/bench.tsv; echo -e "id\tframes\tseconds\tms_per_frame\tpeak_rss_mb" > $out
for id in NegHero LightStatement KPITriad EquityCurve2D EquityCurve3D Formula CodePanel ChapterCard Outro Ranking; do
  start=$(python3 -c 'import time;print(time.time())')
  npx remotion render src/index.ts $id out/$id.mp4 --gl=angle --concurrency=1 --log=error &
  pid=$!; peak=0
  while kill -0 $pid 2>/dev/null; do
    rss=$(ps -axo rss,command | grep -E "remotion|chrome-headless|Chromium|node" | grep -v grep | awk '{s+=$1} END {print int(s/1024)}')
    [ "$rss" -gt "$peak" ] && peak=$rss; sleep 1
  done
  end=$(python3 -c 'import time;print(time.time())')
  python3 -c "s=$end-$start;print(f'$id\t150\t{s:.1f}\t{s*1000/150:.0f}\t$peak')" >> $out
done
cat $out
