#!/bin/bash
cd "$(dirname "$0")"; python3 build.py; SP=/tmp/qv
one(){ "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --user-data-dir=$SP/ct$1 --window-size=1280,720 --screenshot=$PWD/$1.png file://$PWD/$1.html > $SP/ct$1.log 2>&1 & P=$!; for i in $(seq 60); do grep -q "bytes written" $SP/ct$1.log && break; sleep .5; done; kill $P 2>/dev/null; wait $P 2>/dev/null; }
for i in ${@:-a1 a2 a3 a4 a5 a6 b1 b2 b3 b4 b5 b6}; do one $i & done; wait; ls [ab]?.png | wc -l
