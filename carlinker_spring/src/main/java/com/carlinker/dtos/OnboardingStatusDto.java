package com.carlinker.dtos;

import com.carlinker.enums.OnboardingStatus;
import lombok.Data;

@Data
public class OnboardingStatusDto {
    private Long id;
    private Long expertId;
    private Long userId;
    private OnboardingStatus status;
    private Integer currentStep;
    
    // Step completion flags
    private Boolean personalInfoCompleted;
    private Boolean experienceCompleted;
    private Boolean locationCompleted;
    private Boolean certificationsCompleted;
    private Boolean servicesCompleted;
    private Boolean paymentCompleted;
    
    private String startedAt;
    private String completedAt;
}
