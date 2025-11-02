package com.carlinker.repositories;

import com.carlinker.entities.ExpertSubscription;
import com.carlinker.enums.SubscriptionStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface ExpertSubscriptionRepository extends JpaRepository<ExpertSubscription, Long> {
    Optional<ExpertSubscription> findByExpertId(Long expertId);
    List<ExpertSubscription> findByStatus(SubscriptionStatus status);
    List<ExpertSubscription> findByNextPaymentDateBeforeAndStatus(LocalDateTime date, SubscriptionStatus status);
}
