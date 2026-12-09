#!/bin/bash
# losse beelden renderen om te controleren: ./stills.sh WortelNSom 150 900 ...
COMP=$1; shift
for f in "$@"; do npx remotion still src/index.js $COMP out/${COMP}_f$f.png --frame=$f --browser-executable=/opt/pw-browsers/chromium_headless_shell --log=error >/dev/null 2>&1 || echo "fout bij $f"; done
