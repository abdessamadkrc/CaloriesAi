package com.food.analysis.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class AnalysisResponse {
    private Long id;
    private String foodName;
    private Integer calories;
    private Integer protein;
    private Integer carbs;
    private Integer fat;
    private String fitnessRecommendation;
    private String suitabilityScore; // EXCELLENT, GOOD, MODERATE, POOR
    private String message;
}
