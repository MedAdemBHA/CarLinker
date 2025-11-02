package com.carlinker.services.consultation;

import com.carlinker.dtos.ConsultationDto;
import com.carlinker.enums.ConsultationStatus;

import java.util.List;

public interface ConsultationService {
    ConsultationDto createConsultation(ConsultationDto consultationDto, Long userId);
    ConsultationDto updateConsultation(Long consultationId, ConsultationDto consultationDto, Long userId);
    void deleteConsultation(Long consultationId, Long userId);
    ConsultationDto getConsultationById(Long consultationId);
    List<ConsultationDto> getMyConsultations(Long userId);
    ConsultationDto updateConsultationStatus(Long consultationId, ConsultationStatus status);
}
