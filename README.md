# TravelMate - Full-Stack Travel Booking Platform

A comprehensive travel booking platform built with ReactJS frontend and Java Spring Boot microservices architecture.

## Architecture

### Frontend
- **ReactJS** with Bootstrap for UI
- Pages: Login/Register, Browse Flights/Hotels, Booking Management, Admin Dashboard
- JWT authentication integration
- Responsive design

### Backend Microservices
- **Eureka Server**: Service discovery
- **Config Server**: Centralized configuration
- **API Gateway**: Request routing and load balancing
- **User Service**: Authentication, user management, JWT tokens
- **Booking Service**: Flight/hotel management, booking operations
- **Payment Service**: Payment processing and transaction management

### Databases
- **MySQL**: Primary database for structured data
- **MongoDB**: Optional logging and analytics

### Infrastructure
- **Docker**: Containerization
- **Docker Compose**: Multi-service orchestration

## Features

- ✅ JWT Authentication & Authorization
- ✅ Role-based Access Control (User/Admin)
- ✅ Flight Search & Booking
- ✅ Hotel Search & Booking
- ✅ Payment Processing
- ✅ Booking Management
- ✅ Admin Dashboard
- ✅ Service Discovery
- ✅ API Gateway
- ✅ Microservices Architecture

## Quick Start

### Prerequisites
- Docker & Docker Compose
- Java 17+ (for local development)
- Node.js 18+ (for frontend development)
- Maven 3.6+ (for backend development)

### Using Docker (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd travelmate
   ```

2. **Build all services**
   ```bash
   chmod +x build.sh
   ./build.sh
   ```

3. **Start all services**
   ```bash
   docker-compose up -d
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - API Gateway: http://localhost:8080
   - Eureka Dashboard: http://localhost:8761
   - Config Server: http://localhost:8888

### Manual Setup (Development)

1. **Start Infrastructure**
   ```bash
   # Start MySQL and MongoDB
   docker-compose up mysql mongodb -d
   ```

2. **Start Backend Services**
   ```bash
   # Terminal 1 - Eureka Server
   cd eureka-server && mvn spring-boot:run

   # Terminal 2 - Config Server
   cd config-server && mvn spring-boot:run

   # Terminal 3 - API Gateway
   cd api-gateway && mvn spring-boot:run

   # Terminal 4 - User Service
   cd user-service && mvn spring-boot:run

   # Terminal 5 - Booking Service
   cd booking-service && mvn spring-boot:run

   # Terminal 6 - Payment Service
   cd payment-service && mvn spring-boot:run
   ```

3. **Start Frontend**
   ```bash
   cd frontend
   npm install
   npm start
   ```

## API Endpoints

### User Service (Port 8081)
- `POST /api/users/auth/signin` - User login
- `POST /api/users/register` - User registration
- `GET /api/users/profile` - Get user profile

### Booking Service (Port 8082)
- `GET /api/bookings/api/flights` - Get all flights
- `GET /api/bookings/api/flights/search` - Search flights
- `GET /api/bookings/api/hotels` - Get all hotels
- `GET /api/bookings/api/hotels/search/city` - Search hotels by city
- `POST /api/bookings/api/bookings` - Create booking
- `GET /api/bookings/api/bookings/user/{userId}` - Get user bookings

### Payment Service (Port 8083)
- `POST /api/payments/api/payments` - Process payment
- `GET /api/payments/api/payments/user/{userId}` - Get user payments
- `POST /api/payments/api/payments/{id}/refund` - Refund payment

## Database Schema

### MySQL Tables
- `users` - User accounts and authentication
- `bookings` - Travel bookings
- `flights` - Flight information
- `hotels` - Hotel information
- `payments` - Payment transactions

## Service Ports

| Service | Port | Description |
|---------|------|-------------|
| Frontend | 3000 | React application |
| API Gateway | 8080 | Main API entry point |
| Eureka Server | 8761 | Service discovery |
| Config Server | 8888 | Configuration management |
| User Service | 8081 | User management |
| Booking Service | 8082 | Booking operations |
| Payment Service | 8083 | Payment processing |
| MySQL | 3306 | Primary database |
| MongoDB | 27017 | Logging database |

## Development

### Adding New Features
1. Create new microservice or extend existing ones
2. Register service with Eureka
3. Add routes to API Gateway
4. Update frontend components
5. Add Docker configuration

### Testing
```bash
# Run backend tests
mvn test

# Run frontend tests
cd frontend && npm test
```

## Production Deployment

1. **Environment Variables**
   - Set production database URLs
   - Configure JWT secrets
   - Set service discovery URLs

2. **Security**
   - Enable HTTPS
   - Configure CORS properly
   - Set up API rate limiting
   - Use production-grade JWT secrets

3. **Monitoring**
   - Add health checks
   - Configure logging
   - Set up monitoring dashboards

## Troubleshooting

### Common Issues
1. **Services not starting**: Check Docker logs
2. **Database connection**: Verify MySQL is running
3. **Service discovery**: Ensure Eureka is accessible
4. **CORS errors**: Check API Gateway configuration

### Logs
```bash
# View all service logs
docker-compose logs

# View specific service logs
docker-compose logs user-service
```

## Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## License

This project is licensed under the MIT License.
