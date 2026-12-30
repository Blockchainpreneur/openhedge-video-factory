#!/bin/bash
# Run JS in the upload tab (id in tab.id) of the user's Chrome. Usage: tjs.sh 'code'
# 2026-12-25: talks to the user's Chrome by process id, so another Chrome instance can never answer instead
TID=$(cat "$(dirname "$0")/tab.id")
PIDC=$(ps -axo pid,args | grep "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" | grep -v -e Helper -e grep -e headless -e remote-debugging -e user-data-dir | awk 'NR==1{print $1}')
[ -n "$PIDC" ] || { echo "NO CHROME"; exit 1; }
one(){ osascript -l JavaScript - "$PIDC" "$TID" "$1" <<'JS'
function run(a){const c=Application(parseInt(a[0]));for(const w of c.windows()){const ids=w.tabs.id();const i=ids.findIndex(x=>String(x)===a[1]);if(i>=0){const r=w.tabs[i].execute({javascript:a[2]});return r===null||r===undefined?"missing value":String(r)}}return "NO TAB"}
JS
}
for _ in 1 2 3 4 5; do r=$(one "$1" 2>&1); case "$r" in "NO TAB"|*"rror"*"-600"*|*"-609"*|*"-1719"*) sleep 1.5;; *) echo "$r"; exit 0;; esac; done; echo "$r"; exit 1
