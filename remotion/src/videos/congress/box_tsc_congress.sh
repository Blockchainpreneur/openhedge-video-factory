#!/bin/bash
# Typecheck ON THE BOX (never on the Mac). Prints only errors in src/videos/congress (and the count elsewhere). Usage: box_tsc_congress.sh
set -uo pipefail
B=${QV_BOX:?set QV_BOX=user@your-render-server}
cd ~/code/quant-video/remotion && rsync -a --delete src/ $B:/root/qv/remotion/src/
ssh $B "cd /root/qv/remotion && export PATH=/root/qv/node/bin:\$PATH && mkdir -p /root/qv/st && timeout 900 nice -n 19 npx tsc --noEmit -p . > /root/qv/st/tsc_congress.txt 2>&1; grep 'src/videos/congress' /root/qv/st/tsc_congress.txt; echo \"congress errors: \$(grep -c 'src/videos/congress' /root/qv/st/tsc_congress.txt) | other errors: \$(grep 'error TS' /root/qv/st/tsc_congress.txt | grep -vc 'src/videos/congress')\""
