package com.carlinker.services.appointment;

import com.carlinker.dtos.AppointmentDto;
import com.carlinker.enums.AppointmentStatus;

import java.util.List;

public interface AppointmentService {
    AppointmentDto createAppointment(AppointmentDto appointmentDto, Long buyerId);
    AppointmentDto updateAppointment(Long appointmentId, AppointmentDto appointmentDto, Long userId);
    void deleteAppointment(Long appointmentId, Long userId);
    AppointmentDto getAppointmentById(Long appointmentId);
    List<AppointmentDto> getMyAppointments(Long userId);
    List<AppointmentDto> getAppointmentsByCarId(Long carId);
    AppointmentDto updateAppointmentStatus(Long appointmentId, AppointmentStatus status, Long userId);
}
