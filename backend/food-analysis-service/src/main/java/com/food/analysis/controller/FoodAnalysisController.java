package com.food.analysis.controller;

import com.food.analysis.dto.AnalysisRequest;
import com.food.analysis.dto.AnalysisResponse;
import com.food.analysis.entity.FoodAnalysis;
import com.food.analysis.service.FoodAnalysisService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/food")
@RequiredArgsConstructor
public class FoodAnalysisController {

    private final FoodAnalysisService analysisService;

    @PostMapping("/analyze")
    public ResponseEntity<AnalysisResponse> analyzeFood(@RequestBody AnalysisRequest request) {
        return ResponseEntity.ok(analysisService.analyzeFood(request));
    }

    @GetMapping("/history/{userId}")
    public ResponseEntity<List<FoodAnalysis>> getHistory(@PathVariable Long userId) {
        return ResponseEntity.ok(analysisService.getHistory(userId));
    }
}
