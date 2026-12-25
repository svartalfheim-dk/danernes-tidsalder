#!/bin/bash
# Render kun kameraet. Kør fra projektroden.
set -eu
export UD=${UD:-$(mktemp -d)}
if [ ! -f "$UD/bro80.png" ]; then
    blender --background --factory-startup --disable-autoexec --threads 10 --python-exit-code 1 --python riget/intro/kamera.py
fi
for i in {0..8}; do
    ffmpeg -y -v error -start_number "$((i*9))" -i "$UD/bro%02d.png" -vf "format=rgba,tile=3x3" -frames:v 1 -quality 83 "riget/intro/bro$i.webp"
done
