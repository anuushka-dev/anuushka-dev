#!/usr/bin/env bash
set -euo pipefail

if ! redis-cli -h 127.0.0.1 ping 2>/dev/null | grep -q PONG; then
  redis-server --bind 127.0.0.1 --save '' --appendonly no --dir /tmp --daemonize yes
fi
