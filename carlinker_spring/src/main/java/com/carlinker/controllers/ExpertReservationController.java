package com.carlinker.controllers;

import com.carlinker.entities.Consultation;
import com.carlinker.entities.Expert;
import com.carlinker.entities.User;
import com.carlinker.enums.ConsultationStatus;
import com.carlinker.repositories.ConsultationRepository;
import com.carlinker.repositories.ExpertRepository;
import com.carlinker.repositories.UserRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/expert/reservations")
@RequiredArgsConstructor
public class ExpertReservationController {
    
    private final UserRepo userRepository;
    private final ExpertRepository expertRepository;
    private final ConsultationRepository consultationRepository;

    @GetMapping
    public ResponseEntity<?> getExpertReservations(Authentication authentication) {
        try {
            String email = authentication.getName();
            User user = userRepository.findFirstByEmail(email).orElse(null);
            
            if (user == null) {
                return new ResponseEntity<>("User not found", HttpStatus.NOT_FOUND);
            }

            // Find expert by user email
            Expert expert = expertRepository.findByEmail(email).orElse(null);
            if (expert == null) {
                return new ResponseEntity<>("Expert profile not found", HttpStatus.NOT_FOUND);
            }

            // Get all consultations for this expert
            List<Consultation> consultations = consultationRepository.findByExpertId(expert.getId());
            
            // Convert to DTOs with customer info and inspection details
            List<Map<String, Object>> reservationDtos = consultations.stream().map(c -> {
                Map<String, Object> dto = new HashMap<>();
                dto.put("id", c.getId());
                dto.put("expertId", c.getExpert().getId());
                dto.put("userId", c.getUser().getId());
                dto.put("userName", c.getUser().getName());
                dto.put("userEmail", c.getUser().getEmail());
                dto.put("serviceType", "Consultation");
                dto.put("scheduledDate", c.getConsultationDate().toString());
                dto.put("scheduledTime", c.getConsultationTime().toString());
                dto.put("status", c.getStatus().toString());
                dto.put("notes", c.getMessage());
                dto.put("createdAt", c.getConsultationDate().toString());
                
                // Add inspection type and location
                dto.put("inspectionType", c.getInspectionType() != null ? c.getInspectionType() : "CONSULTATION");
                dto.put("carLocation", c.getCarLocation());
                
                return dto;
            }).collect(Collectors.toList());
            
            return new ResponseEntity<>(reservationDtos, HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>("Error: " + e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @PutMapping("/{reservationId}/approve")
    public ResponseEntity<?> approveReservation(
            @PathVariable Long reservationId,
            Authentication authentication) {
        try {
            String email = authentication.getName();
            Expert expert = expertRepository.findByEmail(email).orElse(null);
            
            if (expert == null) {
                return new ResponseEntity<>("Expert not found", HttpStatus.NOT_FOUND);
            }

            Consultation consultation = consultationRepository.findById(reservationId)
                    .orElseThrow(() -> new RuntimeException("Consultation not found"));
            
            // Verify consultation belongs to this expert
            if (!consultation.getExpert().getId().equals(expert.getId())) {
                return new ResponseEntity<>("Unauthorized", HttpStatus.FORBIDDEN);
            }
            
            // Update status to CONFIRMED
            consultation.setStatus(ConsultationStatus.CONFIRMED);
            consultationRepository.save(consultation);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Reservation approved successfully");
            response.put("reservationId", reservationId);
            
            return new ResponseEntity<>(response, HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>("Error: " + e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @PutMapping("/{reservationId}/reject")
    public ResponseEntity<?> rejectReservation(
            @PathVariable Long reservationId,
            Authentication authentication) {
        try {
            String email = authentication.getName();
            Expert expert = expertRepository.findByEmail(email).orElse(null);
            
            if (expert == null) {
                return new ResponseEntity<>("Expert not found", HttpStatus.NOT_FOUND);
            }

            Consultation consultation = consultationRepository.findById(reservationId)
                    .orElseThrow(() -> new RuntimeException("Consultation not found"));
            
            // Verify consultation belongs to this expert
            if (!consultation.getExpert().getId().equals(expert.getId())) {
                return new ResponseEntity<>("Unauthorized", HttpStatus.FORBIDDEN);
            }
            
            // Update status to CANCELLED
            consultation.setStatus(ConsultationStatus.CANCELLED);
            consultationRepository.save(consultation);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Reservation rejected");
            response.put("reservationId", reservationId);
            
            return new ResponseEntity<>(response, HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>("Error: " + e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @PutMapping("/{reservationId}/complete")
    public ResponseEntity<?> completeReservation(
            @PathVariable Long reservationId,
            Authentication authentication) {
        try {
            String email = authentication.getName();
            Expert expert = expertRepository.findByEmail(email).orElse(null);
            
            if (expert == null) {
                return new ResponseEntity<>("Expert not found", HttpStatus.NOT_FOUND);
            }

            Consultation consultation = consultationRepository.findById(reservationId)
                    .orElseThrow(() -> new RuntimeException("Consultation not found"));
            
            // Verify consultation belongs to this expert
            if (!consultation.getExpert().getId().equals(expert.getId())) {
                return new ResponseEntity<>("Unauthorized", HttpStatus.FORBIDDEN);
            }
            
            // Update status to COMPLETED
            consultation.setStatus(ConsultationStatus.COMPLETED);
            consultationRepository.save(consultation);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Reservation marked as completed");
            response.put("reservationId", reservationId);
            
            return new ResponseEntity<>(response, HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>("Error: " + e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }
}
