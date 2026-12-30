#!/bin/bash
# Runs on the box, detached. 720p is enough for the board. "x@y" = audio of comp x over the video of comp y (no re-render).
cd /root/qv/remotion; export PATH=/root/qv/node/bin:$PATH; R=/root/qv/estilo2; F=0
for c in "$@"; do S=$(date +%s)
  if [[ $c == *@* ]]; then a=${c%@*}; v=${c#*@}; npx remotion render $R/bundle $a $R/out/$a.wav --codec=wav --log=error && ffmpeg -loglevel error -y -i $R/out/$v.mp4 -i $R/out/$a.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k $R/out/$a.mp4 || F=1; c=$a
  else npx remotion render $R/bundle $c $R/out/$c.mp4 --scale=0.6666666666666666 --crf=17 --concurrency=6 --audio-bitrate=256k --log=error || F=1; fi
  [ -f $R/out/$c.mp4 ] && ffmpeg -loglevel error -y -ss 5 -i $R/out/$c.mp4 -frames:v 1 -q:v 3 $R/out/$c.jpg; echo "$c $(( $(date +%s) - S ))s"
done; echo fail=$F > $R/out/render.done
