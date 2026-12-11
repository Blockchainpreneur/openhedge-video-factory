#!/bin/bash
# Renders all catalog screens (S01..S50 or the ids passed as args) from the prebuilt bundle at concurrency 1.
cd "$(dirname "$0")"
ids=${@:-$(seq -f "S%02g" 1 50)}
out=out/bench.tsv; [ -f $out ] || echo -e "id\tframes\tseconds\tms_per_frame" > $out
for id in $ids; do
  fr=$( [[ $id == S* ]] && echo 150 || { [[ $id == R7* ]] && echo 240 || echo 180; } ); s=$(date +%s)
  npx remotion render out/bundle $id out/$id.mp4 --gl=angle --concurrency=1 --log=error || echo "FAIL $id"
  e=$(date +%s); grep -v "^$id	" $out > $out.tmp; mv $out.tmp $out
  echo -e "$id\t$fr\t$((e-s))\t$(( (e-s)*1000/fr ))" >> $out
done
echo DONE
