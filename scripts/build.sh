#!/usr/bin/env bash
set -euo pipefail

APP_VERSION="${APP_VERSION:-$(cat VERSION | tr -d '[:space:]')}"
OUT_DIR="${OUT_DIR:-artifacts}"
mkdir -p "${OUT_DIR}"

echo "=== Building artifacts for version ${APP_VERSION} ==="

echo "[1/3] Packaging monolith..."
tar -czf "${OUT_DIR}/monolith-app-${APP_VERSION}.tar.gz" -C monolith package.json src Dockerfile docker-compose.yml

echo "[2/3] Building and packaging web-app..."
(cd web-app && APP_VERSION="${APP_VERSION}" npm run build)
tar -czf "${OUT_DIR}/web-app-${APP_VERSION}.tar.gz" -C web-app/dist .

echo "[3/3] Creating checksums..."
sha256sum "${OUT_DIR}"/*.tar.gz > "${OUT_DIR}/SHA256SUMS.txt"

echo "=== Build complete ==="
ls -lh "${OUT_DIR}"
