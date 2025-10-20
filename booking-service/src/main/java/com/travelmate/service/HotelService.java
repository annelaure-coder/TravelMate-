package com.travelmate.service;

import com.travelmate.entity.Hotel;
import com.travelmate.repository.HotelRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class HotelService {
    @Autowired
    private HotelRepository hotelRepository;

    public List<Hotel> getAllHotels() {
        return hotelRepository.findAll();
    }

    public Optional<Hotel> getHotelById(Long id) {
        return hotelRepository.findById(id);
    }

    public List<Hotel> searchHotelsByCity(String city) {
        return hotelRepository.findAvailableHotelsByCity(city);
    }

    public List<Hotel> searchHotelsByPriceRange(Double minPrice, Double maxPrice) {
        return hotelRepository.findByPricePerNightBetween(minPrice, maxPrice);
    }

    public List<Hotel> searchHotelsByRating(Double minRating) {
        return hotelRepository.findByRatingGreaterThanEqual(minRating);
    }

    public Hotel createHotel(Hotel hotel) {
        return hotelRepository.save(hotel);
    }

    public Hotel updateHotel(Long id, Hotel hotelDetails) {
        Optional<Hotel> hotel = hotelRepository.findById(id);
        if (hotel.isPresent()) {
            Hotel existingHotel = hotel.get();
            existingHotel.setName(hotelDetails.getName());
            existingHotel.setCity(hotelDetails.getCity());
            existingHotel.setCountry(hotelDetails.getCountry());
            existingHotel.setAddress(hotelDetails.getAddress());
            existingHotel.setPricePerNight(hotelDetails.getPricePerNight());
            existingHotel.setAvailableRooms(hotelDetails.getAvailableRooms());
            existingHotel.setRating(hotelDetails.getRating());
            existingHotel.setDescription(hotelDetails.getDescription());
            existingHotel.setAmenities(hotelDetails.getAmenities());
            return hotelRepository.save(existingHotel);
        }
        throw new RuntimeException("Hotel not found");
    }

    public void deleteHotel(Long id) {
        hotelRepository.deleteById(id);
    }
}
