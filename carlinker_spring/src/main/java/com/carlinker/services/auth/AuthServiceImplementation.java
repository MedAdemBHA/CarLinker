package com.carlinker.services.auth;

import com.carlinker.dtos.SignupRequest;
import com.carlinker.entities.Expert;
import com.carlinker.entities.ExpertOnboarding;
import com.carlinker.entities.User;
import com.carlinker.enums.OnboardingStatus;
import com.carlinker.enums.UserRole;
import com.carlinker.repositories.ExpertOnboardingRepository;
import com.carlinker.repositories.ExpertRepository;
import com.carlinker.repositories.UserRepo;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AuthServiceImplementation implements AuthService {
    private final UserRepo userRepo;
    private final ExpertRepository expertRepository;
    private final ExpertOnboardingRepository expertOnboardingRepository;



    @PostConstruct
    public void createAdminAccount(){
        User adminAccount = userRepo.findByUserRole(UserRole.ADMIN);
        if (adminAccount==null){
            User user = new User();
            user.setName("admin");
            user.setEmail("admin@test.com");
            user.setPassword(new BCryptPasswordEncoder().encode("admin"));
            user.setUserRole(UserRole.ADMIN);
            userRepo.save(user);

        }
    }


    @Override
    public String createUser(SignupRequest signupRequest) {
        List<User> existingUsers = userRepo.findByEmail(signupRequest.getEmail());

        if (!existingUsers.isEmpty()) {
            throw new RuntimeException( "Email already in use. Please choose a different email.");
        }

        User user = new User();
        user.setName(signupRequest.getName());
        user.setEmail(signupRequest.getEmail());
        user.setActive(false);
        user.setPassword(new BCryptPasswordEncoder().encode(signupRequest.getPassword()));
        
        // Set user role from request, default to USER if not specified
        UserRole role = UserRole.USER;
        if (signupRequest.getUserRole() != null) {
            try {
                role = UserRole.valueOf(signupRequest.getUserRole().toUpperCase());
            } catch (IllegalArgumentException e) {
                role = UserRole.USER;
            }
        }
        user.setUserRole(role);

        userRepo.save(user);

        // If user registered as EXPERT, create expert profile and onboarding record
        if (role == UserRole.EXPERT) {
            Expert expert = new Expert();
            expert.setName(signupRequest.getName());
            expert.setEmail(signupRequest.getEmail());
            expert.setPhone(""); // Will be updated during onboarding
            expert.setSpecialty("General Automotive"); // Default specialty
            expert.setQualifications("To be updated"); // Will be updated during onboarding
            expert.setBio("Expert profile - please complete onboarding");
            expert.setYearsOfExperience(0); // Will be updated during onboarding
            expert.setIsActive(false); // Inactive until admin approves AND onboarding is complete
            expert.setPhotoUrl(null);
            
            Expert savedExpert = expertRepository.save(expert);
            
            // Create onboarding record
            ExpertOnboarding onboarding = new ExpertOnboarding();
            onboarding.setExpertId(savedExpert.getId());
            onboarding.setUserId(user.getId());
            onboarding.setStatus(OnboardingStatus.PENDING);
            onboarding.setStartedAt(LocalDateTime.now());
            onboarding.setCurrentStep(1);
            
            expertOnboardingRepository.save(onboarding);
        }

        // Return success message
        return "User registered successfully";
    }

}
