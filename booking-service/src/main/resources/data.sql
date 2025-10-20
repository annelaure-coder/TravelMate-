-- Sample Flights Data
INSERT INTO flights (flight_number, airline, departure_city, arrival_city, departure_time, arrival_time, price, available_seats, aircraft_type) VALUES
('AA100', 'American Airlines', 'New York', 'Los Angeles', '2024-02-15 08:00:00', '2024-02-15 11:30:00', 299.99, 150, 'Boeing 737'),
('UA200', 'United Airlines', 'Chicago', 'Miami', '2024-02-16 10:15:00', '2024-02-16 14:45:00', 249.99, 120, 'Airbus A320'),
('DL300', 'Delta Airlines', 'Atlanta', 'Seattle', '2024-02-17 12:30:00', '2024-02-17 16:20:00', 399.99, 180, 'Boeing 757'),
('SW400', 'Southwest Airlines', 'Denver', 'Las Vegas', '2024-02-18 09:45:00', '2024-02-18 11:15:00', 199.99, 143, 'Boeing 737'),
('BA500', 'British Airways', 'London', 'Paris', '2024-02-19 14:20:00', '2024-02-19 16:30:00', 449.99, 200, 'Airbus A350');

-- Sample Hotels Data
INSERT INTO hotels (name, city, country, address, price_per_night, available_rooms, rating, description, amenities) VALUES
('Grand Hotel Plaza', 'New York', 'USA', '123 Park Avenue, New York, NY 10001', 299.99, 50, 4.5, 'Luxury hotel in the heart of Manhattan', 'WiFi, Pool, Gym, Spa, Restaurant'),
('Miami Beach Resort', 'Miami', 'USA', '456 Ocean Drive, Miami Beach, FL 33139', 199.99, 75, 4.2, 'Beachfront resort with ocean views', 'WiFi, Pool, Beach Access, Bar, Restaurant'),
('Seattle Downtown Inn', 'Seattle', 'USA', '789 Pine Street, Seattle, WA 98101', 149.99, 100, 4.0, 'Modern hotel in downtown Seattle', 'WiFi, Gym, Business Center, Restaurant'),
('Las Vegas Palace', 'Las Vegas', 'USA', '321 Las Vegas Blvd, Las Vegas, NV 89101', 89.99, 200, 3.8, 'Casino hotel on the famous Strip', 'WiFi, Casino, Pool, Multiple Restaurants'),
('Paris Champs Hotel', 'Paris', 'France', '654 Champs-Élysées, 75008 Paris', 399.99, 30, 4.7, 'Boutique hotel near the Eiffel Tower', 'WiFi, Spa, Fine Dining, Concierge');
