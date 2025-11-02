package com.carlinker.services.subscription;

import com.carlinker.dtos.CreateSubscriptionRequest;
import com.carlinker.dtos.SubscriptionDto;
import com.carlinker.entities.Expert;
import com.carlinker.entities.ExpertSubscription;
import com.carlinker.enums.SubscriptionStatus;
import com.carlinker.repositories.ExpertRepository;
import com.carlinker.repositories.ExpertSubscriptionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ExpertSubscriptionServiceImpl implements ExpertSubscriptionService {
    
    private final ExpertSubscriptionRepository subscriptionRepository;
    private final ExpertRepository expertRepository;

    @Override
    public SubscriptionDto createSubscription(CreateSubscriptionRequest request) {
        // Check if expert exists
        Expert expert = expertRepository.findById(request.getExpertId())
                .orElseThrow(() -> new RuntimeException("Expert not found"));
        
        // Check if subscription already exists
        if (subscriptionRepository.findByExpertId(request.getExpertId()).isPresent()) {
            throw new RuntimeException("Subscription already exists for this expert");
        }
        
        ExpertSubscription subscription = new ExpertSubscription();
        subscription.setExpertId(request.getExpertId());
        subscription.setMonthlyFee(request.getMonthlyFee() != null ? request.getMonthlyFee() : 30.0);
        subscription.setStatus(SubscriptionStatus.ACTIVE);
        subscription.setStartDate(LocalDateTime.now());
        
        // Calculate expiry date based on duration
        int months = request.getDurationMonths() != null ? request.getDurationMonths() : 1;
        subscription.setExpiryDate(LocalDateTime.now().plusMonths(months));
        subscription.setNextPaymentDate(LocalDateTime.now().plusMonths(1));
        subscription.setLastPaymentDate(LocalDateTime.now());
        subscription.setTotalPaid(subscription.getMonthlyFee());
        subscription.setFailedPaymentAttempts(0);
        
        ExpertSubscription saved = subscriptionRepository.save(subscription);
        
        // Activate expert if not already active
        if (!expert.getIsActive()) {
            expert.setIsActive(true);
            expertRepository.save(expert);
        }
        
        return convertToDto(saved, expert);
    }

    @Override
    public SubscriptionDto getSubscriptionByExpertId(Long expertId) {
        ExpertSubscription subscription = subscriptionRepository.findByExpertId(expertId)
                .orElseThrow(() -> new RuntimeException("Subscription not found for expert"));
        
        Expert expert = expertRepository.findById(expertId)
                .orElseThrow(() -> new RuntimeException("Expert not found"));
        
        return convertToDto(subscription, expert);
    }

    @Override
    public List<SubscriptionDto> getAllSubscriptions() {
        List<ExpertSubscription> subscriptions = subscriptionRepository.findAll();
        return subscriptions.stream()
                .map(sub -> {
                    Expert expert = expertRepository.findById(sub.getExpertId()).orElse(null);
                    return convertToDto(sub, expert);
                })
                .collect(Collectors.toList());
    }

    @Override
    public List<SubscriptionDto> getSubscriptionsByStatus(SubscriptionStatus status) {
        List<ExpertSubscription> subscriptions = subscriptionRepository.findByStatus(status);
        return subscriptions.stream()
                .map(sub -> {
                    Expert expert = expertRepository.findById(sub.getExpertId()).orElse(null);
                    return convertToDto(sub, expert);
                })
                .collect(Collectors.toList());
    }

    @Override
    public SubscriptionDto updateSubscriptionStatus(Long subscriptionId, SubscriptionStatus status) {
        ExpertSubscription subscription = subscriptionRepository.findById(subscriptionId)
                .orElseThrow(() -> new RuntimeException("Subscription not found"));
        
        subscription.setStatus(status);
        
        // If suspending, deactivate expert
        if (status == SubscriptionStatus.SUSPENDED || status == SubscriptionStatus.CANCELLED || status == SubscriptionStatus.EXPIRED) {
            Expert expert = expertRepository.findById(subscription.getExpertId()).orElse(null);
            if (expert != null) {
                expert.setIsActive(false);
                expertRepository.save(expert);
            }
        }
        
        // If activating, activate expert
        if (status == SubscriptionStatus.ACTIVE) {
            Expert expert = expertRepository.findById(subscription.getExpertId()).orElse(null);
            if (expert != null) {
                expert.setIsActive(true);
                expertRepository.save(expert);
            }
        }
        
        ExpertSubscription updated = subscriptionRepository.save(subscription);
        Expert expert = expertRepository.findById(subscription.getExpertId()).orElse(null);
        
        return convertToDto(updated, expert);
    }

    @Override
    public SubscriptionDto renewSubscription(Long subscriptionId, Integer months) {
        ExpertSubscription subscription = subscriptionRepository.findById(subscriptionId)
                .orElseThrow(() -> new RuntimeException("Subscription not found"));
        
        subscription.setStatus(SubscriptionStatus.ACTIVE);
        subscription.setLastPaymentDate(LocalDateTime.now());
        subscription.setNextPaymentDate(LocalDateTime.now().plusMonths(1));
        subscription.setExpiryDate(LocalDateTime.now().plusMonths(months != null ? months : 1));
        subscription.setTotalPaid(subscription.getTotalPaid() + subscription.getMonthlyFee());
        subscription.setFailedPaymentAttempts(0);
        
        ExpertSubscription updated = subscriptionRepository.save(subscription);
        
        // Activate expert
        Expert expert = expertRepository.findById(subscription.getExpertId()).orElse(null);
        if (expert != null) {
            expert.setIsActive(true);
            expertRepository.save(expert);
        }
        
        return convertToDto(updated, expert);
    }

    @Override
    public SubscriptionDto extendSubscription(Long subscriptionId, Integer months) {
        ExpertSubscription subscription = subscriptionRepository.findById(subscriptionId)
                .orElseThrow(() -> new RuntimeException("Subscription not found"));
        
        LocalDateTime currentExpiry = subscription.getExpiryDate();
        LocalDateTime now = LocalDateTime.now();
        
        // Extend from current expiry or from now, whichever is later
        LocalDateTime newExpiry = currentExpiry.isAfter(now) 
            ? currentExpiry.plusMonths(months) 
            : now.plusMonths(months);
        
        subscription.setExpiryDate(newExpiry);
        
        ExpertSubscription updated = subscriptionRepository.save(subscription);
        Expert expert = expertRepository.findById(subscription.getExpertId()).orElse(null);
        
        return convertToDto(updated, expert);
    }

    @Override
    public void deleteSubscription(Long subscriptionId) {
        ExpertSubscription subscription = subscriptionRepository.findById(subscriptionId)
                .orElseThrow(() -> new RuntimeException("Subscription not found"));
        
        // Deactivate expert
        Expert expert = expertRepository.findById(subscription.getExpertId()).orElse(null);
        if (expert != null) {
            expert.setIsActive(false);
            expertRepository.save(expert);
        }
        
        subscriptionRepository.delete(subscription);
    }

    @Override
    public boolean hasActiveSubscription(Long expertId) {
        return subscriptionRepository.findByExpertId(expertId)
                .map(sub -> sub.getStatus() == SubscriptionStatus.ACTIVE && 
                            sub.getExpiryDate().isAfter(LocalDateTime.now()))
                .orElse(false);
    }

    private SubscriptionDto convertToDto(ExpertSubscription subscription, Expert expert) {
        SubscriptionDto dto = new SubscriptionDto();
        BeanUtils.copyProperties(subscription, dto);
        
        if (expert != null) {
            dto.setExpertName(expert.getName());
            dto.setExpertEmail(expert.getEmail());
        }
        
        return dto;
    }
}
