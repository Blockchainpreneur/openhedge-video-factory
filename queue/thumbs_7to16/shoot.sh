#!/bin/bash
cd "$(dirname "$0")"; python3 build.py; SP=/tmp/qv
one(){ "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --user-data-dir=$SP/ct$1 --window-size=1280,720 --screenshot=$PWD/$1.png file://$PWD/$1.html > $SP/ct$1.log 2>&1 & P=$!; for i in $(seq 60); do grep -q "bytes written" $SP/ct$1.log && break; sleep .5; done; kill $P 2>/dev/null; wait $P 2>/dev/null; }
n=0; for i in ${@:-7_1 7_2 7_3 7_4 7_5 7_6 8_1 8_2 8_3 8_4 8_5 8_6 9_1 9_2 9_3 9_4 9_5 9_6}; do one $i & n=$((n+1)); [ $((n%4)) = 0 ] && wait; done; wait; ls *_?.png | wc -l
