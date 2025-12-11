#!/bin/bash
set -e

echo "Starting setup..."

# 1. Install server dependencies
echo "Installing server dependencies..."
cd server
npm install
cd ..

# 2. Install client dependencies
echo "Installing client dependencies..."
cd client
npm install
cd ..

# 3. Inside /server, ensure Prisma is initialized and run npx prisma generate
echo "Generating Prisma client..."
cd server
npx prisma generate

# 4. Inside /server, run npx prisma migrate dev --name init if no migrations have been applied yet
if [ ! -d "prisma/migrations" ]; then
  echo "No migrations found. Running initial migration..."
  npx prisma migrate dev --name init
else
  echo "Migrations folder exists. Skipping 'init' migration."
fi
cd ..

echo "Setup completed successfully."
