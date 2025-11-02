package com.carlinker.services.consultation;

import com.carlinker.dtos.ConsultationDto;
import com.carlinker.entities.Consultation;
import com.carlinker.entities.Expert;
import com.carlinker.entities.User;
import com.carlinker.enums.ConsultationStatus;
import com.carlinker.repositories.ConsultationRepository;
import com.carlinker.repositories.ExpertRepository;
import com.carlinker.repositories.UserRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ConsultationServiceImpl implements ConsultationService {
    
    private final ConsultationRepository consultationRepository;
    private final ExpertRepository expertRepository;
    private final UserRepo userRepo;

    @Override
    public ConsultationDto createConsultation(ConsultationDto consultationDto, Long userId) {
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Expert expert = expertRepository.findById(consultationDto.getExpertId())
                .orElseThrow(() -> new RuntimeException("Expert not found"));
        
        // Prevent users from booking consultations/test drives with themselves
        if (expert.getEmail().equals(user.getEmail())) {
            throw new RuntimeException("You cannot book an appointment with yourself");
        }
        
        // Additional validation for test drives - check if user is the car owner
        if ("TEST_DRIVE".equals(consultationDto.getInspectionType())) {
            // You can add additional logic here to verify car ownership if needed
            if (expert.getEmail().equals(user.getEmail())) {
                throw new RuntimeException("You cannot book a test drive for your own car");
            }
        }
        
        if (!expert.getIsActive()) {
            throw new RuntimeException("This expert is not currently available");
        }
        
        Consultation consultation = new Consultation();
        consultation.setUser(user);
        consultation.setExpert(expert);
        consultation.setStatus(ConsultationStatus.PENDING);
        consultation.setConsultationDate(consultationDto.getConsultationDate());
        consultation.setConsultationTime(consultationDto.getConsultationTime());
        consultation.setMessage(consultationDto.getMessage());
        consultation.setInspectionType(consultationDto.getInspectionType());
        consultation.setCarLocation(consultationDto.getCarLocation());
        
        Consultation savedConsultation = consultationRepository.save(consultation);
        return convertToDto(savedConsultation);
    }

    @Override
    public ConsultationDto updateConsultation(Long consultationId, ConsultationDto consultationDto, Long userId) {
        Consultation consultation = consultationRepository.findById(consultationId)
                .orElseThrow(() -> new RuntimeException("Consultation not found"));
        
        long userIdValue = userId;
        if (consultation.getUser().getId() != userIdValue) {
            throw new RuntimeException("Unauthorized to update this consultation");
        }
        
        consultation.setConsultationDate(consultationDto.getConsultationDate());
        consultation.setConsultationTime(consultationDto.getConsultationTime());
        consultation.setMessage(consultationDto.getMessage());
        
        Consultation updatedConsultation = consultationRepository.save(consultation);
        return convertToDto(updatedConsultation);
    }

    @Override
    public void deleteConsultation(Long consultationId, Long userId) {
        Consultation consultation = consultationRepository.findById(consultationId)
                .orElseThrow(() -> new RuntimeException("Consultation not found"));
        
        long userIdValue = userId;
        if (consultation.getUser().getId() != userIdValue) {
            throw new RuntimeException("Unauthorized to delete this consultation");
        }
        
        consultationRepository.delete(consultation);
    }

    @Override
    public ConsultationDto getConsultationById(Long consultationId) {
        Consultation consultation = consultationRepository.findById(consultationId)
                .orElseThrow(() -> new RuntimeException("Consultation not found"));
        return convertToDto(consultation);
    }

    @Override
    public List<ConsultationDto> getMyConsultations(Long userId) {
        List<Consultation> consultations = consultationRepository.findByUserId(userId);
        return consultations.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @Override
    public ConsultationDto updateConsultationStatus(Long consultationId, ConsultationStatus status) {
        Consultation consultation = consultationRepository.findById(consultationId)
                .orElseThrow(() -> new RuntimeException("Consultation not found"));
        
        consultation.setStatus(status);
        Consultation updatedConsultation = consultationRepository.save(consultation);
        return convertToDto(updatedConsultation);
    }

    private ConsultationDto convertToDto(Consultation consultation) {
        ConsultationDto dto = new ConsultationDto();
        dto.setId(consultation.getId());
        
        dto.setUserId(consultation.getUser().getId());
        dto.setUserName(consultation.getUser().getName());
        dto.setUserEmail(consultation.getUser().getEmail());
        dto.setUserPhone(consultation.getUser().getPhone());
        
        dto.setExpertId(consultation.getExpert().getId());
        dto.setExpertName(consultation.getExpert().getName());
        dto.setExpertEmail(consultation.getExpert().getEmail());
        dto.setExpertPhone(consultation.getExpert().getPhone());
        dto.setExpertSpecialty(consultation.getExpert().getSpecialty());
        dto.setExpertPhotoUrl(consultation.getExpert().getPhotoUrl());
        
        dto.setStatus(consultation.getStatus());
        dto.setConsultationDate(consultation.getConsultationDate());
        dto.setConsultationTime(consultation.getConsultationTime());
        dto.setMessage(consultation.getMessage());
        dto.setExpertResponse(consultation.getExpertResponse());
        
        return dto;
    }
}
