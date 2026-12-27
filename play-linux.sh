#!/bin/sh
# Starts Porthole 95. The first time, it downloads the program (about 120 MB). Nothing else is needed.
cd "$(dirname "$(readlink -f "$0")")" || exit 1

name=Porthole95-linux-x64
url=https://github.com/ksox99/fake95/releases/download/latest/$name.tar.gz

run() {
  # some systems do not let ordinary programs build Chromium's sandbox; the game only opens its own files
  if [ "$(id -u)" = 0 ] || ! unshare -Ur true 2>/dev/null; then set -- "$@" --no-sandbox; fi
  "$@" && exit 0
}

[ -x ./Porthole95 ] && run ./Porthole95 "$@"

if [ ! -x "dist/$name/Porthole95" ] && [ "$(uname -m)" = x86_64 ]; then
  echo "First run: downloading Porthole 95. This happens once."
  mkdir -p dist/new
  if command -v curl >/dev/null 2>&1; then curl -fL --progress-bar -o dist/new/p.tar.gz "$url"; else wget -O dist/new/p.tar.gz "$url"; fi &&
    tar -xzf dist/new/p.tar.gz -C dist/new && rm -rf "dist/$name" && mv "dist/new/$name" dist/
  rm -rf dist/new
fi
[ -x "dist/$name/Porthole95" ] && run "dist/$name/Porthole95" "$@"

echo "Opening in your browser instead. Press F11 there for full screen."
xdg-open index.html
