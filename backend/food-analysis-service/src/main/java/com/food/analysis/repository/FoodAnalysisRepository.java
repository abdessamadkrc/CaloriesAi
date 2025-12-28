package com.food.analysis.repository;

import com.food.analysis.entity.FoodAnalysis;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface FoodAnalysisRepository extends JpaRepository<FoodAnalysis, Long> {
    List<FoodAnalysis> findByUserId(Long userId);
}
