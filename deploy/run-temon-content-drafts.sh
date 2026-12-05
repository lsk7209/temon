#!/bin/sh
set -eu

# Read the image ID only; never inherit the production container's env or network.
image=$(docker inspect --type container --format '{{.Image}}' temon-production-web-1)
case "$image" in
  sha256:*) id=${image#sha256:} ;;
  *) echo 'Expected a local production image ID' >&2; exit 1 ;;
esac
case "$id" in
  ''|*[!0-9a-f]*) echo 'Invalid image ID' >&2; exit 1 ;;
esac
[ "${#id}" -eq 64 ] || { echo 'Invalid image ID length' >&2; exit 1; }

exec docker run --rm --pull never --network none \
  --user 1000:1000 --cap-drop ALL --security-opt no-new-privileges \
  --memory 256m --cpus 0.25 --pids-limit 32 --read-only --tmpfs /tmp:size=16m \
  --mount type=volume,src=temon-content-drafts,dst=/app/reports \
  "$image" node /app/scripts/improve-content-daemon.mjs
