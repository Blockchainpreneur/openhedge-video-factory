#!/bin/bash
# setup.sh: run from your computer once, and again when the repo changes. Builds the render server ($QV_BOX, Ubuntu, ssh as root).
set -euo pipefail
cd "$(dirname "$0")/.."
: "${QV_BOX:?set QV_BOX: cp .env.example .env, fill it in, then: source .env}"
ssh "$QV_BOX" "mkdir -p /root/qv/_setup; command -v rsync >/dev/null || (apt-get update -q && apt-get install -y -q rsync)"
rsync -a --relative remotion/package.json remotion/package-lock.json remotion/tsconfig.json remotion/src remotion/public assets server "$QV_BOX:/root/qv/_setup/"
ssh "$QV_BOX" "bash /root/qv/_setup/server/install.sh /root/qv/_setup"
