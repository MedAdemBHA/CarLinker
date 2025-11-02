package com.carlinker.controllers;

import com.carlinker.dtos.AppointmentDto;
import com.carlinker.entities.User;
import com.carlinker.enums.AppointmentStatus;
import com.carlinker.services.appointment.AppointmentService;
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
@RequestMapping("/api/user/appointments")
@RequiredArgsConstructor
public class AppointmentController {
    
    private final AppointmentService appointmentService;
    private final UserService userService;

    @PostMapping
    public ResponseEntity<?> createAppointment(@RequestBody AppointmentDto appointmentDto) {
        try {
            Long userId = getUserIdFromAuthentication();
            AppointmentDto createdAppointment = appointmentService.createAppointment(appointmentDto, userId);
            return new ResponseEntity<>(createdAppointment, HttpStatus.CREATED);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping
    public ResponseEntity<?> getMyAppointments() {
        try {
            Long userId = getUserIdFromAuthentication();
            List<AppointmentDto> appointments = appointmentService.getMyAppointments(userId);
            return new ResponseEntity<>(appointments, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getAppointmentById(@PathVariable Long id) {
        try {
            AppointmentDto appointment = appointmentService.getAppointmentById(id);
            return new ResponseEntity<>(appointment, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateAppointment(@PathVariable Long id, @RequestBody AppointmentDto appointmentDto) {
        try {
            Long userId = getUserIdFromAuthentication();
            AppointmentDto updatedAppointment = appointmentService.updateAppointment(id, appointmentDto, userId);
            return new ResponseEntity<>(updatedAppointment, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteAppointment(@PathVariable Long id) {
        try {
            Long userId = getUserIdFromAuthentication();
            appointmentService.deleteAppointment(id, userId);
            return new ResponseEntity<>("Appointment cancelled successfully", HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateAppointmentStatus(
            @PathVariable Long id, 
            @RequestParam AppointmentStatus status) {
        try {
            Long userId = getUserIdFromAuthentication();
            AppointmentDto updatedAppointment = appointmentService.updateAppointmentStatus(id, status, userId);
            return new ResponseEntity<>(updatedAppointment, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping("/car/{carId}")
    public ResponseEntity<?> getAppointmentsByCarId(@PathVariable Long carId) {
        try {
            List<AppointmentDto> appointments = appointmentService.getAppointmentsByCarId(carId);
            return new ResponseEntity<>(appointments, HttpStatus.OK);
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
