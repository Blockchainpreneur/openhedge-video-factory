#!/bin/bash
# Usage: sched_upload.sh <key> "<D mmm 2026>" <slotIdx(h*4+min/15)>   Uploads in a hidden tab and SCHEDULES (never public now). Then fix3+save+thumbcheck+list check.
K=$1; DAY=$2; IDX=$3; cd "$(dirname "$0")"
# 2026-12-27: by process id (same filter as tjs.sh): a test Chrome of another session answered "tell application" and had no tabs
PIDC=$(ps -axo pid,args | grep "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" | grep -v -e Helper -e grep -e headless -e remote-debugging -e user-data-dir | awk 'NR==1{print $1}'); [ -n "$PIDC" ] || { echo 'NO CHROME'; exit 1; }
TID=""; for _ in $(seq 1 40); do TID=$(osascript -l JavaScript - "$PIDC" 2>/dev/null <<'JS'
function run(a){const c=Application(parseInt(a[0]));const w=c.windows[0];if(w.tabs.length<3)return "";const ai=w.activeTabIndex();w.tabs.push(c.Tab({url:"https://studio.youtube.com/channel/UCmiI93mZ8_LCQPKCaNeoS8Q/videos/upload"}));const id=w.tabs[w.tabs.length-1].id();w.activeTabIndex=ai;return String(id)}
JS
); [ -n "$TID" ] && break; sleep 1.5; done; [ -n "$TID" ] || { echo 'NO CHROME'; exit 1; }; echo $TID > tab.id; sleep 30
./tjs.sh "$(cat lib.js); 1" >/dev/null; ./tjs.sh "$(cat chunk.js)" >/dev/null; ./tjs.sh "$(sed "s/__KEY__/$K/" pub2.js)"
for i in $(seq 1 80); do r=$(./tjs.sh 'JSON.stringify(window.__st)'); case "$r" in *'"ready":true'*|*'"err"'*) break;; esac; sleep 10; done; echo "$r" | cut -c1-400
case "$r" in *'"ready":true'*) ;; *) echo FAIL; exit 1;; esac
# 2026-12-28: video 12 was confirmed while still uploading and was never created: wait until the upload is over before the schedule button
ST='(document.body.innerText.match(/(Subiendo|Subida completa|Procesando|Comprobando|Comprobaciones completadas|[Ll]ímite)[^\n]*/g)||[]).slice(0,4).join(" ; ")'
for i in $(seq 1 180); do P=$(./tjs.sh "$ST"); case "$P" in *Subiendo*) sleep 10;; *) break;; esac; done; echo "UPLOAD: $P"
H=$((IDX/4)); HM="$((H%12==0?12:H%12)):$(printf %02d $((IDX%4*15)))"; AP=$([ $H -lt 12 ] && echo a || echo p)
# 2026-12-25: worked for video 6 (insp-style open of the section, then setdate.js)
./tjs.sh '(()=>{const e=document.querySelector("#datepicker-trigger"); if(!(e&&e.getClientRects().length)) document.querySelector("#second-container-expand-button").click(); return "open"})()' >/dev/null; sleep 3; ./tjs.sh 'document.querySelector("#datepicker-trigger").click();"dp"' >/dev/null; sleep 3
./tjs.sh "$(sed "s/__DAY__/$DAY/;s/__TIME__/$HM$AP.m./" setdate.js)" >/dev/null; for i in $(seq 1 40); do [ "$(./tjs.sh 'typeof window.__sch')" = string ] && break; sleep 10; done
SC=$(./tjs.sh 'document.querySelector("#datepicker-trigger").innerText.trim()+" "+document.querySelector("#time-of-day-container input").value+" | "+document.querySelector("#done-button").innerText'); echo "SCHEDULE: $SC"
# 2026-12-24: without this check video 4 went public at once. Never press the button unless it says Programar and shows the day
case "$SC" in *"$DAY"*" $HM"*"$AP"*m*Programar*) ;; *) echo "NOT SCHEDULED: stopped before publishing, left as a draft"; exit 1;; esac
[ -n "${CHECK_ONLY:-}" ] && { echo "CHECK ONLY: dialog left open"; exit 0; }
./tjs.sh 'document.querySelector("#done-button").click();"clicked"'; ID=""
for i in $(seq 1 30); do sleep 10; ID=$(./tjs.sh '[...document.querySelectorAll("a")].map(a=>a.href).filter(h=>/youtu\.be/.test(h))[0]||""' | sed 's#.*youtu.be/##'); [ -n "$ID" ] && break; done; echo "ID=$ID | $(./tjs.sh "$ST")"; [ -n "$ID" ] || exit 1
for i in $(seq 1 180); do case "$(./tjs.sh "$ST")" in *Subiendo*) sleep 10;; *) break;; esac; done
./tjs.sh 'document.querySelector("#primary-action-button")?.click();document.querySelector("ytcp-video-share-dialog #close-button")?.click();"ok"' >/dev/null; sleep 3
./tjs.sh "location.href=\"https://studio.youtube.com/video/$ID/edit\";\"nav\"" >/dev/null; sleep 25
# 2026-12-27: the tab was paused mid-save and video 9 stayed as "q9 v1" with no description: read back after reload and retry
WANT=$(python3 -c "import json;print(next(e['title'] for e in json.load(open('meta.json')) if e['key']=='$K'))")
OK=; for try in 1 2 3; do
./tjs.sh "$(sed "s/__KEY__/$K/" fix3.js)" >/dev/null; for i in $(seq 1 80); do r=$(./tjs.sh 'JSON.stringify(window.__st)'); case "$r" in *'"ready":true'*|*'"err"'*) break;; esac; sleep 5; done; echo "fix $r" | cut -c1-200
./tjs.sh 'document.querySelector("#save").click();"saved"'; sleep 20; ./tjs.sh 'location.reload();"r"' >/dev/null; sleep 40
GOT=$(./tjs.sh 'document.querySelector("#title-textarea #textbox")?.innerText+"|"+(document.querySelector("#description-textarea #textbox")?.innerText?.length>500)'); echo "READ BACK: $GOT"
[ "$GOT" = "$WANT|true" ] && { OK=1; break; }; done
[ -n "$OK" ] || { echo "METADATA NOT SAVED on $ID: fix by hand before it goes public"; exit 1; }
./thumbcheck.sh $ID $K 2>/dev/null
./tjs.sh 'location.href="https://studio.youtube.com/channel/UCmiI93mZ8_LCQPKCaNeoS8Q/videos/upload";"n"' >/dev/null; sleep 25
./tjs.sh '[...document.querySelectorAll("ytcp-video-row")].slice(0,1).map(r=>(r.querySelector(".tablecell-visibility")?.innerText+" / "+r.querySelector(".tablecell-date")?.innerText).replace(/\s+/g," ")).join("")'
osascript -l JavaScript - "$PIDC" "$TID" <<'JS'
function run(a){const c=Application(parseInt(a[0]));for(const w of c.windows()){const i=w.tabs.id().findIndex(x=>String(x)===a[1]);if(i>=0){w.tabs[i].close();return "closed"}}return "no tab"}
JS
echo "DONE $ID"
