#!/bin/zsh

set -e

SCRIPT_DIR="${0:A:h}"
SITE_DIR="$SCRIPT_DIR/website"

cd "$SITE_DIR"

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js is required to run Cipherpath locally."
  echo "Install Node.js, then double-click this launcher again."
  read -r "?Press Enter to close."
  exit 1
fi

if [ ! -d node_modules ]; then
  echo "Preparing Cipherpath for first-time offline use..."
  npm ci
fi

echo "Building the latest local version..."
npm run build

echo "Opening Cipherpath at http://127.0.0.1:3001"
(sleep 2; open "http://127.0.0.1:3001") &

echo ""
echo "Cipherpath is running locally."
echo "Keep this window open while using the website."
echo "Press Control-C here when you want to stop it."
echo ""

npm run start -- --host 127.0.0.1 --port 3001
