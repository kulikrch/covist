package com.covist.resumebot.dto;

import com.covist.resumebot.entity.Resume;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class ResumeDTO {
    
    private UUID id;
    
    @JsonProperty("user_id")
    private UUID userId;
    
    private String title;
    
    @JsonProperty("original_filename")
    private String originalFilename;
    
    @JsonProperty("file_size")
    private Long fileSize;
    
    @JsonProperty("extracted_text")
    private String extractedText;
    
    @JsonProperty("personal_info")
    private PersonalInfoDTO personalInfo;
    
    private List<ExperienceDTO> experience;
    private List<EducationDTO> education;
    private List<String> skills;
    private List<ProjectDTO> projects;
    
    private Resume.ProcessingStatus status;
    
    @JsonProperty("processing_error")
    private String processingError;
    
    @JsonProperty("download_count")
    private Integer downloadCount;
    
    @JsonProperty("created_at")
    private LocalDateTime createdAt;
    
    @JsonProperty("updated_at")
    private LocalDateTime updatedAt;
    
    // User info (for admin views)
    @JsonProperty("user_name")
    private String userName;
    
    // Nested DTOs
    public static class PersonalInfoDTO {
        private String name;
        private String email;
        private String phone;
        private String location;
        private String title;
        
        // Getters and Setters
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        
        public String getPhone() { return phone; }
        public void setPhone(String phone) { this.phone = phone; }
        
        public String getLocation() { return location; }
        public void setLocation(String location) { this.location = location; }
        
        public String getTitle() { return title; }
        public void setTitle(String title) { this.title = title; }
    }
    
    public static class ExperienceDTO {
        private String position;
        private String company;
        private String duration;
        private String description;
        
        // Getters and Setters
        public String getPosition() { return position; }
        public void setPosition(String position) { this.position = position; }
        
        public String getCompany() { return company; }
        public void setCompany(String company) { this.company = company; }
        
        public String getDuration() { return duration; }
        public void setDuration(String duration) { this.duration = duration; }
        
        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }
    }
    
    public static class EducationDTO {
        private String degree;
        private String institution;
        private String year;
        
        // Getters and Setters
        public String getDegree() { return degree; }
        public void setDegree(String degree) { this.degree = degree; }
        
        public String getInstitution() { return institution; }
        public void setInstitution(String institution) { this.institution = institution; }
        
        public String getYear() { return year; }
        public void setYear(String year) { this.year = year; }
    }
    
    public static class ProjectDTO {
        private String name;
        private String description;
        private String technologies;
        
        // Getters and Setters
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        
        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }
        
        public String getTechnologies() { return technologies; }
        public void setTechnologies(String technologies) { this.technologies = technologies; }
    }
    
    // Constructors
    public ResumeDTO() {}
    
    // Getters and Setters
    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }
    
    public UUID getUserId() { return userId; }
    public void setUserId(UUID userId) { this.userId = userId; }
    
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    
    public String getOriginalFilename() { return originalFilename; }
    public void setOriginalFilename(String originalFilename) { this.originalFilename = originalFilename; }
    
    public Long getFileSize() { return fileSize; }
    public void setFileSize(Long fileSize) { this.fileSize = fileSize; }
    
    public String getExtractedText() { return extractedText; }
    public void setExtractedText(String extractedText) { this.extractedText = extractedText; }
    
    public PersonalInfoDTO getPersonalInfo() { return personalInfo; }
    public void setPersonalInfo(PersonalInfoDTO personalInfo) { this.personalInfo = personalInfo; }
    
    public List<ExperienceDTO> getExperience() { return experience; }
    public void setExperience(List<ExperienceDTO> experience) { this.experience = experience; }
    
    public List<EducationDTO> getEducation() { return education; }
    public void setEducation(List<EducationDTO> education) { this.education = education; }
    
    public List<String> getSkills() { return skills; }
    public void setSkills(List<String> skills) { this.skills = skills; }
    
    public List<ProjectDTO> getProjects() { return projects; }
    public void setProjects(List<ProjectDTO> projects) { this.projects = projects; }
    
    public Resume.ProcessingStatus getStatus() { return status; }
    public void setStatus(Resume.ProcessingStatus status) { this.status = status; }
    
    public String getProcessingError() { return processingError; }
    public void setProcessingError(String processingError) { this.processingError = processingError; }
    
    public Integer getDownloadCount() { return downloadCount; }
    public void setDownloadCount(Integer downloadCount) { this.downloadCount = downloadCount; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
    
    public String getUserName() { return userName; }
    public void setUserName(String userName) { this.userName = userName; }
}