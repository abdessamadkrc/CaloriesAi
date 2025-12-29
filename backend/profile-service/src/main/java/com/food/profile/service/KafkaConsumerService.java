package com.food.profile.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
@Slf4j
public class KafkaConsumerService {

    @KafkaListener(topics = "food-analysis-events", groupId = "profile-service-group")
    public void handleFoodAnalysisEvent(String message) {
        log.info("📩 Received Kafka event: {}", message);
        // Future: Parse user ID and calories, update user nutrition stats
    }
}
