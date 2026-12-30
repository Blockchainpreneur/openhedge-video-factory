#!/bin/bash
# renders, mixes, joins, checks and brings back the one-minute test: finish.sh <name>
set -euo pipefail
B=${QV_BOX:?set QV_BOX}; M=~/code/quant-video/queue/items/qhn71X0E5tI/mini; cd ~/code/quant-video/remotion/src/videos/mini
scp -q $M/mix.py seda.json $B:/root/qv/qhn7b/mini/; ssh $B 'cd /root/qv/qhn7b/mini && nice /root/qv/yt/bin/python mix.py' & ./seda.sh render; wait
ssh $B "cd /root/qv/qhn7b; ffmpeg -loglevel error -y -i seda.mp4 -i mini/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -movflags +faststart -shortest $1.mp4; md5sum $1.mp4; (ffmpeg -hide_banner -nostats -i $1.mp4 -vn -af ebur128=peak=true -f null - 2>&1 | grep -E 'I:|Peak:' | tail -2) & (ffmpeg -hide_banner -nostats -i seda.mp4 -vf scale=960:-2,freezedetect=n=0.0003:d=0.8 -f null - 2>&1 | grep -oE 'freeze_(start|duration): [0-9.]+') & (ffmpeg -loglevel error -y -i seda.mp4 -vf \"select=not(mod(n\\,30)),scale=480:-2,tile=8x8\" -frames:v 1 mS2.jpg) & wait"
scp -q $B:/root/qv/qhn7b/$1.mp4 $M/; scp -q $B:/root/qv/qhn7b/mS2.jpg /private/tmp/claude-501/s/756950846031/scratchpad/; md5 -q $M/$1.mp4
