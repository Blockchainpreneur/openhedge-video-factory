#!/bin/bash
# AISYSTEM-only stills on the box. Usage: box_still_aisystem.sh <who> <comp> <act> <frames...>
# DISK: the box is near its floor, so ALL aisystem agents share ONE bundle (out/bundle_aisystem) behind flock /root/qv/aisystem_st.lock (serialized; waits its turn).
# Syncs src/ + public/ to the box, re-bundles (nice 19, timeouts), renders stills into /root/qv/st/aisystem_<who>, copies PNGs to the scratchpad/<who>.
set -euo pipefail
ME=$1; COMP=$2; ACT=$3; shift 3
B=${QV_BOX:?set QV_BOX=user@your-render-server}; L=/tmp/qv/$ME; mkdir -p $L; rm -f $L/*.png
cd ~/code/quant-video/remotion
rsync -a --delete src/ $B:/root/qv/remotion/src/
rsync -a --exclude "gpt3/raw" public/ $B:/root/qv/remotion/public/
ssh $B "flock /root/qv/aisystem_st.lock bash -c 'cd /root/qv/remotion && export PATH=/root/qv/node/bin:\$PATH && H=\$(cd src && find . -type f -print0 | sort -z | xargs -0 md5sum | md5sum | cut -c1-32) && if [ \"\$H\" != \"\$(cat out/bundle_aisystem/.srchash 2>/dev/null)\" ]; then rm -rf out/bundle_aisystem && timeout 900 nice -n 19 npx remotion bundle src/index.ts --out-dir=out/bundle_aisystem --log=error && echo \$H > out/bundle_aisystem/.srchash; else echo bundle reused; fi && mkdir -p /root/qv/st/aisystem_$ME && rm -f /root/qv/st/aisystem_$ME/*.png && for f in $*; do timeout 240 nice -n 19 npx remotion still out/bundle_aisystem $COMP /root/qv/st/aisystem_$ME/s\$f.png --props=\"{\\\"only\\\":\\\"$ACT\\\"}\" --frame=\$f --log=error; done'"
scp -q "$B:/root/qv/st/aisystem_$ME/*.png" $L/ && ls $L/*.png
