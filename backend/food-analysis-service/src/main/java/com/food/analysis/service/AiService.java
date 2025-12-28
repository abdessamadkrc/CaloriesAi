package com.food.analysis.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@Service
@Slf4j
public class AiService {

    private final RestTemplate restTemplate = new RestTemplate();

    @Value("${ai.llava.url}")
    private String llavaUrl;

    @Value("${ai.llama.url}")
    private String llamaUrl;

    // Call LLaVA for food detection from image
    public String detectFood(String imageBase64) {
        try {
            log.info("Calling LLaVA for food detection...");

            Map<String, Object> request = new HashMap<>();
            request.put("model", "llava");
            request.put("prompt",
                    "What food is shown in this image? Reply with just the food name, nothing else. Be specific (e.g., 'pepperoni pizza' not just 'food').");
            request.put("images", List.of(imageBase64));
            request.put("stream", false);

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(request, headers);

            ResponseEntity<Map<String, Object>> response = restTemplate.exchange(
                    llavaUrl, HttpMethod.POST, entity,
                    new org.springframework.core.ParameterizedTypeReference<Map<String, Object>>() {
                    });

            if (response.getBody() != null && response.getBody().containsKey("response")) {
                String foodName = (String) response.getBody().get("response");
                // Clean up the response - take first line and trim
                foodName = foodName.split("\n")[0].trim();
                if (foodName.length() > 50) {
                    foodName = foodName.substring(0, 50);
                }
                log.info("LLaVA detected food: {}", foodName);
                return foodName;
            }

            return "Unknown Food";
        } catch (Exception e) {
            log.error("LLaVA API call failed: {}", e.getMessage());
            return "Unknown Food";
        }
    }

    // Call LLaMA for calorie estimation
    public Integer estimateCalories(String foodName) {
        try {
            log.info("Calling LLaMA for calorie estimation of: {}", foodName);

            Map<String, Object> request = new HashMap<>();
            request.put("model", "llama3.2");
            request.put("prompt", String.format(
                    "Estimate the calories in a typical serving of %s. " +
                            "Reply with ONLY a number (the calorie count), nothing else. " +
                            "For example: 285",
                    foodName));
            request.put("stream", false);

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(request, headers);

            ResponseEntity<Map<String, Object>> response = restTemplate.exchange(
                    llamaUrl, HttpMethod.POST, entity,
                    new org.springframework.core.ParameterizedTypeReference<Map<String, Object>>() {
                    });

            if (response.getBody() != null && response.getBody().containsKey("response")) {
                String calorieStr = (String) response.getBody().get("response");
                // Extract number from response
                calorieStr = calorieStr.replaceAll("[^0-9]", "");
                if (!calorieStr.isEmpty()) {
                    int calories = Integer.parseInt(calorieStr.substring(0, Math.min(4, calorieStr.length())));
                    log.info("LLaMA estimated calories: {}", calories);
                    return calories;
                }
            }

            return 200; // Default fallback
        } catch (Exception e) {
            log.error("LLaMA API call failed: {}", e.getMessage());
            return 200; // Default fallback
        }
    }

    // Call LLaMA for macronutrient estimation (protein, carbs, fat)
    public Map<String, Integer> estimateMacros(String foodName) {
        Map<String, Integer> macros = new HashMap<>();
        macros.put("protein", 10);
        macros.put("carbs", 30);
        macros.put("fat", 10);

        try {
            log.info("Calling LLaMA for macro estimation of: {}", foodName);

            Map<String, Object> request = new HashMap<>();
            request.put("model", "llama3.2");
            request.put("prompt", String.format(
                    "Estimate the macronutrients in grams for a typical serving of %s. " +
                            "Reply with ONLY three numbers separated by commas in this format: protein,carbs,fat " +
                            "For example: 25,45,12 " +
                            "No text, just the three numbers separated by commas.",
                    foodName));
            request.put("stream", false);

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(request, headers);

            ResponseEntity<Map<String, Object>> response = restTemplate.exchange(
                    llamaUrl, HttpMethod.POST, entity,
                    new org.springframework.core.ParameterizedTypeReference<Map<String, Object>>() {
                    });

            if (response.getBody() != null && response.getBody().containsKey("response")) {
                String macroStr = (String) response.getBody().get("response");
                // Parse the comma-separated values
                String[] parts = macroStr.replaceAll("[^0-9,]", "").split(",");
                if (parts.length >= 3) {
                    macros.put("protein", parseNumber(parts[0], 10));
                    macros.put("carbs", parseNumber(parts[1], 30));
                    macros.put("fat", parseNumber(parts[2], 10));
                    log.info("LLaMA estimated macros - protein: {}, carbs: {}, fat: {}",
                            macros.get("protein"), macros.get("carbs"), macros.get("fat"));
                }
            }
        } catch (Exception e) {
            log.error("LLaMA macro estimation failed: {}", e.getMessage());
        }

        return macros;
    }

