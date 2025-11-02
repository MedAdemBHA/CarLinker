package com.carlinker.repositories;

import com.carlinker.entities.Expert;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ExpertRepository extends JpaRepository<Expert, Long> {
    List<Expert> findByIsActive(Boolean isActive);
    Optional<Expert> findByEmail(String email);
    List<Expert> findBySpecialtyContainingIgnoreCase(String specialty);
}
