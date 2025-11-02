package com.carlinker.repositories;

import com.carlinker.entities.Consultation;
import com.carlinker.enums.ConsultationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ConsultationRepository extends JpaRepository<Consultation, Long> {
    List<Consultation> findByUserId(Long userId);
    List<Consultation> findByExpertId(Long expertId);
    List<Consultation> findByStatus(ConsultationStatus status);
}
