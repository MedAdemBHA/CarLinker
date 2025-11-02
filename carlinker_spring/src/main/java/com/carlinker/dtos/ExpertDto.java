package com.carlinker.dtos;

import lombok.Data;

@Data
public class ExpertDto {
    private Long id;
    private String name;
    private String email;
    private String phone;
    private String specialty;
    private String qualifications;
    private String bio;
    private String photoUrl;
    private Boolean isActive;
    private Integer yearsOfExperience;
}
