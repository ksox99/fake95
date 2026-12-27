#!/bin/sh
# Starts Porthole 95. Uses the built program if there is one, then Electron, then your browser.
cd "$(dirname "$(readlink -f "$0")")" || exit 1

built=dist/Porthole95-linux-x64/Porthole95
electron=node_modules/electron/dist/electron

if [ -x "$built" ]; then "$built" "$@" && exit 0; fi

if [ ! -x "$electron" ] && command -v npm >/dev/null 2>&1; then
  echo "First run: fetching the parts for the full-screen window. This happens once."
  npm install --no-fund --no-audit
fi
if [ -x "$electron" ]; then "$electron" . "$@" && exit 0; fi

echo "Opening in your browser instead. Press F11 there for full screen."
xdg-open index.html