    private int parseNumber(String str, int defaultValue) {
        try {
            str = str.replaceAll("[^0-9]", "");
            if (!str.isEmpty()) {
                return Integer.parseInt(str.substring(0, Math.min(3, str.length())));
            }
        } catch (Exception e) {
            // ignore
        }
        return defaultValue;
    }

    // OPTIMIZED: Single LLaMA call for complete nutritional analysis
    public Map<String, Object> getCompleteNutritionAnalysis(String foodName, String fitnessGoal) {
        Map<String, Object> result = new HashMap<>();
        // Default values
        result.put("calories", 200);
        result.put("protein", 10);
        result.put("carbs", 30);
        result.put("fat", 10);
        result.put("recommendation", "This food can be part of a balanced diet.");
        result.put("score", "MODERATE");

        if (fitnessGoal == null || fitnessGoal.isEmpty()) {
            fitnessGoal = "MAINTENANCE";
        }

        String goalDescription = switch (fitnessGoal.toUpperCase()) {
            case "MUSCLE_GAIN" -> "building muscle";
            case "FAT_LOSS" -> "losing fat";
            case "WEIGHT_GAIN" -> "gaining weight";
            default -> "maintaining weight";
        };

        try {
            log.info("Calling LLaMA for complete nutrition analysis of: {} (goal: {})", foodName, fitnessGoal);

            Map<String, Object> request = new HashMap<>();
            request.put("model", "llama3.2");
            request.put("prompt", String.format(
                    "Analyze the nutritional content of a typical serving of %s for someone %s.\n" +
                            "Reply in EXACTLY this format with numbers only:\n" +
                            "CALORIES: [number]\n" +
                            "PROTEIN: [number]g\n" +
                            "CARBS: [number]g\n" +
                            "FAT: [number]g\n" +
                            "SCORE: [EXCELLENT/GOOD/MODERATE/POOR]\n" +
                            "ADVICE: [one short sentence]\n" +
                            "Example:\n" +
                            "CALORIES: 285\n" +
                            "PROTEIN: 12g\n" +
                            "CARBS: 35g\n" +
                            "FAT: 10g\n" +
                            "SCORE: GOOD\n" +
                            "ADVICE: Good protein source for muscle building.",
                    foodName, goalDescription));
            request.put("stream", false);

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(request, headers);

            ResponseEntity<Map<String, Object>> response = restTemplate.exchange(
                    llamaUrl, HttpMethod.POST, entity,
                    new org.springframework.core.ParameterizedTypeReference<Map<String, Object>>() {
                    });

            if (response.getBody() != null && response.getBody().containsKey("response")) {
                String aiResponse = (String) response.getBody().get("response");
                log.debug("LLaMA response: {}", aiResponse);

                // Parse the structured response
                String[] lines = aiResponse.split("\n");
                for (String line : lines) {
                    line = line.trim().toUpperCase();
                    if (line.startsWith("CALORIES:")) {
                        result.put("calories", parseNumber(line.replace("CALORIES:", ""), 200));
                    } else if (line.startsWith("PROTEIN:")) {
                        result.put("protein", parseNumber(line.replace("PROTEIN:", ""), 10));
                    } else if (line.startsWith("CARBS:")) {
                        result.put("carbs", parseNumber(line.replace("CARBS:", ""), 30));
                    } else if (line.startsWith("FAT:")) {
                        result.put("fat", parseNumber(line.replace("FAT:", ""), 10));
                    } else if (line.startsWith("SCORE:")) {
                        String score = line.replace("SCORE:", "").trim();
                        if (score.contains("EXCELLENT"))
                            result.put("score", "EXCELLENT");
                        else if (score.contains("GOOD"))
                            result.put("score", "GOOD");
                        else if (score.contains("POOR"))
                            result.put("score", "POOR");
                        else
                            result.put("score", "MODERATE");
                    } else if (line.startsWith("ADVICE:")) {
                        result.put("recommendation",
                                aiResponse.substring(aiResponse.toUpperCase().indexOf("ADVICE:") + 7).split("\n")[0]
                                        .trim());
                    }
                }

                log.info("Complete analysis - cal: {}, p: {}g, c: {}g, f: {}g, score: {}",
                        result.get("calories"), result.get("protein"), result.get("carbs"),
                        result.get("fat"), result.get("score"));
            }
        } catch (Exception e) {
            log.error("Complete nutrition analysis failed: {}", e.getMessage());
        }

        return result;
    }

