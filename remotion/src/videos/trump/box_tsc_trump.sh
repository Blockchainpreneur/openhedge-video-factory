#!/bin/bash
# Typecheck ON THE BOX (never on the Mac). Prints only errors in src/videos/trump (and the count elsewhere). Usage: box_tsc_trump.sh
set -uo pipefail
B=${QV_BOX:?set QV_BOX=user@your-render-server}
cd ~/code/quant-video/remotion && rsync -a --delete src/ $B:/root/qv/remotion/src/
ssh $B "cd /root/qv/remotion && export PATH=/root/qv/node/bin:\$PATH && mkdir -p /root/qv/st && timeout 900 nice -n 19 npx tsc --noEmit -p . > /root/qv/st/tsc_trump.txt 2>&1; grep 'src/videos/trump' /root/qv/st/tsc_trump.txt; echo \"trump errors: \$(grep -c 'src/videos/trump' /root/qv/st/tsc_trump.txt) | other errors: \$(grep 'error TS' /root/qv/st/tsc_trump.txt | grep -vc 'src/videos/trump')\""
