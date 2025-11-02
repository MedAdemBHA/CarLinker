package com.carlinker.entities;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "expert_certifications")
@Data
public class ExpertCertification {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private Long expertId;
    
    @Column(nullable = false, length = 255)
    private String certificateName;
    
    @Column(length = 255)
    private String issuingOrganization;
    
    private LocalDate issueDate;
    private LocalDate expiryDate;
    
    @Column(length = 500)
    private String documentUrl; // URL to uploaded certificate
    
    private Boolean isVerified = false;
    
    @Column(length = 1000)
    private String description;
    
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
    
    private LocalDateTime updatedAt = LocalDateTime.now();
    
    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}
