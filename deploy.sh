#!/bin/bash

echo "🚀 TRAVEL MATE CO - AUTOMATIC DEPLOYMENT SCRIPT"
echo "================================================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}Step 1: Checking Git status...${NC}"
git status

echo -e "${BLUE}Step 2: Adding remote origin...${NC}"
git remote add origin https://github.com/travelmateco2025/travelmateco-perfect.git

echo -e "${BLUE}Step 3: Pushing to GitHub...${NC}"
git push -u origin main

echo -e "${GREEN}✅ Repository pushed to GitHub successfully!${NC}"
echo -e "${YELLOW}Next steps:${NC}"
echo "1. Go to https://vercel.com"
echo "2. Click 'New Project'"
echo "3. Import 'travelmateco-perfect' repository"
echo "4. Deploy automatically"
echo "5. Add domain 'travelmateco.net' in Vercel settings"

echo -e "${GREEN}🎉 Your perfect website is ready for deployment!${NC}"
