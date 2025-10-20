#!/bin/bash

echo "🚀 Starting TravelMate Application..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker and try again."
    exit 1
fi

# Check if Docker Compose is available
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose and try again."
    exit 1
fi

echo "📦 Building all services..."
./build.sh

if [ $? -ne 0 ]; then
    echo "❌ Build failed. Please check the errors above."
    exit 1
fi

echo "🐳 Starting Docker containers..."
docker-compose up -d

if [ $? -ne 0 ]; then
    echo "❌ Failed to start containers. Please check the errors above."
    exit 1
fi

echo "⏳ Waiting for services to start..."
sleep 30

echo "🔍 Checking service health..."

# Check Eureka Server
echo "Checking Eureka Server..."
curl -f http://localhost:8761/actuator/health > /dev/null 2>&1
if [ $? -eq 0 ]; then
    echo "✅ Eureka Server is running"
else
    echo "⚠️  Eureka Server might still be starting..."
fi

# Check API Gateway
echo "Checking API Gateway..."
curl -f http://localhost:8080/actuator/health > /dev/null 2>&1
if [ $? -eq 0 ]; then
    echo "✅ API Gateway is running"
else
    echo "⚠️  API Gateway might still be starting..."
fi

echo ""
echo "🎉 TravelMate Application is starting up!"
echo ""
echo "📱 Frontend: http://localhost:3000"
echo "🔗 API Gateway: http://localhost:8080"
echo "🔍 Eureka Dashboard: http://localhost:8761"
echo "⚙️  Config Server: http://localhost:8888"
echo ""
echo "📊 Service Status:"
echo "   - Eureka Server: http://localhost:8761"
echo "   - Config Server: http://localhost:8888"
echo "   - API Gateway: http://localhost:8080"
echo "   - User Service: http://localhost:8081"
echo "   - Booking Service: http://localhost:8082"
echo "   - Payment Service: http://localhost:8083"
echo "   - Frontend: http://localhost:3000"
echo ""
echo "🔑 Default Admin Credentials:"
echo "   Username: admin"
echo "   Password: password"
echo ""
echo "📝 To view logs: docker-compose logs -f"
echo "🛑 To stop: docker-compose down"
echo ""
echo "✨ Happy Traveling with TravelMate!"
