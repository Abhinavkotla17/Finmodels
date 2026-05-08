#!/bin/bash

set -euo pipefail

APP_DIR="/Users/abhinaykotla/my-app"
DIST_DIR="$APP_DIR/dist"
PORT="4174"
PID_FILE="/tmp/finmodels-server.pid"
LOG_FILE="/tmp/finmodels-server.log"
URL="http://127.0.0.1:$PORT"
NODE_PREFIX="/opt/homebrew/bin:/usr/local/bin"

is_server_up() {
  /usr/bin/curl -fsS "$URL" >/dev/null 2>&1
}

show_error() {
  /usr/bin/osascript -e "display dialog \"$1\" buttons {\"OK\"} default button \"OK\" with icon stop"
}

needs_build() {
  if [[ ! -f "$DIST_DIR/index.html" ]]; then
    return 0
  fi

  for path in "$APP_DIR/src" "$APP_DIR/public" "$APP_DIR/index.html" "$APP_DIR/package.json" "$APP_DIR/vite.config.js"; do
    if [[ -e "$path" ]] && /usr/bin/find "$path" -newer "$DIST_DIR/index.html" -print -quit | /usr/bin/grep -q .; then
      return 0
    fi
  done

  return 1
}

ensure_build() {
  if ! needs_build; then
    return 0
  fi

  (
    cd "$APP_DIR"
    PATH="$NODE_PREFIX:$PATH" /opt/homebrew/bin/npm run build >>"$LOG_FILE" 2>&1
  ) || {
    show_error "FinModels could not rebuild the latest website files."
    exit 1
  }
}

start_server() {
  (
    cd "$DIST_DIR"
    /usr/bin/python3 -m http.server "$PORT" --bind 127.0.0.1 >>"$LOG_FILE" 2>&1
  ) &

  echo $! >"$PID_FILE"
}

ensure_build

if [[ -f "$PID_FILE" ]]; then
  EXISTING_PID="$(cat "$PID_FILE" 2>/dev/null || true)"
  if [[ -n "${EXISTING_PID:-}" ]] && /bin/kill -0 "$EXISTING_PID" 2>/dev/null; then
    if ! is_server_up; then
      /bin/kill "$EXISTING_PID" 2>/dev/null || true
      rm -f "$PID_FILE"
      start_server
    fi
  else
    rm -f "$PID_FILE"
    start_server
  fi
else
  start_server
fi

for _ in {1..20}; do
  if is_server_up; then
    /usr/bin/open "$URL"
    exit 0
  fi
  /bin/sleep 0.25
done

show_error "The local launcher could not start the website."
exit 1
