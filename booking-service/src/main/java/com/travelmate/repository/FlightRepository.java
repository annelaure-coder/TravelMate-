package com.travelmate.repository;

import com.travelmate.entity.Flight;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface FlightRepository extends JpaRepository<Flight, Long> {
    List<Flight> findByDepartureCityAndArrivalCity(String departureCity, String arrivalCity);
    
    @Query("SELECT f FROM Flight f WHERE f.departureCity = :departureCity AND f.arrivalCity = :arrivalCity AND f.departureTime >= :departureDate")
    List<Flight> findFlightsByRouteAndDate(@Param("departureCity") String departureCity, 
                                          @Param("arrivalCity") String arrivalCity, 
                                          @Param("departureDate") LocalDateTime departureDate);
    
    List<Flight> findByAvailableSeatsGreaterThan(Integer minSeats);
}
