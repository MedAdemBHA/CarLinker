package com.carlinker.entities;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "experts")
public class Expert {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(unique = true, nullable = false)
    private String email;

    private String phone;

    @Column(nullable = false)
    private String specialty;

    @Column(length = 1000)
    private String qualifications;

    @Column(length = 2000)
    private String bio;

    private String photoUrl;

    private Boolean isActive = true;

    private Integer yearsOfExperience;
}
