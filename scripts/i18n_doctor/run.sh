#!/usr/bin/env bash
# Полнота английской локализации веб-интерфейса.
set -euo pipefail
cd "$(dirname "$0")/../.."
exec node --expose-internals scripts/i18n_doctor/check_i18n.mjs "$@"
