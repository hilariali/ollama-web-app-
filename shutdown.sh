#!/bin/bash

# ==========================================
# SECURE SHUTDOWN SCRIPT
# Use this to stop the server and secure your machine.
# ==========================================

echo "🛑 Initiating Secure Shutdown..."
echo "----------------------------------------"

# 1. Kill Processes
echo "Terminating processes..."
pkill -f "ts-node-dev.*ollama-web-app/server" && echo "   - Server stopped"
pkill -f "vite.*ollama-web-app/client" && echo "   - Client stopped"
pkill -f "node.*vite" 2>/dev/null

# 2. Verify Ports are Closed
echo "Verifying network ports..."
sleep 2
PORTS_OPEN=$(lsof -i :3000 -i :3001 | wc -l)

if [ "$PORTS_OPEN" -eq "0" ]; then
    echo "✅ SUCCESS: All ports (3000, 3001) are closed."
    echo "🔒 Security Level: SECURE (No access)"
else
    echo "⚠️  WARNING: Some processes might still be running."
    lsof -i :3000 -i :3001
    echo "Attempting force kill..."
    lsof -t -i :3000 -i :3001 | xargs kill -9 2>/dev/null
    echo "Force kill complete."
fi

echo "----------------------------------------"
echo "System is now offline."
