package com.carlinker.services.expert;

import com.carlinker.dtos.ExpertDto;

import java.util.List;

public interface ExpertService {
    ExpertDto createExpert(ExpertDto expertDto);
    ExpertDto updateExpert(Long expertId, ExpertDto expertDto);
    void deleteExpert(Long expertId);
    ExpertDto getExpertById(Long expertId);
    ExpertDto getExpertByEmail(String email);
    List<ExpertDto> getAllExperts();
    List<ExpertDto> getActiveExperts();
    ExpertDto toggleExpertStatus(Long expertId);
}
