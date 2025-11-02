package com.carlinker.entities;

import com.carlinker.enums.ConsultationStatus;
import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Data
@Table(name = "consultations")
public class Consultation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne
    @JoinColumn(name = "expert_id", nullable = false)
    private Expert expert;

    @Enumerated(EnumType.STRING)
    private ConsultationStatus status;

    private LocalDate consultationDate;
    private LocalTime consultationTime;

    @Column(length = 2000)
    private String message;

    @Column(length = 2000)
    private String expertResponse;
    
    @Column(length = 50)
    private String inspectionType; // "REMOTE", "GARAGE", "TEST_DRIVE"
    
    private String carLocation; // For remote inspections
}
