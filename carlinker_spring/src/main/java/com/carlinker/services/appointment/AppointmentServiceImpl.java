package com.carlinker.services.appointment;

import com.carlinker.dtos.AppointmentDto;
import com.carlinker.entities.Appointment;
import com.carlinker.entities.Car;
import com.carlinker.entities.User;
import com.carlinker.enums.AppointmentStatus;
import com.carlinker.repositories.AppointmentRepository;
import com.carlinker.repositories.CarRepository;
import com.carlinker.repositories.UserRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AppointmentServiceImpl implements AppointmentService {
    
    private final AppointmentRepository appointmentRepository;
    private final CarRepository carRepository;
    private final UserRepo userRepo;

    @Override
    public AppointmentDto createAppointment(AppointmentDto appointmentDto, Long buyerId) {
        User buyer = userRepo.findById(buyerId)
                .orElseThrow(() -> new RuntimeException("Buyer not found"));
        
        Car car = carRepository.findById(appointmentDto.getCarId())
                .orElseThrow(() -> new RuntimeException("Car not found"));
        
        User seller = car.getUser();
        
        Appointment appointment = new Appointment();
        appointment.setBuyer(buyer);
        appointment.setCar(car);
        appointment.setSeller(seller);
        appointment.setType(appointmentDto.getType());
        appointment.setStatus(AppointmentStatus.PENDING);
        appointment.setAppointmentDate(appointmentDto.getAppointmentDate());
        appointment.setAppointmentTime(appointmentDto.getAppointmentTime());
        appointment.setLocation(appointmentDto.getLocation());
        appointment.setNotes(appointmentDto.getNotes());
        
        Appointment savedAppointment = appointmentRepository.save(appointment);
        return convertToDto(savedAppointment);
    }

    @Override
    public AppointmentDto updateAppointment(Long appointmentId, AppointmentDto appointmentDto, Long userId) {
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));
        
        // Only buyer or seller can update
        long userIdValue = userId;
        if (appointment.getBuyer().getId() != userIdValue && 
            appointment.getSeller().getId() != userIdValue) {
            throw new RuntimeException("Unauthorized to update this appointment");
        }
        
        appointment.setAppointmentDate(appointmentDto.getAppointmentDate());
        appointment.setAppointmentTime(appointmentDto.getAppointmentTime());
        appointment.setLocation(appointmentDto.getLocation());
        appointment.setNotes(appointmentDto.getNotes());
        
        Appointment updatedAppointment = appointmentRepository.save(appointment);
        return convertToDto(updatedAppointment);
    }

    @Override
    public void deleteAppointment(Long appointmentId, Long userId) {
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));
        
        // Only buyer can cancel/delete
        long userIdValue = userId;
        if (appointment.getBuyer().getId() != userIdValue) {
            throw new RuntimeException("Only the buyer can cancel this appointment");
        }
        
        appointmentRepository.delete(appointment);
    }

    @Override
    public AppointmentDto getAppointmentById(Long appointmentId) {
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));
        return convertToDto(appointment);
    }

    @Override
    public List<AppointmentDto> getMyAppointments(Long userId) {
        List<Appointment> appointments = appointmentRepository.findByUserId(userId);
        return appointments.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<AppointmentDto> getAppointmentsByCarId(Long carId) {
        List<Appointment> appointments = appointmentRepository.findByCarId(carId);
        return appointments.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @Override
    public AppointmentDto updateAppointmentStatus(Long appointmentId, AppointmentStatus status, Long userId) {
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));
        
        // Only seller can confirm, both can mark as completed
        long userIdValue = userId;
        if (status == AppointmentStatus.CONFIRMED && 
            appointment.getSeller().getId() != userIdValue) {
            throw new RuntimeException("Only the seller can confirm this appointment");
        }
        
        if (status == AppointmentStatus.COMPLETED &&
            appointment.getBuyer().getId() != userIdValue && 
            appointment.getSeller().getId() != userIdValue) {
            throw new RuntimeException("Unauthorized to complete this appointment");
        }
        
        appointment.setStatus(status);
        Appointment updatedAppointment = appointmentRepository.save(appointment);
        return convertToDto(updatedAppointment);
    }

    private AppointmentDto convertToDto(Appointment appointment) {
        AppointmentDto dto = new AppointmentDto();
        dto.setId(appointment.getId());
        
        dto.setBuyerId(appointment.getBuyer().getId());
        dto.setBuyerName(appointment.getBuyer().getName());
        dto.setBuyerEmail(appointment.getBuyer().getEmail());
        dto.setBuyerPhone(appointment.getBuyer().getPhone());
        
        dto.setCarId(appointment.getCar().getId());
        dto.setCarManufacturer(appointment.getCar().getManufacturer());
        dto.setCarModel(appointment.getCar().getModel());
        dto.setCarYear(appointment.getCar().getYear());
        dto.setCarPrice(appointment.getCar().getPrice());
        if (appointment.getCar().getImageFiles() != null && !appointment.getCar().getImageFiles().isEmpty()) {
            dto.setCarImageUrl("/images/" + appointment.getCar().getImageFiles().get(0));
        }
        
        dto.setSellerId(appointment.getSeller().getId());
        dto.setSellerName(appointment.getSeller().getName());
        dto.setSellerEmail(appointment.getSeller().getEmail());
        dto.setSellerPhone(appointment.getSeller().getPhone());
        
        dto.setType(appointment.getType());
        dto.setStatus(appointment.getStatus());
        dto.setAppointmentDate(appointment.getAppointmentDate());
        dto.setAppointmentTime(appointment.getAppointmentTime());
        dto.setLocation(appointment.getLocation());
        dto.setNotes(appointment.getNotes());
        
        return dto;
    }
}
