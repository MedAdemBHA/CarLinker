package com.carlinker.controllers;

import com.carlinker.dtos.CarDto;
import com.carlinker.entities.Car;
import com.carlinker.enums.TransmissionType;
import com.carlinker.repositories.CarRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.BeanUtils;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/cars")
@RequiredArgsConstructor
public class CarController {
    private final CarRepository carRepository;

    @GetMapping("/{id}")
    public ResponseEntity<CarDto> getCarById(@PathVariable Long id) {
        try {
            Car car = carRepository.findById(id).orElse(null);
            if (car == null) {
                return ResponseEntity.notFound().build();
            }
            
            CarDto carDto = new CarDto();
            BeanUtils.copyProperties(car, carDto);
            carDto.setId(car.getId());
            carDto.setManufacturer(car.getManufacturer());
            carDto.setModel(car.getModel());
            carDto.setMileage(car.getMileage());
            carDto.setColor(car.getColor());
            carDto.setFuelType(car.getFuelType());
            carDto.setPrice(car.getPrice());
            carDto.setYear(car.getYear());
            carDto.setStatus(car.getStatus());
            carDto.setOption(car.getOption());
            carDto.setTransmission(car.getTransmission());
            carDto.setDescription(car.getDescription());
            carDto.setLocation(car.getLocation());
            carDto.setUserID(car.getUser().getId());
            carDto.setName(car.getUser().getUsername());
            carDto.setPhone(car.getUser().getPhone());
            carDto.setLastLoginDate(car.getUser().getLastLoginDate());
            
            List<String> imagePaths = car.getImageFiles().stream()
                    .map(fileName -> "/images/" + fileName)
                    .collect(Collectors.toList());
            carDto.setImageFiles(imagePaths);
            
            return ResponseEntity.ok(carDto);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }

    @GetMapping("/active")
    public ResponseEntity<List<CarDto>> getActiveCars() {
        try {
            List<Car> cars = carRepository.findByStatus(true);
            List<CarDto> carDtos = new ArrayList<>();

            for (Car car : cars) {
                CarDto carDto = new CarDto();
                BeanUtils.copyProperties(car, carDto);
                // Manually copy each field from Car entity to CarDto
                carDto.setId(car.getId());
                carDto.setManufacturer(car.getManufacturer());
                carDto.setModel(car.getModel());
                carDto.setMileage(car.getMileage());
                carDto.setColor(car.getColor());
                carDto.setFuelType(car.getFuelType());
                carDto.setPrice(car.getPrice());
                carDto.setYear(car.getYear());
                carDto.setStatus(car.getStatus());
                carDto.setOption(car.getOption());
                carDto.setTransmission(car.getTransmission());
                carDto.setDescription(car.getDescription());
                carDto.setLocation(car.getLocation());
                carDto.setUserID(car.getUser().getId());
                carDto.setName(car.getUser().getUsername());
                carDto.setPhone(car.getUser().getPhone());
                carDto.setLastLoginDate(car.getUser().getLastLoginDate());
                List<String> imagePaths = car.getImageFiles().stream()
                        .map(fileName -> "/images/" + fileName)
                        .collect(Collectors.toList());

                carDto.setImageFiles(imagePaths);
                carDtos.add(carDto);
            }

            return ResponseEntity.ok(carDtos);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }
    
    @GetMapping("/search")
    public ResponseEntity<List<CarDto>> searchCars(
            @RequestParam(required = false) String manufacturer,
            @RequestParam(required = false) String model,
            @RequestParam(required = false) Long minPrice,
            @RequestParam(required = false) Long maxPrice,
            @RequestParam(required = false) String location,
            @RequestParam(required = false) String fuelType,
            @RequestParam(required = false) String transmission,
            @RequestParam(required = false) String minYear,
            @RequestParam(required = false) String maxYear
    ) {
        try {
            TransmissionType transmissionType = null;
            if (transmission != null && !transmission.isEmpty()) {
                try {
                    transmissionType = TransmissionType.valueOf(transmission.toUpperCase());
                } catch (IllegalArgumentException e) {
                    // Invalid transmission type, ignore
                }
            }
            
            List<Car> cars = carRepository.searchCars(
                manufacturer, model, minPrice, maxPrice, location, 
                fuelType, transmission, minYear, maxYear
            );
            
            List<CarDto> carDtos = new ArrayList<>();
            for (Car car : cars) {
                CarDto carDto = new CarDto();
                BeanUtils.copyProperties(car, carDto);
                carDto.setId(car.getId());
                carDto.setManufacturer(car.getManufacturer());
                carDto.setModel(car.getModel());
                carDto.setMileage(car.getMileage());
                carDto.setColor(car.getColor());
                carDto.setFuelType(car.getFuelType());
                carDto.setPrice(car.getPrice());
                carDto.setYear(car.getYear());
                carDto.setStatus(car.getStatus());
                carDto.setOption(car.getOption());
                carDto.setTransmission(car.getTransmission());
                carDto.setDescription(car.getDescription());
                carDto.setLocation(car.getLocation());
                carDto.setUserID(car.getUser().getId());
                carDto.setName(car.getUser().getUsername());
                carDto.setPhone(car.getUser().getPhone());
                carDto.setLastLoginDate(car.getUser().getLastLoginDate());
                
                List<String> imagePaths = car.getImageFiles().stream()
                        .map(fileName -> "/images/" + fileName)
                        .collect(Collectors.toList());
                carDto.setImageFiles(imagePaths);
                carDtos.add(carDto);
            }
            
            return ResponseEntity.ok(carDtos);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }
}
