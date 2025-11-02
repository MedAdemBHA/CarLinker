package com.carlinker.dtos;

import lombok.Data;

@Data
public class Step5ServiceDto {
    private Long id;
    private String serviceName;
    private String description;
    private Double price;
    private Integer durationMinutes;
    private String category;
}
