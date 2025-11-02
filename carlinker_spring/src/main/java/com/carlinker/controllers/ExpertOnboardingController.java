package com.carlinker.controllers;

import com.carlinker.dtos.*;
import com.carlinker.entities.User;
import com.carlinker.services.jwt.UserService;
import com.carlinker.services.onboarding.ExpertOnboardingService;
import com.carlinker.services.expert.ExpertService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/expert/onboarding")
@RequiredArgsConstructor
public class ExpertOnboardingController {
    
    private final ExpertOnboardingService onboardingService;
    private final ExpertService expertService;
    private final UserService userService;

    @GetMapping("/status")
    public ResponseEntity<?> getOnboardingStatus() {
        try {
            String userEmail = getUserEmailFromAuthentication();
            User user = userService.getUserByEmail(userEmail);
            ExpertDto expert = expertService.getExpertByEmail(user.getEmail());
            
            OnboardingStatusDto status = onboardingService.getOnboardingStatus(expert.getId());
            return new ResponseEntity<>(status, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
        }
    }

    @PutMapping("/step/1")
    public ResponseEntity<?> updateStep1(@RequestBody Step1PersonalInfoDto dto) {
        try {
            Long expertId = getExpertIdFromAuthentication();
            OnboardingStatusDto status = onboardingService.updateStep1Personal(expertId, dto);
            return new ResponseEntity<>(status, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @PutMapping("/step/2")
    public ResponseEntity<?> updateStep2(@RequestBody Step2ExperienceDto dto) {
        try {
            Long expertId = getExpertIdFromAuthentication();
            OnboardingStatusDto status = onboardingService.updateStep2Experience(expertId, dto);
            return new ResponseEntity<>(status, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @PutMapping("/step/3")
    public ResponseEntity<?> updateStep3(@RequestBody Step3LocationDto dto) {
        try {
            Long expertId = getExpertIdFromAuthentication();
            OnboardingStatusDto status = onboardingService.updateStep3Location(expertId, dto);
            return new ResponseEntity<>(status, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @PutMapping("/step/4")
    public ResponseEntity<?> updateStep4(@RequestBody List<Step4CertificationDto> dtos) {
        try {
            Long expertId = getExpertIdFromAuthentication();
            OnboardingStatusDto status = onboardingService.updateStep4Certifications(expertId, dtos);
            return new ResponseEntity<>(status, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @PutMapping("/step/5")
    public ResponseEntity<?> updateStep5(@RequestBody List<Step5ServiceDto> dtos) {
        try {
            Long expertId = getExpertIdFromAuthentication();
            OnboardingStatusDto status = onboardingService.updateStep5Services(expertId, dtos);
            return new ResponseEntity<>(status, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @PostMapping("/complete")
    public ResponseEntity<?> completeOnboarding() {
        try {
            Long expertId = getExpertIdFromAuthentication();
            OnboardingStatusDto status = onboardingService.completeOnboarding(expertId);
            return new ResponseEntity<>(status, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    private String getUserEmailFromAuthentication() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        return authentication.getName();
    }

    private Long getExpertIdFromAuthentication() {
        String userEmail = getUserEmailFromAuthentication();
        User user = userService.getUserByEmail(userEmail);
        ExpertDto expert = expertService.getExpertByEmail(user.getEmail());
        return expert.getId();
    }
}
