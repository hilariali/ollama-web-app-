#!/bin/bash

echo "Starting Ollama Web App..."
echo ""

# Kill any existing processes
echo "Cleaning up old processes..."
pkill -f "ts-node-dev.*ollama-web-app/server" 2>/dev/null
pkill -f "vite.*ollama-web-app/client" 2>/dev/null
sleep 2

# Start server
echo "Starting server on port 3001..."
cd /Users/hilariali/Documents/CWCC-class-Local/ollama-web-app/server
nohup npm run dev > /tmp/ollama-server.log 2>&1 &
SERVER_PID=$!
echo "Server PID: $SERVER_PID"
sleep 3

# Start client  
echo "Starting client on port 3000..."
cd /Users/hilariali/Documents/CWCC-class-Local/ollama-web-app/client
nohup npm run dev > /tmp/ollama-client.log 2>&1 &
CLIENT_PID=$!
echo "Client PID: $CLIENT_PID"
sleep 3

echo ""
echo "=== Status ==="
echo "Server log: tail -f /tmp/ollama-server.log"
echo "Client log: tail -f /tmp/ollama-client.log"
echo ""
echo "Checking ports..."
lsof -i :3001 | grep LISTEN && echo "✅ Server is running on port 3001" || echo "❌ Server failed to start"
lsof -i :3000 | grep LISTEN && echo "✅ Client is running on port 3000" || echo "❌ Client failed to start"
echo ""
echo "Open: http://localhost:3000"
echo "Network: http://192.168.140.164:3000"
