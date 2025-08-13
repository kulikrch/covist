package com.covist.resumebot.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;

import jakarta.annotation.PostConstruct;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

@Configuration
public class FileStorageConfig {

    @Value("${app.file.upload-dir}")
    private String uploadDir;

    @PostConstruct
    public void init() {
        try {
            Path uploadPath = Paths.get(uploadDir);
            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }
            
            // Create subdirectories
            Files.createDirectories(uploadPath.resolve("resumes"));
            Files.createDirectories(uploadPath.resolve("generated"));
            Files.createDirectories(uploadPath.resolve("temp"));
            
        } catch (IOException e) {
            throw new RuntimeException("Failed to create upload directories: " + e.getMessage(), e);
        }
    }

    public String getUploadDir() {
        return uploadDir;
    }

    public Path getUploadPath() {
        return Paths.get(uploadDir);
    }

    public Path getResumesPath() {
        return Paths.get(uploadDir, "resumes");
    }

    public Path getGeneratedPath() {
        return Paths.get(uploadDir, "generated");
    }

    public Path getTempPath() {
        return Paths.get(uploadDir, "temp");
    }
}