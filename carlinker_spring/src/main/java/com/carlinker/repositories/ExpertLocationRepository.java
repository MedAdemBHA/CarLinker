package com.carlinker.repositories;

import com.carlinker.entities.ExpertLocation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ExpertLocationRepository extends JpaRepository<ExpertLocation, Long> {
    List<ExpertLocation> findByExpertId(Long expertId);
    Optional<ExpertLocation> findByExpertIdAndIsPrimary(Long expertId, Boolean isPrimary);
}
