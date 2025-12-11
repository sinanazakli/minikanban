# 1) Make setup script executable
chmod +x scripts/setup.sh

# 2) Run setup script
./scripts/setup.sh


# in one terminal: start backend
cd server
npm run dev

# in another terminal: start frontend
cd client
npm run dev
