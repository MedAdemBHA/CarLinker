package com.carlinker.dtos;

import com.carlinker.enums.ConsultationStatus;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalTime;

@Data
public class ConsultationDto {
    private Long id;
    private Long userId;
    private String userName;
    private String userEmail;
    private String userPhone;
    
    private Long expertId;
    private String expertName;
    private String expertEmail;
    private String expertPhone;
    private String expertSpecialty;
    private String expertPhotoUrl;
    
    private ConsultationStatus status;
    private LocalDate consultationDate;
    private LocalTime consultationTime;
    private String message;
    private String expertResponse;
    private String inspectionType; // "REMOTE", "GARAGE", "TEST_DRIVE"
    private String carLocation;
}
