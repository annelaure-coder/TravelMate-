package com.travelmate.service;

import com.travelmate.dto.BookingRequest;
import com.travelmate.entity.Booking;
import com.travelmate.entity.Flight;
import com.travelmate.entity.Hotel;
import com.travelmate.repository.BookingRepository;
import com.travelmate.repository.FlightRepository;
import com.travelmate.repository.HotelRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class BookingService {
    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private FlightRepository flightRepository;

    @Autowired
    private HotelRepository hotelRepository;

    public Booking createBooking(BookingRequest bookingRequest) {
        // Validate flight and hotel availability
        Optional<Flight> flight = flightRepository.findById(bookingRequest.getFlightId());
        Optional<Hotel> hotel = hotelRepository.findById(bookingRequest.getHotelId());

        if (flight.isEmpty() || hotel.isEmpty()) {
            throw new RuntimeException("Flight or Hotel not found");
        }

        if (flight.get().getAvailableSeats() < bookingRequest.getPassengerCount()) {
            throw new RuntimeException("Not enough seats available");
        }

        if (hotel.get().getAvailableRooms() < 1) {
            throw new RuntimeException("No rooms available");
        }

        // Create booking
        Booking booking = new Booking(
            bookingRequest.getUserId(),
            bookingRequest.getFlightId(),
            bookingRequest.getHotelId(),
            bookingRequest.getCheckInDate(),
            bookingRequest.getCheckOutDate(),
            bookingRequest.getTotalPrice(),
            bookingRequest.getPassengerCount()
        );

        booking.setSpecialRequests(bookingRequest.getSpecialRequests());

        // Update availability
        Flight flightEntity = flight.get();
        flightEntity.setAvailableSeats(flightEntity.getAvailableSeats() - bookingRequest.getPassengerCount());
        flightRepository.save(flightEntity);

        Hotel hotelEntity = hotel.get();
        hotelEntity.setAvailableRooms(hotelEntity.getAvailableRooms() - 1);
        hotelRepository.save(hotelEntity);

        return bookingRepository.save(booking);
    }

    public List<Booking> getUserBookings(Long userId) {
        return bookingRepository.findByUserId(userId);
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public Optional<Booking> getBookingById(Long id) {
        return bookingRepository.findById(id);
    }

    public Booking updateBookingStatus(Long id, Booking.BookingStatus status) {
        Optional<Booking> booking = bookingRepository.findById(id);
        if (booking.isPresent()) {
            booking.get().setStatus(status);
            return bookingRepository.save(booking.get());
        }
        throw new RuntimeException("Booking not found");
    }

    public void cancelBooking(Long id) {
        Optional<Booking> booking = bookingRepository.findById(id);
        if (booking.isPresent()) {
            booking.get().setStatus(Booking.BookingStatus.CANCELLED);
            bookingRepository.save(booking.get());

            // Restore availability
            Optional<Flight> flight = flightRepository.findById(booking.get().getFlightId());
            Optional<Hotel> hotel = hotelRepository.findById(booking.get().getHotelId());

            if (flight.isPresent()) {
                flight.get().setAvailableSeats(flight.get().getAvailableSeats() + booking.get().getPassengerCount());
                flightRepository.save(flight.get());
            }

            if (hotel.isPresent()) {
                hotel.get().setAvailableRooms(hotel.get().getAvailableRooms() + 1);
                hotelRepository.save(hotel.get());
            }
        } else {
            throw new RuntimeException("Booking not found");
        }
    }
}
