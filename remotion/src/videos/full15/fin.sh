#!/bin/bash
# fin.sh <name>: waits for the render, joins picture and mix, checks, brings it back to the item folder
set -euo pipefail
H="$(cd "$(dirname "$0")" && pwd)"; source "$H/video.env"        # per video: video.env
B=${QV_BOX:?set QV_BOX, see env.example}; R=/root/qv/v$N; O="$H/../../../../queue/items/$ID/$V"
# short checks every 3 min instead of one long connection (it survives a dropped network)
while :; do s=$(ssh -o ConnectTimeout=20 $B "cd $R; if [ -s full.done ]; then echo DONE; elif pgrep -f 'bash [r]f$N.sh' >/dev/null; then echo RUN; else echo DIED; cat rf.log; fi" || echo NET); case "$s" in DONE*) break;; DIED*) echo "RENDER DIED $s"; exit 1;; esac; sleep 180; done; ssh $B "cd $R; cat rf.log full.done"
ssh -o ServerAliveInterval=30 $B "/root/qv/cap.sh \$\$; cd $R; ffmpeg -loglevel error -y -i full.mp4 -i full/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -movflags +faststart -shortest $1.mp4; md5sum $1.mp4; ls -la $1.mp4; (ffmpeg -hide_banner -nostats -i $1.mp4 -vn -af ebur128=peak=true -f null - 2>&1 | grep -E 'I:|Peak:' | tail -2) & (ffmpeg -hide_banner -nostats -i full.mp4 -vf scale=640:-2,freezedetect=n=0.0003:d=0.8 -f null - 2>&1 | grep -oE 'freeze_(start|duration): [0-9.]+' | paste - -) & (ffmpeg -loglevel error -y -i full.mp4 -vf \"select=not(mod(n\\,57)),scale=320:-2,tile=15x25\" -frames:v 1 overview.jpg) & wait"
scp -q $B:$R/$1.mp4 "$O/"; scp -q $B:$R/overview.jpg "$O/"; cksum "$O/$1.mp4"
