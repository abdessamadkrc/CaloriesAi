package com.food.analysis.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AnalysisRequest {
    private Long userId;
    private String imageBase64;
    private String fitnessGoal; // MUSCLE_GAIN, FAT_LOSS, MAINTENANCE, WEIGHT_GAIN
}
