package com.carlinker.dtos;

import lombok.Data;

import java.time.LocalDate;

@Data
public class Step4CertificationDto {
    private Long id;
    private String certificateName;
    private String issuingOrganization;
    private LocalDate issueDate;
    private LocalDate expiryDate;
    private String documentUrl;
    private String description;
}
