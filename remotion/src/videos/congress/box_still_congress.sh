#!/bin/bash
# CONGRESS-only stills on the box. Usage: box_still_congress.sh <who> <comp> <act> <frames...>
# DISK: the box is near its floor, so ALL poly agents share ONE bundle (out/bundle_congress) behind flock /root/qv/congress_st.lock (serialized; waits its turn).
# Syncs src/ + public/ to the box, re-bundles (nice 19, timeouts), renders stills into /root/qv/st/congress_<who>, copies PNGs to the scratchpad/<who>.
set -euo pipefail
ME=$1; COMP=$2; ACT=$3; shift 3
B=${QV_BOX:?set QV_BOX=user@your-render-server}; L=/tmp/qv/$ME; mkdir -p $L; rm -f $L/*.png
cd ~/code/quant-video/remotion
rsync -a --delete src/ $B:/root/qv/remotion/src/
rsync -a --exclude "gpt3/raw" public/ $B:/root/qv/remotion/public/
ssh $B "flock /root/qv/congress_st.lock bash -c 'cd /root/qv/remotion && export PATH=/root/qv/node/bin:\$PATH && rm -rf out/bundle_congress && timeout 900 nice -n 19 npx remotion bundle src/index.ts --out-dir=out/bundle_congress --log=error && mkdir -p /root/qv/st/congress_$ME && rm -f /root/qv/st/congress_$ME/*.png && for f in $*; do timeout 240 nice -n 19 npx remotion still out/bundle_congress $COMP /root/qv/st/congress_$ME/s\$f.png --props=\"{\\\"only\\\":\\\"$ACT\\\"}\" --frame=\$f --log=error; done'"
scp -q "$B:/root/qv/st/congress_$ME/*.png" $L/ && ls $L/*.png
