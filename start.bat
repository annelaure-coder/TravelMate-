@echo off
echo 🚀 Starting TravelMate Application...

echo 📦 Building all services...
call build.bat

if %errorlevel% neq 0 (
    echo ❌ Build failed. Please check the errors above.
    pause
    exit /b 1
)

echo 🐳 Starting Docker containers...
docker-compose up -d

if %errorlevel% neq 0 (
    echo ❌ Failed to start containers. Please check the errors above.
    pause
    exit /b 1
)

echo ⏳ Waiting for services to start...
timeout /t 30 /nobreak > nul

echo 🎉 TravelMate Application is starting up!
echo.
echo 📱 Frontend: http://localhost:3000
echo 🔗 API Gateway: http://localhost:8080
echo 🔍 Eureka Dashboard: http://localhost:8761
echo ⚙️  Config Server: http://localhost:8888
echo.
echo 🔑 Default Admin Credentials:
echo    Username: admin
echo    Password: password
echo.
echo 📝 To view logs: docker-compose logs -f
echo 🛑 To stop: docker-compose down
echo.
echo ✨ Happy Traveling with TravelMate!
pause
