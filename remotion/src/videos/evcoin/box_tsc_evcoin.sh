#!/bin/bash
# Typecheck ON THE BOX (never on the Mac). Prints only errors in src/videos/evcoin/ (and the count of errors elsewhere). Usage: box_tsc_evcoin.sh
set -uo pipefail
B=${QV_BOX:?set QV_BOX=user@your-render-server}
cd ~/code/quant-video/remotion && rsync -a --delete src/ $B:/root/qv/remotion/src/
ssh $B "cd /root/qv/remotion && export PATH=/root/qv/node/bin:\$PATH && timeout 900 nice -n 19 npx tsc --noEmit -p . > /root/qv/st/tsc_evcoin.txt 2>&1; grep 'src/videos/evcoin/' /root/qv/st/tsc_evcoin.txt; echo \"evcoin errors: \$(grep -c 'src/videos/evcoin/' /root/qv/st/tsc_evcoin.txt) | other errors: \$(grep 'error TS' /root/qv/st/tsc_evcoin.txt | grep -vc 'src/videos/evcoin/')\""
