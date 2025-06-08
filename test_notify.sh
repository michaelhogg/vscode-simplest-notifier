#!/bin/bash
# Usage: ./notify.sh <message> [type]
# type: info (default), warning, error
echo "{\"message\": \"$1\", \"type\": \"${2:-info}\"}" > /tmp/vscode-notifications.json