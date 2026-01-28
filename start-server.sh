#!/bin/bash

echo "Starting Sean Penny Portfolio Server..."
echo ""
echo "Server will be available at: http://localhost:8080"
echo "Press Ctrl+C to stop the server"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "Node.js is not installed. Please install Node.js first."
    echo "Download from: https://nodejs.org/"
    exit 1
fi

# Install serve if not already installed
if [ ! -d "node_modules/serve" ]; then
    echo "Installing serve package..."
    npm install serve
fi

# Start the server
npx serve . -p 8080 -s
