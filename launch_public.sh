#!/bin/bash

# ==========================================
# PUBLIC LAUNCH SCRIPT
# Use this when you want to share your LLM with the class.
# ==========================================

echo "🚀 Initializing Public Access Mode..."
echo "----------------------------------------"

# 1. Clean up any existing private/public instances
./shutdown.sh > /dev/null 2>&1

# 2. Set Environment Variables for "Open" Security
# HOST=0.0.0.0 allows external connections to Vite
# CORS_ORIGIN=* allows any browser to talk to the API
export HOST=0.0.0.0
export CORS_ORIGIN="*"

echo "🔓 Security Level: OPEN (Public Network Access)"
echo "   - Host: 0.0.0.0 (Accessible by others)"
echo "   - CORS: * (Any origin allowed)"
echo ""

# 3. Start Server
echo "Starting Backend Server..."
cd server
nohup npm run dev > /tmp/ollama-server.log 2>&1 &
SERVER_PID=$!
echo "   PID: $SERVER_PID"
cd ..
sleep 2

# 4. Start Client
echo "Starting Frontend Client..."
cd client
nohup npm run dev > /tmp/ollama-client.log 2>&1 &
CLIENT_PID=$!
echo "   PID: $CLIENT_PID"
cd ..
sleep 3

# 5. Verification
echo ""
echo "----------------------------------------"
echo "✅ SYSTEM IS LIVE"
echo "----------------------------------------"
echo "Local Access:   http://localhost:3000"
echo "Network Access: http://192.168.140.164:3000"
echo ""
echo "⚠️  REMINDER: Run './shutdown.sh' when finished!"
