#!/bin/bash
# Typecheck ON THE BOX (never on the Mac). Prints only errors in src/videos/news830 (and the count elsewhere). Usage: box_tsc_news830.sh
set -uo pipefail
B=${QV_BOX:?set QV_BOX=user@your-render-server}
cd ~/code/quant-video/remotion && rsync -a --delete src/ $B:/root/qv/remotion/src/
ssh $B "cd /root/qv/remotion && export PATH=/root/qv/node/bin:\$PATH && mkdir -p /root/qv/st && timeout 900 nice -n 19 npx tsc --noEmit -p . > /root/qv/st/tsc_news830.txt 2>&1; grep 'src/videos/news830' /root/qv/st/tsc_news830.txt; echo \"news830 errors: \$(grep -c 'src/videos/news830' /root/qv/st/tsc_news830.txt) | other errors: \$(grep 'error TS' /root/qv/st/tsc_news830.txt | grep -vc 'src/videos/news830')\""
