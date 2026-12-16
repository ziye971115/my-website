#!/bin/sh

set -eu

runtime_node="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node"
node_bin="$(command -v node || true)"

# The desktop app's embedded Node can reject unsigned native Vite dependencies.
if [ -n "${CODEX_NODE:-}" ] && [ -x "$CODEX_NODE" ]; then
  node_bin="$CODEX_NODE"
elif [ -x "$runtime_node" ] && { [ -z "$node_bin" ] || [ "${node_bin%/ChatGPT.app/Contents/Resources/node}" != "$node_bin" ]; }; then
  node_bin="$runtime_node"
elif [ -z "$node_bin" ]; then
  echo "Node.js 20.19+ is required. Install Node.js or set CODEX_NODE to its executable path." >&2
  exit 127
fi

exec "$node_bin" node_modules/vite/bin/vite.js "$@"
