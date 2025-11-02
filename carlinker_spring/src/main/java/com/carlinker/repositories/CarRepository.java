package com.carlinker.repositories;

import com.carlinker.entities.Car;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CarRepository extends JpaRepository<Car, Long> {
    List<Car> findByUserId(Long userId);
    List<Car> findByStatus(boolean status);
    
    @Query("SELECT c FROM Car c WHERE c.status = true " +
           "AND (:manufacturer IS NULL OR LOWER(c.manufacturer) LIKE LOWER(CONCAT('%', :manufacturer, '%'))) " +
           "AND (:model IS NULL OR LOWER(c.model) LIKE LOWER(CONCAT('%', :model, '%'))) " +
           "AND (:minPrice IS NULL OR c.price >= :minPrice) " +
           "AND (:maxPrice IS NULL OR c.price <= :maxPrice) " +
           "AND (:location IS NULL OR LOWER(c.location) LIKE LOWER(CONCAT('%', :location, '%'))) " +
           "AND (:fuelType IS NULL OR LOWER(c.fuelType) = LOWER(:fuelType)) " +
           "AND (:transmission IS NULL OR c.transmission = :transmission) " +
           "AND (:minYear IS NULL OR c.year >= :minYear) " +
           "AND (:maxYear IS NULL OR c.year <= :maxYear)")
    List<Car> searchCars(
        @Param("manufacturer") String manufacturer,
        @Param("model") String model,
        @Param("minPrice") Long minPrice,
        @Param("maxPrice") Long maxPrice,
        @Param("location") String location,
        @Param("fuelType") String fuelType,
        @Param("transmission") String transmission,
        @Param("minYear") String minYear,
        @Param("maxYear") String maxYear
    );
}



