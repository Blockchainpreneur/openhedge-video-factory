#!/bin/bash
# Typecheck ON THE BOX (never on the Mac). Prints only errors in src/videos/poly (and the count elsewhere). Usage: box_tsc_poly.sh
set -uo pipefail
B=${QV_BOX:?set QV_BOX=user@your-render-server}
cd ~/code/quant-video/remotion && rsync -a --delete src/ $B:/root/qv/remotion/src/
ssh $B "cd /root/qv/remotion && export PATH=/root/qv/node/bin:\$PATH && mkdir -p /root/qv/st && timeout 900 nice -n 19 npx tsc --noEmit -p . > /root/qv/st/tsc_poly.txt 2>&1; grep 'src/videos/poly' /root/qv/st/tsc_poly.txt; echo \"poly errors: \$(grep -c 'src/videos/poly' /root/qv/st/tsc_poly.txt) | other errors: \$(grep 'error TS' /root/qv/st/tsc_poly.txt | grep -vc 'src/videos/poly')\""
