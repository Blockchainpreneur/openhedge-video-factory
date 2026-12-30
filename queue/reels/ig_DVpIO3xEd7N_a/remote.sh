#!/bin/bash
set -eo pipefail
exec > /root/qv/reels/ig_DVpIO3xEd7N_a/remote.log 2>&1
rm -f /root/qv/reels/ig_DVpIO3xEd7N_a/remote.done /root/qv/reels/ig_DVpIO3xEd7N_a/remote.fail
trap 'echo FAIL; touch /root/qv/reels/ig_DVpIO3xEd7N_a/remote.fail' ERR
export PATH=/root/qv/node/bin:$PATH
cd /root/qv/reels/rm
flock /root/qv/render.lock bash -c '
 set -eo pipefail
 timeout 900 nice -n 19 npx remotion bundle src/reels/index.ts --out-dir=out/bundle_ig_DVpIO3xEd7N_a --log=error
 timeout 2400 nice -n 19 npx remotion render out/bundle_ig_DVpIO3xEd7N_a ReelSplit /root/qv/reels/ig_DVpIO3xEd7N_a/video.mp4 --props=/root/qv/reels/ig_DVpIO3xEd7N_a/props.json --muted --crf=16 --concurrency=2 --log=error
 rm -rf out/bundle_ig_DVpIO3xEd7N_a'
cd /root/qv/reels/ig_DVpIO3xEd7N_a
# voice padded to the full reel: sound.py's sidechain duck ends with its key input, which would cut the music tail
nice -n 19 ffmpeg -loglevel error -y -i 01_reel.wav -af "adelay=300|300,apad=whole_dur=14.219" -c:a aac -b:a 192k voice.m4a
nice -n 19 bash mix.sh
# two-pass loudnorm (single pass undershoots on 15 s clips): measure, then apply linear gain to -14 LUFS / -1.5 dBTP
nice -n 19 ffmpeg -nostats -hide_banner -i mix.m4a -af "acompressor=threshold=-14dB:ratio=3:attack=5:release=80,loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json" -f null - 2> ln.txt
LN=$(python3 ln.py ln.txt)
nice -n 19 ffmpeg -loglevel error -y -i video.mp4 -i mix.m4a -map 0:v -map 1:a -c:v libx264 -profile:v high -level 4.0 -pix_fmt yuv420p -r 30 -crf 18 -preset slow \
  -af "acompressor=threshold=-14dB:ratio=3:attack=5:release=80,loudnorm=I=-14:TP=-1.5:LRA=11:$LN:linear=true,aresample=48000" -c:a aac -b:a 192k -ar 48000 -movflags +faststart -t 14.219 final.mp4
nice -n 19 ffmpeg -loglevel error -y -ss 2.6 -i final.mp4 -frames:v 1 -q:v 2 cover.jpg
touch /root/qv/reels/ig_DVpIO3xEd7N_a/remote.done; echo DONE
