#!/bin/sh
set -eu
root=$(CDPATH="" cd -- "$(dirname -- "$0")/.." && pwd)
fixture=$(mktemp -d)
trap 'rm -rf "$fixture"' EXIT HUP INT TERM
export DOCKER_TRACE="$fixture/docker.trace"
export FAKE_IMAGE="sha256:$(printf '%064d' 0)"
cat > "$fixture/docker" <<'FAKE_DOCKER'
#!/bin/sh
set -eu
case "$1" in
  inspect)
    [ "$#" -eq 6 ] && [ "$2" = "--type" ] && [ "$3" = "container" ] && [ "$4" = "--format" ] && [ "$5" = "{{.Image}}" ] && [ "$6" = "temon-production-web-1" ]
    printf '%s\n' "$FAKE_IMAGE" ;;
  run) printf '%s\n' "$@" > "$DOCKER_TRACE" ;;
  *) exit 1 ;;
esac
FAKE_DOCKER
chmod +x "$fixture/docker"
export PATH="$fixture:$PATH"
sh "$root/deploy/run-temon-content-drafts.sh"
grep -Fx -- "none" "$DOCKER_TRACE"
grep -Fx -- "--network" "$DOCKER_TRACE"
grep -Fx -- "--read-only" "$DOCKER_TRACE"
grep -Fx -- "1000:1000" "$DOCKER_TRACE"
grep -Fx -- "type=volume,src=temon-content-drafts,dst=/app/reports" "$DOCKER_TRACE"
grep -Fx -- "$FAKE_IMAGE" "$DOCKER_TRACE"
grep -Fx -- "/app/scripts/improve-content-daemon.mjs" "$DOCKER_TRACE"
if grep -Eq -- "^(--env|--env-file|--privileged|exec)$" "$DOCKER_TRACE"; then exit 1; fi
rm "$DOCKER_TRACE"
export FAKE_IMAGE="invalid-local-image"
if sh "$root/deploy/run-temon-content-drafts.sh" 2>/dev/null; then exit 1; fi
[ ! -e "$DOCKER_TRACE" ]
grep -Fx "ConditionPathExists=/opt/temon-production/content-drafts-enabled" "$root/deploy/temon-improve.service"
echo "PASS draft worker command: local image, no network, non-root, isolated volume and explicit opt-in"
