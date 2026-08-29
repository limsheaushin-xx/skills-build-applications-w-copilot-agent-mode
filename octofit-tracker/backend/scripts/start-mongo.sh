#!/usr/bin/env bash
set -euo pipefail

if ps aux | grep -v grep | grep -q mongod; then
  echo "MongoDB is already running."
  exit 0
fi

mkdir -p /workspaces/skills-build-applications-w-copilot-agent-mode/octofit-tracker/backend/data

mongod \
  --dbpath /workspaces/skills-build-applications-w-copilot-agent-mode/octofit-tracker/backend/data \
  --logpath /workspaces/skills-build-applications-w-copilot-agent-mode/octofit-tracker/backend/data/mongod.log \
  --bind_ip 127.0.0.1 \
  --port 27017 \
  --fork

echo "MongoDB started on mongodb://127.0.0.1:27017"
