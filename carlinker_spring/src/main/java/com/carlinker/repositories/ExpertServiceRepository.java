package com.carlinker.repositories;

import com.carlinker.entities.ExpertService;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExpertServiceRepository extends JpaRepository<ExpertService, Long> {
    List<ExpertService> findByExpertId(Long expertId);
    List<ExpertService> findByExpertIdAndIsActive(Long expertId, Boolean isActive);
}
