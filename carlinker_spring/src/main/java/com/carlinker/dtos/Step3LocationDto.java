package com.carlinker.dtos;

import lombok.Data;

@Data
public class Step3LocationDto {
    private String addressLine1;
    private String addressLine2;
    private String city;
    private String state;
    private String postalCode;
    private String country;
    private Double latitude;
    private Double longitude;
    private Integer serviceRadiusKm;
}
