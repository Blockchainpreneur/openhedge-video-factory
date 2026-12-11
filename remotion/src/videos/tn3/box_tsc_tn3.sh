#!/bin/bash
# Typecheck ON THE BOX (never on the Mac). Prints only errors in src/videos/tn3/ (and the count of errors elsewhere). Usage: box_tsc_tn3.sh
set -uo pipefail
B=${QV_BOX:?set QV_BOX=user@your-render-server}
cd ~/code/quant-video/remotion && rsync -a --delete src/ $B:/root/qv/remotion/src/
ssh $B "cd /root/qv/remotion && export PATH=/root/qv/node/bin:\$PATH && timeout 900 nice -n 19 npx tsc --noEmit -p . > /root/qv/st/tsc_tn3.txt 2>&1; grep 'src/videos/tn3/' /root/qv/st/tsc_tn3.txt; echo \"tn3 errors: \$(grep -c 'src/videos/tn3/' /root/qv/st/tsc_tn3.txt) | other errors: \$(grep 'error TS' /root/qv/st/tsc_tn3.txt | grep -vc 'src/videos/tn3/')\""
