package com.carlinker.entities;

import com.carlinker.enums.SubscriptionStatus;
import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Entity
@Table(name = "expert_subscriptions")
@Data
public class ExpertSubscription {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private Long expertId;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 50)
    private SubscriptionStatus status = SubscriptionStatus.PENDING;
    
    @Column(nullable = false)
    private Double monthlyFee = 30.0; // 30 DT
    
    private LocalDateTime startDate;
    private LocalDateTime expiryDate;
    private LocalDateTime lastPaymentDate;
    private LocalDateTime nextPaymentDate;
    
    private Double totalPaid = 0.0;
    private Integer failedPaymentAttempts = 0;
    
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
    
    private LocalDateTime updatedAt = LocalDateTime.now();
    
    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}
