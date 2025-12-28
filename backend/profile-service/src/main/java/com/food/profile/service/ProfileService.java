package com.food.profile.service;

import com.food.profile.dto.ProfileDto;
import com.food.profile.entity.Profile;
import com.food.profile.repository.ProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ProfileService {

    private final ProfileRepository profileRepository;

    public ProfileDto getProfile(Long userId) {
        Profile profile = profileRepository.findByUserId(userId)
                .orElseGet(() -> createDefaultProfile(userId));
        return toDto(profile);
    }

    public ProfileDto updateProfile(Long userId, ProfileDto dto) {
        Profile profile = profileRepository.findByUserId(userId)
                .orElseGet(() -> createDefaultProfile(userId));

        profile.setName(dto.getName());
        profile.setAge(dto.getAge());
        profile = profileRepository.save(profile);
        return toDto(profile);
    }

    private Profile createDefaultProfile(Long userId) {
        Profile profile = new Profile();
        profile.setUserId(userId);
        return profileRepository.save(profile);
    }

    private ProfileDto toDto(Profile profile) {
        ProfileDto dto = new ProfileDto();
        dto.setId(profile.getId());
        dto.setUserId(profile.getUserId());
        dto.setName(profile.getName());
        dto.setAge(profile.getAge());
        return dto;
    }
}
