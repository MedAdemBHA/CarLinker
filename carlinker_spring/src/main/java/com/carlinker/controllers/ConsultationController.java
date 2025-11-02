package com.carlinker.controllers;

import com.carlinker.dtos.ConsultationDto;
import com.carlinker.entities.User;
import com.carlinker.enums.ConsultationStatus;
import com.carlinker.services.consultation.ConsultationService;
import com.carlinker.services.jwt.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/user/consultations")
@RequiredArgsConstructor
public class ConsultationController {
    
    private final ConsultationService consultationService;
    private final UserService userService;

    @PostMapping
    public ResponseEntity<?> createConsultation(@RequestBody ConsultationDto consultationDto) {
        try {
            Long userId = getUserIdFromAuthentication();
            ConsultationDto createdConsultation = consultationService.createConsultation(consultationDto, userId);
            return new ResponseEntity<>(createdConsultation, HttpStatus.CREATED);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping
    public ResponseEntity<?> getMyConsultations() {
        try {
            Long userId = getUserIdFromAuthentication();
            List<ConsultationDto> consultations = consultationService.getMyConsultations(userId);
            return new ResponseEntity<>(consultations, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getConsultationById(@PathVariable Long id) {
        try {
            ConsultationDto consultation = consultationService.getConsultationById(id);
            return new ResponseEntity<>(consultation, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateConsultation(@PathVariable Long id, @RequestBody ConsultationDto consultationDto) {
        try {
            Long userId = getUserIdFromAuthentication();
            ConsultationDto updatedConsultation = consultationService.updateConsultation(id, consultationDto, userId);
            return new ResponseEntity<>(updatedConsultation, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteConsultation(@PathVariable Long id) {
        try {
            Long userId = getUserIdFromAuthentication();
            consultationService.deleteConsultation(id, userId);
            return new ResponseEntity<>("Consultation cancelled successfully", HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateConsultationStatus(
            @PathVariable Long id,
            @RequestParam ConsultationStatus status) {
        try {
            ConsultationDto updatedConsultation = consultationService.updateConsultationStatus(id, status);
            return new ResponseEntity<>(updatedConsultation, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    private Long getUserIdFromAuthentication() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String userEmail = authentication.getName();
        User user = userService.getUserByEmail(userEmail);
        return user.getId();
    }
}
