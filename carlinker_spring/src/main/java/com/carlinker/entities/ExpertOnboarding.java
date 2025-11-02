package com.carlinker.entities;

import com.carlinker.enums.OnboardingStatus;
import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Entity
@Table(name = "expert_onboarding")
@Data
public class ExpertOnboarding {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private Long expertId;
    
    @Column(nullable = false)
    private Long userId;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 50)
    private OnboardingStatus status = OnboardingStatus.PENDING;
    
    private LocalDateTime startedAt;
    private LocalDateTime completedAt;
    
    // Step Completion Flags
    private Boolean personalInfoCompleted = false;
    private Boolean experienceCompleted = false;
    private Boolean locationCompleted = false;
    private Boolean certificationsCompleted = false;
    private Boolean servicesCompleted = false;
    private Boolean paymentCompleted = false;
    
    // Current Step (1-6)
    private Integer currentStep = 1;
    
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
    
    private LocalDateTime updatedAt = LocalDateTime.now();
    
    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}
