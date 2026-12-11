#!/bin/bash
# Typecheck ON THE BOX (never on the Mac). Prints only errors in src/videos/tn1/ (and the count of errors elsewhere). Usage: box_tsc_tn1.sh
set -uo pipefail
B=${QV_BOX:?set QV_BOX=user@your-render-server}
cd ~/code/quant-video/remotion && rsync -a --delete src/ $B:/root/qv/remotion/src/
ssh $B "cd /root/qv/remotion && export PATH=/root/qv/node/bin:\$PATH && timeout 900 nice -n 19 npx tsc --noEmit -p . > /root/qv/st/tsc_tn1.txt 2>&1; grep 'src/videos/tn1/' /root/qv/st/tsc_tn1.txt; echo \"tn1 errors: \$(grep -c 'src/videos/tn1/' /root/qv/st/tsc_tn1.txt) | other errors: \$(grep 'error TS' /root/qv/st/tsc_tn1.txt | grep -vc 'src/videos/tn1/')\""
