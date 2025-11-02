package com.carlinker.controllers;

import com.carlinker.dtos.OnboardingStatusDto;
import com.carlinker.entities.Expert;
import com.carlinker.entities.ExpertOnboarding;
import com.carlinker.entities.ExpertSubscription;
import com.carlinker.enums.OnboardingStatus;
import com.carlinker.enums.SubscriptionStatus;
import com.carlinker.repositories.ExpertOnboardingRepository;
import com.carlinker.repositories.ExpertRepository;
import com.carlinker.repositories.ExpertSubscriptionRepository;
import com.carlinker.services.onboarding.ExpertOnboardingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/admin/onboarding")
@RequiredArgsConstructor
public class AdminOnboardingController {
    
    private final ExpertOnboardingRepository onboardingRepository;
    private final ExpertRepository expertRepository;
    private final ExpertSubscriptionRepository subscriptionRepository;
    private final ExpertOnboardingService onboardingService;

    @GetMapping("/pending")
    public ResponseEntity<?> getPendingOnboardings() {
        List<ExpertOnboarding> pending = onboardingRepository.findAll().stream()
                .filter(o -> o.getStatus() == OnboardingStatus.AWAITING_APPROVAL || 
                            o.getStatus() == OnboardingStatus.COMPLETED)
                .collect(Collectors.toList());
        return new ResponseEntity<>(pending, HttpStatus.OK);
    }

    @PostMapping("/{onboardingId}/approve")
    public ResponseEntity<?> approveOnboarding(@PathVariable Long onboardingId) {
        try {
            ExpertOnboarding onboarding = onboardingRepository.findById(onboardingId)
                    .orElseThrow(() -> new RuntimeException("Onboarding not found"));
            
            Expert expert = expertRepository.findById(onboarding.getExpertId())
                    .orElseThrow(() -> new RuntimeException("Expert not found"));
            
            // Check if subscription already exists
            Optional<ExpertSubscription> existingSub = subscriptionRepository.findByExpertId(expert.getId());
            if (existingSub.isPresent()) {
                return new ResponseEntity<>("Expert already has a subscription", HttpStatus.BAD_REQUEST);
            }
            
            // Update onboarding status
            onboarding.setStatus(OnboardingStatus.APPROVED);
            onboardingRepository.save(onboarding);
            
            // Create 15-day free trial subscription
            ExpertSubscription subscription = new ExpertSubscription();
            subscription.setExpertId(expert.getId());
            subscription.setStatus(SubscriptionStatus.FREE_TRIAL);
            subscription.setMonthlyFee(0.0); // Free trial
            subscription.setStartDate(LocalDateTime.now());
            subscription.setExpiryDate(LocalDateTime.now().plusDays(15)); // 15-day trial
            subscription.setNextPaymentDate(LocalDateTime.now().plusDays(15));
            subscription.setLastPaymentDate(LocalDateTime.now());
            subscription.setTotalPaid(0.0);
            subscription.setFailedPaymentAttempts(0);
            subscriptionRepository.save(subscription);
            
            // Activate expert
            expert.setIsActive(true);
            expertRepository.save(expert);
            
            return new ResponseEntity<>("Expert approved with 15-day free trial", HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>("Error: " + e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @PostMapping("/{onboardingId}/reject")
    public ResponseEntity<?> rejectOnboarding(
            @PathVariable Long onboardingId,
            @RequestParam(required = false) String reason) {
        try {
            ExpertOnboarding onboarding = onboardingRepository.findById(onboardingId)
                    .orElseThrow(() -> new RuntimeException("Onboarding not found"));
            
            onboarding.setStatus(OnboardingStatus.REJECTED);
            onboardingRepository.save(onboarding);
            
            return new ResponseEntity<>("Onboarding rejected", HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping
    public ResponseEntity<?> getAllOnboardings() {
        List<ExpertOnboarding> all = onboardingRepository.findAll();
        return new ResponseEntity<>(all, HttpStatus.OK);
    }
}
