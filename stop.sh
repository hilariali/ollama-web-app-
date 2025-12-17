#!/bin/bash
echo "Stopping Ollama Web App..."
pkill -f "ts-node-dev.*ollama-web-app/server"
pkill -f "vite.*ollama-web-app/client"
pkill -f "node.*vite"
echo "Stopped."