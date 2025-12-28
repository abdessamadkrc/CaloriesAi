package com.food.analysis.service;

import com.food.analysis.dto.AnalysisRequest;
import com.food.analysis.dto.AnalysisResponse;
import com.food.analysis.entity.FoodAnalysis;
import com.food.analysis.repository.FoodAnalysisRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Slf4j
public class FoodAnalysisService {

    private final FoodAnalysisRepository repository;
    private final AiService aiService;
    private final KafkaProducerService kafkaProducerService;

    public AnalysisResponse analyzeFood(AnalysisRequest request) {
        long startTime = System.currentTimeMillis();

        // Step 1: Detect food using LLaVA
        String foodName = aiService.detectFood(request.getImageBase64());

        // Step 2: OPTIMIZED - Get all nutrition data in single LLaMA call
        String fitnessGoal = request.getFitnessGoal();
        Map<String, Object> nutritionData = aiService.getCompleteNutritionAnalysis(foodName, fitnessGoal);

        Integer calories = (Integer) nutritionData.get("calories");
        Integer protein = (Integer) nutritionData.get("protein");
        Integer carbs = (Integer) nutritionData.get("carbs");
        Integer fat = (Integer) nutritionData.get("fat");
        String recommendation = (String) nutritionData.get("recommendation");
        String suitabilityScore = (String) nutritionData.get("score");

        // Step 3: Save to database
        FoodAnalysis analysis = new FoodAnalysis();
        analysis.setUserId(request.getUserId());
        analysis.setFoodName(foodName);
        analysis.setCalories(calories);
        analysis.setProtein(protein);
        analysis.setCarbs(carbs);
        analysis.setFat(fat);
        analysis.setImageUrl("base64-stored");

        analysis = repository.save(analysis);

        // Step 4: Send Kafka event (async, non-blocking)
        kafkaProducerService.sendAnalysisEvent(
                request.getUserId(), foodName, calories);

        long duration = System.currentTimeMillis() - startTime;
        log.info("Food analysis completed in {}ms", duration);

        return new AnalysisResponse(
                analysis.getId(),
                foodName,
                calories,
                protein,
                carbs,
                fat,
                recommendation,
                suitabilityScore,
                String.format("Analysis completed in %.1f seconds", duration / 1000.0));
    }

    public List<FoodAnalysis> getHistory(Long userId) {
        return repository.findByUserId(userId);
    }
}
