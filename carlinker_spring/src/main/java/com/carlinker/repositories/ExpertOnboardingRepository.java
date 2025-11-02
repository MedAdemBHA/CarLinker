package com.carlinker.repositories;

import com.carlinker.entities.ExpertOnboarding;
import com.carlinker.enums.OnboardingStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ExpertOnboardingRepository extends JpaRepository<ExpertOnboarding, Long> {
    Optional<ExpertOnboarding> findByExpertId(Long expertId);
    Optional<ExpertOnboarding> findByUserId(Long userId);
    boolean existsByExpertId(Long expertId);
    Optional<ExpertOnboarding> findByExpertIdAndStatus(Long expertId, OnboardingStatus status);
}
