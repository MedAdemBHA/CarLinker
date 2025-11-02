package com.carlinker.services.onboarding;

import com.carlinker.dtos.*;

import java.util.List;

public interface ExpertOnboardingService {
    OnboardingStatusDto getOnboardingStatus(Long expertId);
    OnboardingStatusDto updateStep1Personal(Long expertId, Step1PersonalInfoDto dto);
    OnboardingStatusDto updateStep2Experience(Long expertId, Step2ExperienceDto dto);
    OnboardingStatusDto updateStep3Location(Long expertId, Step3LocationDto dto);
    OnboardingStatusDto updateStep4Certifications(Long expertId, List<Step4CertificationDto> dtos);
    OnboardingStatusDto updateStep5Services(Long expertId, List<Step5ServiceDto> dtos);
    OnboardingStatusDto completeOnboarding(Long expertId);
    boolean isOnboardingComplete(Long expertId);
}
