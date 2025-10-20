package com.travelmate.repository;

import com.travelmate.entity.Hotel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface HotelRepository extends JpaRepository<Hotel, Long> {
    List<Hotel> findByCity(String city);
    List<Hotel> findByCountry(String country);
    
    @Query("SELECT h FROM Hotel h WHERE h.city = :city AND h.availableRooms > 0")
    List<Hotel> findAvailableHotelsByCity(@Param("city") String city);
    
    List<Hotel> findByPricePerNightBetween(Double minPrice, Double maxPrice);
    List<Hotel> findByRatingGreaterThanEqual(Double minRating);
}
