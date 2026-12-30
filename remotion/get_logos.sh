#!/bin/bash
# Fetches the logos the gate asks for into public/logos (not stored in the repo: they are their owners' trademarks).
# Add any other name of src/videos/brands.json from its official press kit, and open each file before using it.
set -u
cd "$(dirname "$0")" && mkdir -p public/logos
get() { [ -f "public/logos/$2.svg" ] || curl -s -f -m 30 -o "public/logos/$2.svg" "$1" || echo "missing: $2"; }
AI=https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons
for n in claude anthropic openai grok xai gemini deepseek mistral qwen perplexity meta google nvidia microsoft; do get "$AI/$n.svg" "$n"; done
SI=https://cdn.jsdelivr.net/npm/simple-icons@latest/icons
for n in tradingview coinbase tesla robinhood github x reddit youtube apple binance bitcoin ethereum; do get "$SI/$n.svg" "$n"; done
