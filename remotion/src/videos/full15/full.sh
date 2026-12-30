#!/bin/bash
# full.sh stills <out_dir> [frames...]   contact sheets (32 per sheet) of those frames at 30 fps; without frames: two per scene
# full.sh render                        starts the whole render on the box, detached (bring it back with fin.sh)
set -euo pipefail
H="$(cd "$(dirname "$0")" && pwd)"; source "$H/video.env"        # per video: video.env
HASH() { cat "$H/Scenes.tsx" "$H/tl.json" "$H/data.json" "$H/kit7.tsx" "$H/../gate.py" "$H/../brands.json" | { command -v md5 >/dev/null && md5 -q || md5sum | cut -d' ' -f1; }; }
F=full$N; B=${QV_BOX:?set QV_BOX, see env.example}; W=/root/qv/qhn7b; R=/root/qv/v$N; cd "$H/../../.."
# GATE (user, 2026-12-29): a company or AI that is named shows its real logo, and no screen is saturated. render refuses without it.
if [ "$1" = render ]; then [ "$(cat "$H/gate.ok" 2>/dev/null)" = "$(HASH)" ] || { echo "GATE: run 'full.sh stills <dir>' (no frames) and get logos and density to PASS before render"; exit 1; }; fi
LOGOS=0; python3 src/videos/gate.py logos $F || LOGOS=1
rsync -a src/videos/mini src/videos/full1 src/videos/$F src/videos/astra2 src/videos/gate.py $B:$W/rm/src/videos/
rsync -a public/logos $B:$W/pub/
rsync -a public/ev/v${N}_* $B:$W/pub/ev/
BUILD="export PATH=/root/qv/node/bin:\$PATH; cd $W/rm; { nice -n 10 npx tsc --noEmit -p . 2>&1 | grep -E '$F/' && echo 'TYPE ERRORS in $F' || echo 'types: no errors in $F'; }; rm -rf $R/bundleF; nice -n 10 npx remotion bundle src/videos/$F/Full.tsx --out-dir=$R/bundleF --public-dir=$W/pub --log=error 2>&1 | grep -iE 'error|cannot' || true"
ssh $B "mkdir -p $R"
D=$(python3 -c "import json;print(json.load(open('$H/tl.json'))['D'])")
if [ "$1" = stills ]; then O="$2"; shift 2; mkdir -p "$O"; rm -f "$O"/sheet*.jpg "$O"/flag.jpg "$H/gate.ok"
  ALL=0; [ $# -eq 0 ] && ALL=1
  if [ $# -eq 0 ]; then set -- $(python3 -c "import json;print(*[int(s['a']+(s['z']-s['a'])*q) for s in json.load(open('$H/tl.json'))['sc'] for q in (.45,.92)])"); fi
  J=""; for i in "$@"; do J="$J Full:$((i*4))"; done
  # one detached job on the box (a dropped connection does not kill it), then poll it
  { echo '/root/qv/cap.sh $$;'; echo "echo \$\$ > $R/st.pid"; echo "$BUILD"
    echo "rm -rf $R/stf; mkdir -p $R/stf; cd $W/rm"
    echo "echo $J | tr ' ' '\n' | nice -n 10 xargs -n 40 node src/estilo2/stills.mjs $R/bundleF $R/stf"
    echo "A=($J); n=0; rm -f $R/sheet*.jpg; while [ \$((n*32)) -lt \${#A[@]} ]; do nice -n 10 /root/qv/yt/bin/python src/estilo2/sheet3.py $R/stf $R/sheet\$(printf %02d \$n).jpg 4 480 \${A[@]:\$((n*32)):32}; n=\$((n+1)); done"
    echo "/root/qv/yt/bin/python src/videos/gate.py density $R/flag.jpg $R/stf/*.jpg > $R/density.txt; echo \$? > $R/density.rc"
    echo "touch $R/st.done"; } | ssh $B "cat > $R/st.sh"
  ssh $B "cd $R; rm -f st.done st.pid flag.jpg density.rc density.txt; setsid nohup bash st.sh > st.log 2>&1 < /dev/null & echo started"
  while :; do sleep 40; S=$(ssh -o ConnectTimeout=20 $B "if [ -f $R/st.done ]; then echo done; elif kill -0 \$(cat $R/st.pid) 2>/dev/null; then echo run; else echo dead; fi" || echo net); case "$S" in done|dead) break;; esac; done
  ssh $B "cat $R/st.log"; [ "$S" = done ] || { echo "stills job died"; exit 1; }
  scp -q "$B:$R/sheet*.jpg" "$O/"; scp -q $B:$R/flag.jpg "$O/" 2>/dev/null || true; ls "$O"
  ssh $B "cat $R/density.txt"
  if [ $ALL = 1 ] && [ $LOGOS = 0 ] && [ "$(ssh $B "cat $R/density.rc")" = 0 ]; then HASH > "$H/gate.ok"; echo "GATE: PASS"; else echo "GATE: NOT PASSED (logos=$LOGOS, all scenes=$ALL)"; fi
else { echo '/root/qv/cap.sh $$;'; echo "$BUILD"; } | ssh -o ServerAliveInterval=30 $B "bash -s"
  ssh $B "cd $R; cat > rf$N.sh" <<X2
export PATH=/root/qv/node/bin:\$PATH; cd $W/rm; T=$((D*4)); H=$((D/4*4)); rm -f $R/full.done
exec 9>/root/qv/render.lock; flock 9; for p in 0 1 2 3; do s=\$((p*H)); e=\$((p==3?T-1:s+H-1)); nice -n 0 npx remotion render $R/bundleF Full $R/full\$p.mp4 --frames=\$s-\$e --muted --crf=12 --concurrency=2 --timeout=120000 --log=error & done; wait
(for p in 0 1 2 3; do echo file $R/full\$p.mp4; done) > $R/full.txt
nice -n 0 ffmpeg -loglevel error -y -f concat -safe 0 -i $R/full.txt -vf "tmix=frames=4:weights='1 1 1 1',select='eq(mod(n,4),3)',setpts=N/(30*TB)" -r 30 -c:v libx264 -crf 15 -preset medium -pix_fmt yuv420p $R/full.mp4 && ffprobe -v error -show_entries stream=nb_frames,duration -of csv=p=0 $R/full.mp4 > $R/full.done
X2
ssh -o ServerAliveInterval=30 -o ServerAliveCountMax=20 $B "/root/qv/cap.sh \$\$; cd $R; setsid nohup bash rf$N.sh > rf.log 2>&1 < /dev/null & echo started"; fi
