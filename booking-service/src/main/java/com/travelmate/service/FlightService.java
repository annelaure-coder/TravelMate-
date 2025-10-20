package com.travelmate.service;

import com.travelmate.entity.Flight;
import com.travelmate.repository.FlightRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class FlightService {
    @Autowired
    private FlightRepository flightRepository;

    public List<Flight> getAllFlights() {
        return flightRepository.findAll();
    }

    public Optional<Flight> getFlightById(Long id) {
        return flightRepository.findById(id);
    }

    public List<Flight> searchFlights(String departureCity, String arrivalCity, LocalDateTime departureDate) {
        return flightRepository.findFlightsByRouteAndDate(departureCity, arrivalCity, departureDate);
    }

    public List<Flight> getAvailableFlights() {
        return flightRepository.findByAvailableSeatsGreaterThan(0);
    }

    public Flight createFlight(Flight flight) {
        return flightRepository.save(flight);
    }

    public Flight updateFlight(Long id, Flight flightDetails) {
        Optional<Flight> flight = flightRepository.findById(id);
        if (flight.isPresent()) {
            Flight existingFlight = flight.get();
            existingFlight.setFlightNumber(flightDetails.getFlightNumber());
            existingFlight.setAirline(flightDetails.getAirline());
            existingFlight.setDepartureCity(flightDetails.getDepartureCity());
            existingFlight.setArrivalCity(flightDetails.getArrivalCity());
            existingFlight.setDepartureTime(flightDetails.getDepartureTime());
            existingFlight.setArrivalTime(flightDetails.getArrivalTime());
            existingFlight.setPrice(flightDetails.getPrice());
            existingFlight.setAvailableSeats(flightDetails.getAvailableSeats());
            existingFlight.setAircraftType(flightDetails.getAircraftType());
            return flightRepository.save(existingFlight);
        }
        throw new RuntimeException("Flight not found");
    }

    public void deleteFlight(Long id) {
        flightRepository.deleteById(id);
    }
}
