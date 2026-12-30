#!/bin/bash
# Usage: thumbcheck.sh <videoId> <key> [check]  (3rd arg "check" = re-verify only, NOT logged as an upload)  — run while the upload tab (tab.id) is on /video/<id>/edit.
# Verifies the CUSTOM thumbnail is live (mqdefault URL carries v=) and logs every upload attempt.
id=$1; key=$2; D=$(dirname "$0")
u=$("$D/tjs.sh" "[...document.querySelectorAll('img')].map(i=>i.src).find(s=>/$id\/mqdefault/.test(s))||''")
ok=no; echo "$u" | grep -q '[?&]v=' && ok=yes
[ "$3" = "check" ] || echo "{\"t\":\"$(date -u +%FT%TZ)\",\"id\":\"$id\",\"key\":\"$key\",\"custom\":\"$ok\"}" >> "$D/thumb_log.jsonl"
echo "custom_thumb=$ok"
n=$(python3 -c "import json,datetime as d;t=d.datetime.utcnow()-d.timedelta(hours=24);print(sum(1 for l in open('$D/thumb_log.jsonl') if d.datetime.strptime(json.loads(l)['t'],'%Y-%m-%dT%H:%M:%SZ')>t))")
echo "thumb uploads logged in last 24h: $n (keep <= 6)"
