package com.carlinker.entities;


import com.carlinker.enums.OptionType;
import com.carlinker.enums.TransmissionType;
import jakarta.persistence.*;
import lombok.Data;

import java.util.List;


@Entity
@Data
@Table(name ="Car")
public class Car {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id; // Changed primitive type to wrapper type

    private String manufacturer;
    private String model;
    private String mileage;
    private String color;
    private String fuelType;
    private Long price;
    private String year;
    private Boolean status;
    @ElementCollection
    @Enumerated(EnumType.STRING)
    private List<OptionType> option;
    private TransmissionType transmission;

    private String description;
    private String location;

    @ElementCollection
    private List<String> imageFiles;


    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

}

