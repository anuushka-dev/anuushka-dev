#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../.."

# postCreateCommand runs before the regular Redis startup hook.
{
  bash .devcontainer/start-redis.sh
  python3 -u scripts/check_projects.py "$@"
} 2>&1 | tee codespaces-checks.log
