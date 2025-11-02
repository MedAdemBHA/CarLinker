package com.carlinker.controllers;

import com.carlinker.dtos.ExpertDto;
import com.carlinker.entities.User;
import com.carlinker.services.expert.ExpertService;
import com.carlinker.services.jwt.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/expert")
@RequiredArgsConstructor
public class ExpertProfileController {
    
    private final ExpertService expertService;
    private final UserService userService;

    @GetMapping("/profile")
    public ResponseEntity<?> getMyExpertProfile() {
        try {
            String userEmail = getUserEmailFromAuthentication();
            User user = userService.getUserByEmail(userEmail);
            
            // Find expert by email
            ExpertDto expert = expertService.getExpertByEmail(user.getEmail());
            return new ResponseEntity<>(expert, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
        }
    }

    @PutMapping("/profile")
    public ResponseEntity<?> updateMyExpertProfile(@RequestBody ExpertDto expertDto) {
        try {
            String userEmail = getUserEmailFromAuthentication();
            User user = userService.getUserByEmail(userEmail);
            
            // Find expert by email and update
            ExpertDto currentExpert = expertService.getExpertByEmail(user.getEmail());
            ExpertDto updatedExpert = expertService.updateExpert(currentExpert.getId(), expertDto);
            return new ResponseEntity<>(updatedExpert, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    private String getUserEmailFromAuthentication() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        return authentication.getName();
    }
}
