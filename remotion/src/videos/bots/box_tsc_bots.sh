#!/bin/bash
# Typecheck ON THE BOX (never on the Mac). Prints only errors in src/videos/bots (and the count of errors elsewhere). Usage: box_tsc_bots.sh
set -uo pipefail
B=${QV_BOX:?set QV_BOX=user@your-render-server}
cd ~/code/quant-video/remotion && rsync -a --delete src/ $B:/root/qv/remotion/src/
ssh $B "cd /root/qv/remotion && export PATH=/root/qv/node/bin:\$PATH && timeout 900 nice -n 19 npx tsc --noEmit -p . > /root/qv/st/tsc_bots.txt 2>&1; grep 'src/videos/bots' /root/qv/st/tsc_bots.txt; echo \"bots errors: \$(grep -c 'src/videos/bots' /root/qv/st/tsc_bots.txt) | other errors: \$(grep 'error TS' /root/qv/st/tsc_bots.txt | grep -vc 'src/videos/bots')\""
