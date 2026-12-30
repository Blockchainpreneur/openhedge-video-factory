#!/bin/bash
# install.sh <bundle>: runs on the render server (setup.sh calls it). Safe to run again; it installs only what is missing.
set -euo pipefail
B="$1"; Q=/root/qv; W=$Q/qhn7b
mkdir -p $Q/estilo2/pub/{mus,snd,fonts,logos} $Q/estilo2/mus5 $Q/remotion $Q/node $Q/yt $W/rm/src $W/pub/{fonts,logos,ev}
command -v ffmpeg >/dev/null && command -v rsync >/dev/null && command -v xz >/dev/null && python3 -c "import ensurepip" 2>/dev/null || {
  apt-get update -q; apt-get install -y -q ffmpeg rsync curl xz-utils python3-venv libnss3 libatk-bridge2.0-0t64 libcups2t64 libgbm1 libasound2t64 libxkbcommon0 libxcomposite1 libxdamage1 libxrandr2 libpango-1.0-0 libcairo2; }
[ -x $Q/node/bin/node ] || curl -fsSL https://nodejs.org/dist/v20.19.0/node-v20.19.0-linux-x64.tar.xz | tar -xJ -C $Q/node --strip-components=1
[ -x $Q/yt/bin/python ] || python3 -m venv $Q/yt
$Q/yt/bin/python -c "import numpy, scipy, PIL, faster_whisper" 2>/dev/null || $Q/yt/bin/pip install -q numpy==2.5.5 scipy==1.18.1 pillow==13.0.0 faster-whisper==1.2.1
cp $B/remotion/package.json $B/remotion/package-lock.json $Q/remotion/
[ -d $Q/remotion/node_modules/remotion ] || (cd $Q/remotion && PATH=$Q/node/bin:$PATH npm ci)
[ -e $W/rm/node_modules ] || ln -s $Q/remotion/node_modules $W/rm/node_modules
cp $B/remotion/package.json $B/remotion/tsconfig.json $W/rm/
rsync -a $B/remotion/src/ $W/rm/src/
rsync -a $B/remotion/public/ $W/pub/
rsync -a $B/remotion/public/fonts/ $Q/estilo2/pub/fonts/
rsync -a $B/remotion/public/logos/ $Q/estilo2/pub/logos/
rsync -a $B/assets/audio/mus/ $Q/estilo2/pub/mus/
rsync -a $B/assets/audio/snd/ $Q/estilo2/pub/snd/
cp $B/assets/audio/mus/cursor.wav $Q/estilo2/mus5/
cp $B/assets/audio/master.py $Q/estilo2/
[ -f $Q/cap.sh ] || cp $B/server/cap.sh $Q/cap.sh
chmod +x $Q/cap.sh
echo "render server ready in $Q"
