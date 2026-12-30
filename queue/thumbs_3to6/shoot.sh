#!/bin/bash
cd "$(dirname "$0")"; python3 build.py; SP=/tmp/qv
one(){ "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --user-data-dir=$SP/ct$1 --window-size=1280,720 --screenshot=$PWD/$1.png file://$PWD/$1.html > $SP/ct$1.log 2>&1 & P=$!; for i in $(seq 60); do grep -q "bytes written" $SP/ct$1.log && break; sleep .5; done; kill $P 2>/dev/null; wait $P 2>/dev/null; }
n=0; for i in ${@:-c1 c2 c3 c4 c5 c6 d1 d2 d3 d4 d5 d6 e1 e2 e3 e4 e5 e6 f1 f2 f3 f4 f5 f6}; do one $i & n=$((n+1)); [ $((n%6)) = 0 ] && wait; done; wait; ls [c-f]?.png | wc -l
