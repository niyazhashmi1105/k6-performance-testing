#!/usr/bin/env bash
# Usage: ./run.sh <test-name> [profile] [env]
# Example: ./run.sh pizza-api load demo
set -euo pipefail

TEST="${1:?Usage: ./run.sh <test-name> [profile] [env]}"
PROFILE="${2:-smoke}"
ENV="${3:-demo}"

cd "$(dirname "$0")"
mkdir -p reports
k6 run -e PROFILE="$PROFILE" -e ENV="$ENV" "tests/${TEST}.test.js"
