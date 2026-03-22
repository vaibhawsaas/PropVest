#!/bin/bash

# PropVest Frontend Deployment Script
# This script automates the deployment process

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
PROJECT_NAME="propvest"
IMAGE_TAG="${1:-latest}"
DEPLOYMENT_DATE=$(date +%Y%m%d_%H%M%S)

echo -e "${YELLOW}[${DEPLOYMENT_DATE}] Starting PropVest Frontend Deployment${NC}"

# Function to print status
print_status() {
    echo -e "${GREEN}✓${NC} $1"
}

print_error() {
    echo -e "${RED}✗${NC} $1"
}

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    print_error "Docker is not installed"
    exit 1
fi

print_status "Docker is installed"

# Check if docker-compose is installed
if ! command -v docker-compose &> /dev/null; then
    print_error "Docker Compose is not installed"
    exit 1
fi

print_status "Docker Compose is installed"

# Build Docker image
echo -e "${YELLOW}Building Docker image...${NC}"
docker build -t ${PROJECT_NAME}-frontend:${IMAGE_TAG} .
print_status "Docker image built: ${PROJECT_NAME}-frontend:${IMAGE_TAG}"

# Stop running containers
echo -e "${YELLOW}Stopping running containers...${NC}"
docker-compose down || true
print_status "Containers stopped"

# Start containers
echo -e "${YELLOW}Starting containers...${NC}"
docker-compose up -d
print_status "Containers started"

# Wait for application to be ready
echo -e "${YELLOW}Waiting for application to start...${NC}"
sleep 10

# Health check
if curl -f http://localhost/health > /dev/null 2>&1; then
    print_status "Application is healthy"
else
    print_error "Application health check failed"
    docker-compose logs
    exit 1
fi

echo -e "${GREEN}=== Deployment Successful ===${NC}"
echo "Deployment Date: ${DEPLOYMENT_DATE}"
echo "Image Tag: ${IMAGE_TAG}"
echo "Application URL: http://localhost"
echo "Health Check: http://localhost/health"
echo ""
echo "View logs: docker-compose logs -f"
echo "Stop: docker-compose down"
