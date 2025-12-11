#!/usr/bin/env bash
set -e

echo "=== Mini Ticket Board – Setup Script ==="

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="${SCRIPT_DIR}/.."

echo "Project root: ${ROOT_DIR}"

echo ""
echo "== Installing server dependencies =="
cd "${ROOT_DIR}/server"
if [ -f package.json ]; then
  npm install
else
  echo "Warning: server/package.json not found. Please initialize the server project first."
fi

echo ""
echo "== Installing client dependencies =="
cd "${ROOT_DIR}/client"
if [ -f package.json ]; then
  npm install
else
  echo "Warning: client/package.json not found. Please initialize the client project first."
fi

echo ""
echo "== Initializing Prisma and running migrations =="
cd "${ROOT_DIR}/server"
if [ -d prisma ]; then
  npx prisma generate
  if npx prisma migrate status > /dev/null 2>&1; then
    echo "Prisma migrations already configured. Skipping initial migrate."
  else
    echo "Running initial Prisma migration with name 'init' (if schema is ready)..."
    npx prisma migrate dev --name init || echo "Prisma migrate failed – please check schema and rerun."
  fi
else
  echo "Warning: prisma folder not found in server. Initialize Prisma before running migrations."
fi

echo ""
echo "Setup script completed. Please start the backend and frontend manually:"
echo "  cd server && npm run dev"
echo "  cd client && npm run dev"
