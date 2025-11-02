package com.carlinker.entities;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Entity
@Table(name = "expert_locations")
@Data
public class ExpertLocation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private Long expertId;
    
    @Column(nullable = false, length = 255)
    private String addressLine1;
    
    @Column(length = 255)
    private String addressLine2;
    
    @Column(nullable = false, length = 100)
    private String city;
    
    @Column(length = 100)
    private String state;
    
    @Column(length = 20)
    private String postalCode;
    
    @Column(length = 100)
    private String country = "Tunisia";
    
    private Double latitude;
    private Double longitude;
    
    private Boolean isPrimary = true;
    
    // Service area radius in kilometers
    private Integer serviceRadiusKm = 50;
    
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
    
    private LocalDateTime updatedAt = LocalDateTime.now();
    
    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}
