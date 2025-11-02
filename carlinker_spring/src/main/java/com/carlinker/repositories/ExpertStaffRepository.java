package com.carlinker.repositories;

import com.carlinker.entities.ExpertStaff;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExpertStaffRepository extends JpaRepository<ExpertStaff, Long> {
    List<ExpertStaff> findByExpertId(Long expertId);
    List<ExpertStaff> findByExpertIdAndIsActive(Long expertId, Boolean isActive);
}
