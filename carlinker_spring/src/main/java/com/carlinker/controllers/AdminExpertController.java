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
@RequestMapping("/api/admin/experts")
@RequiredArgsConstructor
public class AdminExpertController {
    
    private final ExpertService expertService;

    @PostMapping
    public ResponseEntity<?> createExpert(@RequestBody ExpertDto expertDto) {
        try {
            ExpertDto createdExpert = expertService.createExpert(expertDto);
            return new ResponseEntity<>(createdExpert, HttpStatus.CREATED);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping
    public ResponseEntity<?> getAllExperts() {
        try {
            List<ExpertDto> experts = expertService.getAllExperts();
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

    @PutMapping("/{id}")
    public ResponseEntity<?> updateExpert(@PathVariable Long id, @RequestBody ExpertDto expertDto) {
        try {
            ExpertDto updatedExpert = expertService.updateExpert(id, expertDto);
            return new ResponseEntity<>(updatedExpert, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteExpert(@PathVariable Long id) {
        try {
            expertService.deleteExpert(id);
            return new ResponseEntity<>("Expert deleted successfully", HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @PutMapping("/{id}/toggle-status")
    public ResponseEntity<?> toggleExpertStatus(@PathVariable Long id) {
        try {
            ExpertDto expert = expertService.toggleExpertStatus(id);
            return new ResponseEntity<>(expert, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }
}
