package com.carlinker.services.subscription;

import com.carlinker.dtos.CreateSubscriptionRequest;
import com.carlinker.dtos.SubscriptionDto;
import com.carlinker.enums.SubscriptionStatus;

import java.util.List;

public interface ExpertSubscriptionService {
    SubscriptionDto createSubscription(CreateSubscriptionRequest request);
    SubscriptionDto getSubscriptionByExpertId(Long expertId);
    List<SubscriptionDto> getAllSubscriptions();
    List<SubscriptionDto> getSubscriptionsByStatus(SubscriptionStatus status);
    SubscriptionDto updateSubscriptionStatus(Long subscriptionId, SubscriptionStatus status);
    SubscriptionDto renewSubscription(Long subscriptionId, Integer months);
    SubscriptionDto extendSubscription(Long subscriptionId, Integer months);
    void deleteSubscription(Long subscriptionId);
    boolean hasActiveSubscription(Long expertId);
}
