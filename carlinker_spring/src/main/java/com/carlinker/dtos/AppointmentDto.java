package com.carlinker.dtos;

import com.carlinker.enums.AppointmentStatus;
import com.carlinker.enums.AppointmentType;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalTime;

@Data
public class AppointmentDto {
    private Long id;
    private Long buyerId;
    private String buyerName;
    private String buyerEmail;
    private String buyerPhone;
    
    private Long carId;
    private String carManufacturer;
    private String carModel;
    private String carYear;
    private Long carPrice;
    private String carImageUrl;
    
    private Long sellerId;
    private String sellerName;
    private String sellerEmail;
    private String sellerPhone;
    
    private AppointmentType type;
    private AppointmentStatus status;
    private LocalDate appointmentDate;
    private LocalTime appointmentTime;
    private String location;
    private String notes;
}
