#!/bin/bash
# go.sh stills <out.jpg> | go.sh render : minimal one-minute tests, on the box
set -euo pipefail
B=${QV_BOX:?set QV_BOX, see env.example}; R=/root/qv/qhn7b; cd ${QV_REPO:?}/remotion
rsync -a src/videos/mini src/videos/astra2 $B:$R/rm/src/videos/
ssh $B "cd $R/rm && export PATH=/root/qv/node/bin:\$PATH && nice npx remotion bundle src/videos/mini/Root.tsx --out-dir=$R/bundleM --public-dir=$R/pub --log=error >/dev/null; (nice npx tsc --noEmit -p . 2>&1 | grep mini/ || true)"
if [ "$1" = stills ]; then ssh $B "mkdir -p $R/stm; rm -f $R/stm/*; cd $R/rm; export PATH=/root/qv/node/bin:\$PATH; F=\$(seq 24 38 1860); (nice node src/estilo2/stills.mjs $R/bundleM $R/stm \$(for i in \$F; do echo MiniA:\$i; done)) & (nice node src/estilo2/stills.mjs $R/bundleM $R/stm \$(for i in \$F; do echo MiniB:\$i; done)) & wait; for c in A B; do /root/qv/yt/bin/python src/estilo2/sheet3.py $R/stm $R/m\$c.jpg 8 400 \$(for i in \$F; do echo Mini\$c:\$i; done); done"; scp -q $B:$R/m[AB].jpg "$2"
else ssh $B "cd $R/rm; export PATH=/root/qv/node/bin:\$PATH; for c in A B; do nice npx remotion render $R/bundleM Mini\$c $R/mini\$c.mp4 --muted --crf=15 --concurrency=4 --timeout=120000 --log=error & done; wait; ls -la $R/mini?.mp4"; fi
