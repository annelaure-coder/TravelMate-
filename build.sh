#!/bin/bash

echo "Building TravelMate Application..."

# Build Eureka Server
echo "Building Eureka Server..."
cd eureka-server
mvn clean package -DskipTests
cd ..

# Build Config Server
echo "Building Config Server..."
cd config-server
mvn clean package -DskipTests
cd ..

# Build API Gateway
echo "Building API Gateway..."
cd api-gateway
mvn clean package -DskipTests
cd ..

# Build User Service
echo "Building User Service..."
cd user-service
mvn clean package -DskipTests
cd ..

# Build Booking Service
echo "Building Booking Service..."
cd booking-service
mvn clean package -DskipTests
cd ..

# Build Payment Service
echo "Building Payment Service..."
cd payment-service
mvn clean package -DskipTests
cd ..

# Build Frontend
echo "Building Frontend..."
cd frontend
npm install
npm run build
cd ..

echo "Build completed successfully!"
echo "Run 'docker-compose up' to start all services."
