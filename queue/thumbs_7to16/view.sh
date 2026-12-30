#!/bin/bash
cd "$(dirname "$0")"; SP=/tmp/qv; rm -f $SP/all.log
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --user-data-dir=$SP/ctall --window-size=1500,4000 --screenshot=$SP/all.png file://$PWD/index.html >$SP/all.log 2>&1 & P=$!
for i in $(seq 40); do grep -q "bytes written" $SP/all.log && break; sleep .5; done; kill $P 2>/dev/null; true
