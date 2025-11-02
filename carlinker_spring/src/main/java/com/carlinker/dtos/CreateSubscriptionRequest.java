package com.carlinker.dtos;

import lombok.Data;

@Data
public class CreateSubscriptionRequest {
    private Long expertId;
    private Double monthlyFee; // Default 30.0 DT, but admin can customize
    private Integer durationMonths; // How many months to activate for
}
