package com.carlinker.repositories;

import com.carlinker.entities.Appointment;
import com.carlinker.enums.AppointmentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    List<Appointment> findByBuyerId(Long buyerId);
    List<Appointment> findBySellerId(Long sellerId);
    
    @Query("SELECT a FROM Appointment a WHERE a.buyer.id = :userId OR a.seller.id = :userId")
    List<Appointment> findByUserId(@Param("userId") Long userId);
    
    List<Appointment> findByCarId(Long carId);
    List<Appointment> findByStatus(AppointmentStatus status);
}
