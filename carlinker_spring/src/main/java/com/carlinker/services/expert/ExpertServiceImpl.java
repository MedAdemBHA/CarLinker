package com.carlinker.services.expert;

import com.carlinker.dtos.ExpertDto;
import com.carlinker.entities.Expert;
import com.carlinker.repositories.ExpertRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ExpertServiceImpl implements ExpertService {
    
    private final ExpertRepository expertRepository;

    @Override
    public ExpertDto createExpert(ExpertDto expertDto) {
        // Check if email already exists
        if (expertRepository.findByEmail(expertDto.getEmail()).isPresent()) {
            throw new RuntimeException("Expert with this email already exists");
        }
        
        Expert expert = new Expert();
        BeanUtils.copyProperties(expertDto, expert);
        expert.setIsActive(true);
        
        Expert savedExpert = expertRepository.save(expert);
        return convertToDto(savedExpert);
    }

    @Override
    public ExpertDto updateExpert(Long expertId, ExpertDto expertDto) {
        Expert expert = expertRepository.findById(expertId)
                .orElseThrow(() -> new RuntimeException("Expert not found"));
        
        // Check if email is being changed and if it already exists
        if (!expert.getEmail().equals(expertDto.getEmail())) {
            if (expertRepository.findByEmail(expertDto.getEmail()).isPresent()) {
                throw new RuntimeException("Expert with this email already exists");
            }
        }
        
        expert.setName(expertDto.getName());
        expert.setEmail(expertDto.getEmail());
        expert.setPhone(expertDto.getPhone());
        expert.setSpecialty(expertDto.getSpecialty());
        expert.setQualifications(expertDto.getQualifications());
        expert.setBio(expertDto.getBio());
        expert.setPhotoUrl(expertDto.getPhotoUrl());
        expert.setYearsOfExperience(expertDto.getYearsOfExperience());
        
        Expert updatedExpert = expertRepository.save(expert);
        return convertToDto(updatedExpert);
    }

    @Override
    public void deleteExpert(Long expertId) {
        Expert expert = expertRepository.findById(expertId)
                .orElseThrow(() -> new RuntimeException("Expert not found"));
        expertRepository.delete(expert);
    }

    @Override
    public ExpertDto getExpertById(Long expertId) {
        Expert expert = expertRepository.findById(expertId)
                .orElseThrow(() -> new RuntimeException("Expert not found"));
        return convertToDto(expert);
    }

    @Override
    public ExpertDto getExpertByEmail(String email) {
        Expert expert = expertRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Expert not found with email: " + email));
        return convertToDto(expert);
    }

    @Override
    public List<ExpertDto> getAllExperts() {
        List<Expert> experts = expertRepository.findAll();
        return experts.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<ExpertDto> getActiveExperts() {
        List<Expert> experts = expertRepository.findByIsActive(true);
        return experts.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @Override
    public ExpertDto toggleExpertStatus(Long expertId) {
        Expert expert = expertRepository.findById(expertId)
                .orElseThrow(() -> new RuntimeException("Expert not found"));
        expert.setIsActive(!expert.getIsActive());
        Expert updatedExpert = expertRepository.save(expert);
        return convertToDto(updatedExpert);
    }

    private ExpertDto convertToDto(Expert expert) {
        ExpertDto dto = new ExpertDto();
        BeanUtils.copyProperties(expert, dto);
        return dto;
    }
}
