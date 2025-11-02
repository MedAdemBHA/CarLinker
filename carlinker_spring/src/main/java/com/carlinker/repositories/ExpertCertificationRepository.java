package com.carlinker.repositories;

import com.carlinker.entities.ExpertCertification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExpertCertificationRepository extends JpaRepository<ExpertCertification, Long> {
    List<ExpertCertification> findByExpertId(Long expertId);
    List<ExpertCertification> findByExpertIdAndIsVerified(Long expertId, Boolean isVerified);
}
