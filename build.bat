@echo off
echo Building TravelMate Application...

echo Building Eureka Server...
cd eureka-server
call mvn clean package -DskipTests
if %errorlevel% neq 0 (
    echo ❌ Eureka Server build failed
    exit /b 1
)
cd ..

echo Building Config Server...
cd config-server
call mvn clean package -DskipTests
if %errorlevel% neq 0 (
    echo ❌ Config Server build failed
    exit /b 1
)
cd ..

echo Building API Gateway...
cd api-gateway
call mvn clean package -DskipTests
if %errorlevel% neq 0 (
    echo ❌ API Gateway build failed
    exit /b 1
)
cd ..

echo Building User Service...
cd user-service
call mvn clean package -DskipTests
if %errorlevel% neq 0 (
    echo ❌ User Service build failed
    exit /b 1
)
cd ..

echo Building Booking Service...
cd booking-service
call mvn clean package -DskipTests
if %errorlevel% neq 0 (
    echo ❌ Booking Service build failed
    exit /b 1
)
cd ..

echo Building Payment Service...
cd payment-service
call mvn clean package -DskipTests
if %errorlevel% neq 0 (
    echo ❌ Payment Service build failed
    exit /b 1
)
cd ..

echo Building Frontend...
cd frontend
call npm install
if %errorlevel% neq 0 (
    echo ❌ Frontend npm install failed
    exit /b 1
)
call npm run build
if %errorlevel% neq 0 (
    echo ❌ Frontend build failed
    exit /b 1
)
cd ..

echo ✅ Build completed successfully!
echo Run 'docker-compose up' to start all services.
