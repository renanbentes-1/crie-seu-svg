#!/bin/bash

# Color definitions for output styling
GREEN='\033[0;32m'
CYAN='\033[0;36m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${CYAN}==================================================${NC}"
echo -e "${CYAN}         Starting LogoMotion 3D (Vite + React)     ${NC}"
echo -e "${CYAN}==================================================${NC}"

# Absolute path of this script directory
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
LOCAL_NODE_DIR="$SCRIPT_DIR/.node"

# 1. Determine which Node runtime to use
if [ -f "$LOCAL_NODE_DIR/bin/node" ]; then
    echo -e "${GREEN}Detected local Node.js runtime environment.${NC}"
    export PATH="$LOCAL_NODE_DIR/bin:$PATH"
elif command -v node &> /dev/null && command -v npm &> /dev/null; then
    echo -e "${GREEN}Detected global system Node.js installation: $(node -v)${NC}"
else
    echo -e "${YELLOW}No Node.js found. Installing a portable Node.js runtime inside .node/ folder...${NC}"
    
    # Check architecture
    ARCH=$(uname -m)
    if [ "$ARCH" != "arm64" ]; then
        echo -e "${RED}Warning: This automated script is optimized for Mac Apple Silicon (arm64).${NC}"
        echo "Please download and install Node.js manually from https://nodejs.org/"
        exit 1
    fi
    
    NODE_VERSION="v20.11.1"
    NODE_TAR="node-$NODE_VERSION-darwin-arm64.tar.gz"
    
    echo -e "${CYAN}Downloading Node.js $NODE_VERSION...${NC}"
    curl -L -o "$SCRIPT_DIR/$NODE_TAR" "https://nodejs.org/dist/$NODE_VERSION/$NODE_TAR"
    
    if [ $? -ne 0 ]; then
        echo -e "${RED}Failed to download Node.js portable binary.${NC}"
        exit 1
    fi
    
    echo -e "${CYAN}Extracting Node.js packages...${NC}"
    mkdir -p "$LOCAL_NODE_DIR"
    tar -xzf "$SCRIPT_DIR/$NODE_TAR" -C "$LOCAL_NODE_DIR" --strip-components=1
    rm "$SCRIPT_DIR/$NODE_TAR"
    
    echo -e "${GREEN}Portable Node.js environment configured successfully!${NC}"
    export PATH="$LOCAL_NODE_DIR/bin:$PATH"
fi

# Double check node and npm are now on PATH
if ! command -v node &> /dev/null || ! command -v npm &> /dev/null; then
    echo -e "${RED}Error: Failed to configure Node.js or npm on your PATH.${NC}"
    exit 1
fi

# 2. Check and install dependencies if node_modules doesn't exist
if [ ! -d "$SCRIPT_DIR/node_modules" ]; then
    echo -e "${YELLOW}Installing project dependencies (vite, react, html-to-image)...${NC}"
    cd "$SCRIPT_DIR" && npm install
    
    if [ $? -eq 0 ]; then
      echo -e "${GREEN}Dependencies installed successfully!${NC}"
    else
      echo -e "${RED}Error occurred during installation. Please check your network and try again.${NC}"
      exit 1
    fi
fi

# 3. Launch Vite development server
echo -e "${GREEN}Launching Vite development server...${NC}"
cd "$SCRIPT_DIR" && npm run dev
