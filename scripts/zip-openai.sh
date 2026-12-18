#!/usr/bin/env sh
# Builds linkwoven-openai.zip for platform.openai.com/plugins: plugin.json at the ZIP root.
set -eu
cd "$(dirname "$0")/../openai"
rm -f ../linkwoven-openai.zip
zip -qr ../linkwoven-openai.zip plugin.json mcp.json skills assets
echo "Wrote linkwoven-openai.zip"
