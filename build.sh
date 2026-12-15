#!/usr/bin/env bash
# Restore the narration or rebuild the film. See README.md for the requirements.
set -euo pipefail
cd "$(dirname "$0")"
case "${1:-}" in
  narration)
    # the narration as released: schanuel-exposition-narration.flac from the release assets
    "${PYTHON:-python3}" film/tools/narration_flac.py unpack "${2:-schanuel-exposition-narration.flac}" ;;
  film)
    (cd film && "${PYTHON:-python3}" tools/assemble.py) ;;
  *)
    echo "usage: ./build.sh narration [FLAC] | film" >&2
    exit 2 ;;
esac
