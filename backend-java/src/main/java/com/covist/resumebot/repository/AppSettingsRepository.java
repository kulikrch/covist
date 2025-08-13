package com.covist.resumebot.repository;

import com.covist.resumebot.entity.AppSettings;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AppSettingsRepository extends JpaRepository<AppSettings, String> {
    
    Optional<AppSettings> findBySettingKey(String settingKey);
    
    List<AppSettings> findByIsSensitiveFalse();
    
    List<AppSettings> findByDataType(AppSettings.DataType dataType);
    
    boolean existsBySettingKey(String settingKey);
}