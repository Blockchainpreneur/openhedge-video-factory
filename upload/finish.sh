#!/bin/bash
# After pub2 reports ready: finish upload -> fix title/desc/tags -> save -> verify thumb -> publish draft -> verify Público.
# Usage: finish.sh <key> <title-regex>
K=$1; RX=$2; cd "$(dirname "$0")"
CH="https://studio.youtube.com/channel/UCmiI93mZ8_LCQPKCaNeoS8Q/videos/upload"
./tjs.sh 'document.querySelector("#done-button").click();"clicked"'; sleep 15
ID=$(./tjs.sh '[...document.querySelectorAll("a")].map(a=>a.href).filter(h=>/youtu\.be/.test(h))[0]||""' | sed 's#.*youtu.be/##'); echo "ID=$ID"; [ -n "$ID" ] || { echo NOID; exit 1; }
./tjs.sh 'document.querySelector("#primary-action-button")?.click();document.querySelector("ytcp-video-share-dialog #close-button")?.click();"ok"' >/dev/null; sleep 3
./tjs.sh "location.href=\"https://studio.youtube.com/video/$ID/edit\";\"nav\"" >/dev/null; sleep 25
./tjs.sh "$(sed "s/__KEY__/$K/" fix3.js)" >/dev/null; for i in $(seq 1 30); do r=$(./tjs.sh 'JSON.stringify(window.__st)'); case "$r" in *'"ready":true'*|*'"err"'*) break;; esac; sleep 2; done; echo "fix $r"
./tjs.sh 'document.querySelector("#save").click();"saved"'; sleep 12; ./tjs.sh 'location.reload();"r"' >/dev/null; sleep 30
./tjs.sh 'JSON.stringify({t:document.querySelector("#title-textarea #textbox")?.innerText,d:document.querySelector("#description-textarea #textbox")?.innerText?.length})'
./thumbcheck.sh $ID $K 2>/dev/null
./tjs.sh "location.href=\"$CH\";\"nav\"" >/dev/null; sleep 25
c=$(./tjs.sh "(()=>{const r=[...document.querySelectorAll('ytcp-video-row')].find(r=>/$RX/.test(r.innerText)); if(!r) return 'norow'; const b=r.querySelector('ytcp-button.edit-draft-button button'); if(!b) return 'nodraft'; b.click(); return 'c'})()"); echo "draft $c"
if [ "$c" = c ]; then
  for i in $(seq 1 20); do n=$(./tjs.sh '!!document.querySelector("ytcp-uploads-dialog #next-button")'); [ "$n" = true ] && break; sleep 2; done; sleep 4
  ./tjs.sh '(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)); for(let i=0;i<3;i++){document.querySelector("#next-button").click(); await sl(2500);} const p=document.querySelector("tp-yt-paper-radio-button[name=PUBLIC]"); p.click(); await sl(1500); window.__pub=p.getAttribute("aria-checked"); return "ok"})()' >/dev/null; sleep 10
  echo "public=$(./tjs.sh 'String(window.__pub)')"
  ./tjs.sh 'document.querySelector("#done-button").click();"done"' >/dev/null; sleep 18
  ./tjs.sh 'document.querySelector("ytcp-video-share-dialog #close-button")?.click();document.querySelector("#primary-action-button")?.click();"x"' >/dev/null; sleep 3
  ./tjs.sh "location.href=\"$CH\";\"nav\"" >/dev/null; sleep 30
fi
./tjs.sh '[...document.querySelectorAll("ytcp-video-row")].slice(0,2).map(r=>r.innerText.replace(/\s+/g," ").slice(0,50)+" / "+(r.querySelector(".tablecell-visibility")?.innerText||"").replace(/\s+/g," ")).join("\n")'
curl -s "https://www.youtube.com/oembed?url=https://youtu.be/$ID&format=json" | head -c 100; echo
