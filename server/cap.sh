#!/bin/bash
# cap.sh <pid>...: optional CPU limit for the video work, for a server that also runs other things.
# No limit while CORES=0. Example: CORES=0.75 keeps those processes and their children under three quarters of one core.
CORES=0
[ "$CORES" = 0 ] && exit 0
G=/sys/fs/cgroup/qv; mkdir -p $G; echo "$(python3 -c "print(int($CORES*100000))") 100000" > $G/cpu.max; echo 10 > $G/cpu.weight
w(){ echo $1 > $G/cgroup.procs 2>/dev/null; for c in $(ps -o pid= --ppid $1); do w $c; done; }
for p in "$@"; do w $p; w $p; done
