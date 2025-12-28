package com.food.profile.dto;

import lombok.Data;

@Data
public class ProfileDto {
    private Long id;
    private Long userId;
    private String name;
    private Integer age;
}
