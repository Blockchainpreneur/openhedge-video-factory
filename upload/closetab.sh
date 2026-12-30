#!/bin/bash
# closes only the upload tab (tab.id), in the user's Chrome found by process id
PIDC=$(ps -axo pid,args | grep "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" | grep -v -e Helper -e grep -e headless -e remote-debugging -e user-data-dir | awk 'NR==1{print $1}')
osascript -l JavaScript - "$PIDC" "$(cat "$(dirname "$0")/tab.id")" <<'JS'
function run(a){const c=Application(parseInt(a[0]));for(const w of c.windows()){const i=w.tabs.id().findIndex(x=>String(x)===a[1]);if(i>=0){w.tabs[i].close();return "closed"}}return "no"}
JS
