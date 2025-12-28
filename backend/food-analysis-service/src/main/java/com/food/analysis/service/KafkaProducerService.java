package com.food.analysis.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class KafkaProducerService {

    private final KafkaTemplate<String, String> kafkaTemplate;

    public void sendAnalysisEvent(Long userId, String foodName, Integer calories) {
        try {
            String message = String.format("User %d analyzed %s (%d cal)", userId, foodName, calories);
            kafkaTemplate.send("food-analysis-events", message);
        } catch (Exception e) {
            log.warn("Failed to send Kafka event: {}", e.getMessage());
        }
    }
}
