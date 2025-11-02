package com.carlinker.repositories;

import com.carlinker.entities.ExpertReservation;
import com.carlinker.enums.ReservationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface ExpertReservationRepository extends JpaRepository<ExpertReservation, Long> {
    List<ExpertReservation> findByExpertId(Long expertId);
    List<ExpertReservation> findByCustomerId(Long customerId);
    List<ExpertReservation> findByExpertIdAndStatus(Long expertId, ReservationStatus status);
    List<ExpertReservation> findByExpertIdAndReservationDateTimeBetween(Long expertId, LocalDateTime start, LocalDateTime end);
}