    // Call LLaMA for fitness recommendation based on food and goal
    public Map<String, String> getFitnessRecommendation(String foodName, Integer calories,
            Integer protein, Integer carbs, Integer fat, String fitnessGoal) {

        Map<String, String> result = new HashMap<>();
        result.put("recommendation", "This food can be part of a balanced diet.");
        result.put("score", "MODERATE");

        if (fitnessGoal == null || fitnessGoal.isEmpty()) {
            fitnessGoal = "MAINTENANCE";
        }

        try {
            log.info("Getting fitness recommendation for {} with goal: {}", foodName, fitnessGoal);

            String goalDescription = switch (fitnessGoal.toUpperCase()) {
                case "MUSCLE_GAIN" -> "building muscle and gaining lean mass";
                case "FAT_LOSS" -> "losing fat and getting lean";
                case "WEIGHT_GAIN" -> "gaining weight and adding calories";
                default -> "maintaining current weight";
            };

            Map<String, Object> request = new HashMap<>();
            request.put("model", "llama3.2");
            request.put("prompt", String.format(
                    "Analyze this food for someone %s:\n" +
                            "Food: %s\n" +
                            "Calories: %d, Protein: %dg, Carbs: %dg, Fat: %dg\n\n" +
                            "Give a brief 1-2 sentence recommendation about whether this food is good for their goal. "
                            +
                            "End with a rating: EXCELLENT, GOOD, MODERATE, or POOR.\n" +
                            "Format: [recommendation text] | [RATING]",
                    goalDescription, foodName, calories, protein, carbs, fat));
            request.put("stream", false);

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(request, headers);

            ResponseEntity<Map<String, Object>> response = restTemplate.exchange(
                    llamaUrl, HttpMethod.POST, entity,
                    new org.springframework.core.ParameterizedTypeReference<Map<String, Object>>() {
                    });

            if (response.getBody() != null && response.getBody().containsKey("response")) {
                String aiResponse = (String) response.getBody().get("response");

                // Parse the response
                if (aiResponse.contains("|")) {
                    String[] parts = aiResponse.split("\\|");
                    result.put("recommendation", parts[0].trim());
                    String score = parts[1].trim().toUpperCase();
                    if (score.contains("EXCELLENT"))
                        result.put("score", "EXCELLENT");
                    else if (score.contains("GOOD"))
                        result.put("score", "GOOD");
                    else if (score.contains("POOR"))
                        result.put("score", "POOR");
                    else
                        result.put("score", "MODERATE");
                } else {
                    result.put("recommendation", aiResponse.split("\n")[0].trim());
                    // Determine score from keywords
                    String lower = aiResponse.toLowerCase();
                    if (lower.contains("excellent") || lower.contains("perfect") || lower.contains("ideal")) {
                        result.put("score", "EXCELLENT");
                    } else if (lower.contains("great") || lower.contains("good")) {
                        result.put("score", "GOOD");
                    } else if (lower.contains("poor") || lower.contains("avoid") || lower.contains("not recommended")) {
                        result.put("score", "POOR");
                    }
                }

                log.info("Fitness recommendation: {} - {}", result.get("score"), result.get("recommendation"));
            }
        } catch (Exception e) {
            log.error("Fitness recommendation failed: {}", e.getMessage());
        }

        return result;
    }
}
