package com.carlinker.controllers;

import com.carlinker.dtos.ExpertDto;
import com.carlinker.services.expert.ExpertService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/experts")
@RequiredArgsConstructor
public class ExpertController {
    
    private final ExpertService expertService;

    @GetMapping
    public ResponseEntity<?> getActiveExperts() {
        try {
            List<ExpertDto> experts = expertService.getActiveExperts();
            return new ResponseEntity<>(experts, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getExpertById(@PathVariable Long id) {
        try {
            ExpertDto expert = expertService.getExpertById(id);
            return new ResponseEntity<>(expert, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
        }
    }
}
