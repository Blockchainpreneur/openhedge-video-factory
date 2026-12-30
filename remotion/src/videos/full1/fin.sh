#!/bin/bash
# fin.sh <name>: waits for the render, joins picture and mix, checks, brings it back
set -euo pipefail
B=${QV_BOX:?set QV_BOX}; O=~/code/quant-video/queue/items/qhn71X0E5tI/v3
ssh -o ServerAliveInterval=30 $B 'cd /root/qv/qhn7b; while [ ! -s full.done ]; do pgrep -f "bash [r]f.sh" >/dev/null || { cat rf.log; echo RENDER DIED; exit 1; }; sleep 5; done; cat rf.log full.done'
ssh $B "cd /root/qv/qhn7b; ffmpeg -loglevel error -y -i full.mp4 -i full/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -movflags +faststart -shortest $1.mp4; md5sum $1.mp4; ls -la $1.mp4; (ffmpeg -hide_banner -nostats -i $1.mp4 -vn -af ebur128=peak=true -f null - 2>&1 | grep -E 'I:|Peak:' | tail -2) & (ffmpeg -hide_banner -nostats -i full.mp4 -vf scale=640:-2,freezedetect=n=0.0003:d=0.8 -f null - 2>&1 | grep -oE 'freeze_(start|duration): [0-9.]+' | paste - -) & (ffmpeg -loglevel error -y -i full.mp4 -vf \"select=not(mod(n\\,57)),scale=320:-2,tile=15x20\" -frames:v 1 mF2.jpg) & wait"
scp -q $B:/root/qv/qhn7b/$1.mp4 $O/; scp -q $B:/root/qv/qhn7b/mF2.jpg /private/tmp/claude-501/s/756950846031/scratchpad/; md5 -q $O/$1.mp4
