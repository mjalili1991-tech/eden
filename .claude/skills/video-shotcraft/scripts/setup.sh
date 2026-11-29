#!/bin/sh
# Fetch or update the video-shotcraft library (Apache-2.0, github.com/Vincentwei1021/video-shotcraft)
# and print LIB=<path> on the last line. The library is ~100 MB, so it is not vendored in this repo.
#   VIDEO_SHOTCRAFT_HOME = where it lives (default ~/video-shotcraft)
set -e
REPO=https://github.com/Vincentwei1021/video-shotcraft.git
LIB=${VIDEO_SHOTCRAFT_HOME:-$HOME/video-shotcraft}
if [ -f "$LIB/SKILL.md" ] && [ -d "$LIB/.git" ]; then
  git -C "$LIB" pull --quiet --ff-only 2>/dev/null || echo "! could not update $LIB (offline?); using the local copy"
elif [ -e "$LIB" ] && [ -n "$(ls -A "$LIB" 2>/dev/null)" ]; then
  echo "✗ $LIB exists but is not video-shotcraft. Set VIDEO_SHOTCRAFT_HOME to another folder."; exit 1
else
  echo "↓ downloading video-shotcraft into $LIB (~100 MB)"
  git clone --quiet --depth 1 "$REPO" "$LIB"
fi
for t in node ffmpeg python3; do command -v $t >/dev/null || echo "missing system tool: $t"; done
echo "LIB=$(cd "$LIB" && pwd -P)"
