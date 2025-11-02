package com.carlinker.services.onboarding;

import com.carlinker.dtos.*;
import com.carlinker.entities.*;
import com.carlinker.enums.OnboardingStatus;
import com.carlinker.repositories.*;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ExpertOnboardingServiceImpl implements ExpertOnboardingService {
    
    private final ExpertOnboardingRepository onboardingRepository;
    private final ExpertRepository expertRepository;
    private final ExpertLocationRepository locationRepository;
    private final ExpertCertificationRepository certificationRepository;
    private final ExpertServiceRepository serviceRepository;
    
    private final DateTimeFormatter formatter = DateTimeFormatter.ISO_LOCAL_DATE_TIME;

    @Override
    public OnboardingStatusDto getOnboardingStatus(Long expertId) {
        // Get or create onboarding record if missing
        ExpertOnboarding onboarding = onboardingRepository.findByExpertId(expertId)
                .orElseGet(() -> {
                    // Auto-create onboarding record for existing experts
                    ExpertOnboarding newOnboarding = new ExpertOnboarding();
                    newOnboarding.setExpertId(expertId);
                    newOnboarding.setUserId(expertId); // Temporary - should get from expert entity
                    newOnboarding.setStatus(OnboardingStatus.PENDING);
                    newOnboarding.setStartedAt(LocalDateTime.now());
                    newOnboarding.setCurrentStep(1);
                    return onboardingRepository.save(newOnboarding);
                });
        return convertToDto(onboarding);
    }

    @Override
    @Transactional
    public OnboardingStatusDto updateStep1Personal(Long expertId, Step1PersonalInfoDto dto) {
        Expert expert = expertRepository.findById(expertId)
                .orElseThrow(() -> new RuntimeException("Expert not found"));
        
        ExpertOnboarding onboarding = onboardingRepository.findByExpertId(expertId)
                .orElseThrow(() -> new RuntimeException("Onboarding record not found"));
        
        // Update expert profile
        expert.setName(dto.getName());
        expert.setPhone(dto.getPhone());
        expert.setPhotoUrl(dto.getPhotoUrl());
        expertRepository.save(expert);
        
        // Update onboarding status
        onboarding.setPersonalInfoCompleted(true);
        onboarding.setCurrentStep(2);
        if (onboarding.getStatus() == OnboardingStatus.PENDING) {
            onboarding.setStatus(OnboardingStatus.IN_PROGRESS);
        }
        onboardingRepository.save(onboarding);
        
        return convertToDto(onboarding);
    }

    @Override
    @Transactional
    public OnboardingStatusDto updateStep2Experience(Long expertId, Step2ExperienceDto dto) {
        Expert expert = expertRepository.findById(expertId)
                .orElseThrow(() -> new RuntimeException("Expert not found"));
        
        ExpertOnboarding onboarding = onboardingRepository.findByExpertId(expertId)
                .orElseThrow(() -> new RuntimeException("Onboarding record not found"));
        
        // Update expert profile
        expert.setYearsOfExperience(dto.getYearsOfExperience());
        expert.setSpecialty(dto.getSpecialty());
        expert.setQualifications(dto.getQualifications());
        expert.setBio(dto.getBio());
        expertRepository.save(expert);
        
        // Update onboarding status
        onboarding.setExperienceCompleted(true);
        onboarding.setCurrentStep(3);
        onboardingRepository.save(onboarding);
        
        return convertToDto(onboarding);
    }

    @Override
    @Transactional
    public OnboardingStatusDto updateStep3Location(Long expertId, Step3LocationDto dto) {
        ExpertOnboarding onboarding = onboardingRepository.findByExpertId(expertId)
                .orElseThrow(() -> new RuntimeException("Onboarding record not found"));
        
        // Delete existing primary location
        locationRepository.findByExpertIdAndIsPrimary(expertId, true)
                .ifPresent(locationRepository::delete);
        
        // Create new location
        ExpertLocation location = new ExpertLocation();
        location.setExpertId(expertId);
        location.setAddressLine1(dto.getAddressLine1());
        location.setAddressLine2(dto.getAddressLine2());
        location.setCity(dto.getCity());
        location.setState(dto.getState());
        location.setPostalCode(dto.getPostalCode());
        location.setCountry(dto.getCountry() != null ? dto.getCountry() : "Tunisia");
        location.setLatitude(dto.getLatitude());
        location.setLongitude(dto.getLongitude());
        location.setServiceRadiusKm(dto.getServiceRadiusKm() != null ? dto.getServiceRadiusKm() : 50);
        location.setIsPrimary(true);
        locationRepository.save(location);
        
        // Update onboarding status
        onboarding.setLocationCompleted(true);
        onboarding.setCurrentStep(4);
        onboardingRepository.save(onboarding);
        
        return convertToDto(onboarding);
    }

    @Override
    @Transactional
    public OnboardingStatusDto updateStep4Certifications(Long expertId, List<Step4CertificationDto> dtos) {
        ExpertOnboarding onboarding = onboardingRepository.findByExpertId(expertId)
                .orElseThrow(() -> new RuntimeException("Onboarding record not found"));
        
        // Delete existing certifications
        List<ExpertCertification> existing = certificationRepository.findByExpertId(expertId);
        certificationRepository.deleteAll(existing);
        
        // Create new certifications
        for (Step4CertificationDto dto : dtos) {
            ExpertCertification cert = new ExpertCertification();
            cert.setExpertId(expertId);
            cert.setCertificateName(dto.getCertificateName());
            cert.setIssuingOrganization(dto.getIssuingOrganization());
            cert.setIssueDate(dto.getIssueDate());
            cert.setExpiryDate(dto.getExpiryDate());
            cert.setDocumentUrl(dto.getDocumentUrl());
            cert.setDescription(dto.getDescription());
            cert.setIsVerified(false);
            certificationRepository.save(cert);
        }
        
        // Update onboarding status
        onboarding.setCertificationsCompleted(true);
        onboarding.setCurrentStep(5);
        onboardingRepository.save(onboarding);
        
        return convertToDto(onboarding);
    }

    @Override
    @Transactional
    public OnboardingStatusDto updateStep5Services(Long expertId, List<Step5ServiceDto> dtos) {
        ExpertOnboarding onboarding = onboardingRepository.findByExpertId(expertId)
                .orElseThrow(() -> new RuntimeException("Onboarding record not found"));
        
        // Delete existing services
        List<ExpertService> existing = serviceRepository.findByExpertId(expertId);
        serviceRepository.deleteAll(existing);
        
        // Create new services
        for (Step5ServiceDto dto : dtos) {
            ExpertService service = new ExpertService();
            service.setExpertId(expertId);
            service.setServiceName(dto.getServiceName());
            service.setDescription(dto.getDescription());
            service.setPrice(dto.getPrice());
            service.setDurationMinutes(dto.getDurationMinutes());
            service.setCategory(dto.getCategory());
            service.setIsActive(true);
            serviceRepository.save(service);
        }
        
        // Update onboarding status
        onboarding.setServicesCompleted(true);
        onboarding.setCurrentStep(6);
        onboardingRepository.save(onboarding);
        
        return convertToDto(onboarding);
    }

    @Override
    @Transactional
    public OnboardingStatusDto completeOnboarding(Long expertId) {
        Expert expert = expertRepository.findById(expertId)
                .orElseThrow(() -> new RuntimeException("Expert not found"));
        
        ExpertOnboarding onboarding = onboardingRepository.findByExpertId(expertId)
                .orElseThrow(() -> new RuntimeException("Onboarding record not found"));
        
        // Verify all steps completed
        if (!onboarding.getPersonalInfoCompleted() ||
            !onboarding.getExperienceCompleted() ||
            !onboarding.getLocationCompleted() ||
            !onboarding.getCertificationsCompleted() ||
            !onboarding.getServicesCompleted()) {
            throw new RuntimeException("All onboarding steps must be completed");
        }
        
        // Mark onboarding as awaiting admin approval
        onboarding.setStatus(OnboardingStatus.AWAITING_APPROVAL);
        onboarding.setCompletedAt(LocalDateTime.now());
        onboarding.setPaymentCompleted(false); // Payment not completed yet
        onboardingRepository.save(onboarding);
        
        // Expert remains inactive until admin approves and assigns subscription
        expert.setIsActive(false);
        expertRepository.save(expert);
        
        return convertToDto(onboarding);
    }

    @Override
    public boolean isOnboardingComplete(Long expertId) {
        return onboardingRepository.findByExpertId(expertId)
                .map(onboarding -> onboarding.getStatus() == OnboardingStatus.COMPLETED)
                .orElse(false);
    }

    private OnboardingStatusDto convertToDto(ExpertOnboarding onboarding) {
        OnboardingStatusDto dto = new OnboardingStatusDto();
        BeanUtils.copyProperties(onboarding, dto);
        
        if (onboarding.getStartedAt() != null) {
            dto.setStartedAt(onboarding.getStartedAt().format(formatter));
        }
        if (onboarding.getCompletedAt() != null) {
            dto.setCompletedAt(onboarding.getCompletedAt().format(formatter));
        }
        
        return dto;
    }
}
