package com.carlinker.dtos;

import com.carlinker.enums.SubscriptionStatus;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class SubscriptionDto {
    private Long id;
    private Long expertId;
    private String expertName;
    private String expertEmail;
    private SubscriptionStatus status;
    private Double monthlyFee;
    private LocalDateTime startDate;
    private LocalDateTime expiryDate;
    private LocalDateTime lastPaymentDate;
    private LocalDateTime nextPaymentDate;
    private Double totalPaid;
    private Integer failedPaymentAttempts;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
