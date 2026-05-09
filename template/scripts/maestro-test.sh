#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

# Mobile Maestro is a separate CLI (https://maestro.mobile.dev). The npm package
# named "maestro" is unrelated (AWS Step Functions) and must not be used here.
# npm scripts put node_modules/.bin first on PATH, so we resolve the real binary explicitly.
resolve_maestro() {
  if [[ -n "${MAESTRO_CLI:-}" && -x "${MAESTRO_CLI}" ]]; then
    printf '%s' "${MAESTRO_CLI}"
    return
  fi
  local home_bin="${HOME}/.maestro/bin/maestro"
  if [[ -x "$home_bin" ]]; then
    printf '%s' "$home_bin"
    return
  fi
  if command -v maestro >/dev/null 2>&1; then
    command -v maestro
    return
  fi
  echo "Mobile Maestro CLI not found. Install: https://docs.maestro.dev/getting-started/installing-maestro" >&2
  echo "Or set MAESTRO_CLI to the full path of the maestro executable." >&2
  exit 1
}

MAESTRO=$(resolve_maestro)

if [[ $# -eq 0 ]]; then
  exec "$MAESTRO" test .maestro/
fi

paths=()
for f in "$@"; do
  if [[ "$f" == /* || "$f" == ./* || "$f" == .maestro/* ]]; then
    paths+=("$f")
  else
    paths+=(".maestro/$f")
  fi
done
exec "$MAESTRO" test "${paths[@]}"
