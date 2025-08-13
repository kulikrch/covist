package com.covist.resumebot.dto;

import com.covist.resumebot.entity.JobApplication;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class JobApplicationDTO {
    
    private UUID id;
    
    @JsonProperty("user_id")
    private UUID userId;
    
    @JsonProperty("resume_id")
    private UUID resumeId;
    
    @JsonProperty("vacancy_title")
    private String vacancyTitle;
    
    @JsonProperty("company_name")
    private String companyName;
    
    private String position;
    
    @JsonProperty("vacancy_url")
    private String vacancyUrl;
    
    @JsonProperty("vacancy_text")
    private String vacancyText;
    
    @JsonProperty("adapted_resume_data")
    private AdaptedResumeDataDTO adaptedResumeData;
    
    @JsonProperty("cover_letter")
    private String coverLetter;
    
    @JsonProperty("adaptations_made")
    private List<String> adaptationsMade;
    
    private JobApplication.ApplicationStatus status;
    
    @JsonProperty("application_date")
    private LocalDateTime applicationDate;
    
    @JsonProperty("response_received")
    private Boolean responseReceived;
    
    @JsonProperty("response_date")
    private LocalDateTime responseDate;
    
    private String notes;
    
    @JsonProperty("download_count")
    private Integer downloadCount;
    
    @JsonProperty("created_at")
    private LocalDateTime createdAt;
    
    @JsonProperty("updated_at")
    private LocalDateTime updatedAt;
    
    // User and Resume info (for views)
    @JsonProperty("user_name")
    private String userName;
    
    @JsonProperty("resume_title")
    private String resumeTitle;
    
    // Nested DTO
    public static class AdaptedResumeDataDTO {
        @JsonProperty("adapted_skills")
        private List<String> adaptedSkills;
        
        @JsonProperty("adapted_experience")
        private List<String> adaptedExperience;
        
        @JsonProperty("highlighted_projects")
        private List<String> highlightedProjects;
        
        @JsonProperty("match_percentage")
        private Double matchPercentage;
        
        // Getters and Setters
        public List<String> getAdaptedSkills() { return adaptedSkills; }
        public void setAdaptedSkills(List<String> adaptedSkills) { this.adaptedSkills = adaptedSkills; }
        
        public List<String> getAdaptedExperience() { return adaptedExperience; }
        public void setAdaptedExperience(List<String> adaptedExperience) { this.adaptedExperience = adaptedExperience; }
        
        public List<String> getHighlightedProjects() { return highlightedProjects; }
        public void setHighlightedProjects(List<String> highlightedProjects) { this.highlightedProjects = highlightedProjects; }
        
        public Double getMatchPercentage() { return matchPercentage; }
        public void setMatchPercentage(Double matchPercentage) { this.matchPercentage = matchPercentage; }
    }
    
    // Constructors
    public JobApplicationDTO() {}
    
    // Getters and Setters
    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }
    
    public UUID getUserId() { return userId; }
    public void setUserId(UUID userId) { this.userId = userId; }
    
    public UUID getResumeId() { return resumeId; }
    public void setResumeId(UUID resumeId) { this.resumeId = resumeId; }
    
    public String getVacancyTitle() { return vacancyTitle; }
    public void setVacancyTitle(String vacancyTitle) { this.vacancyTitle = vacancyTitle; }
    
    public String getCompanyName() { return companyName; }
    public void setCompanyName(String companyName) { this.companyName = companyName; }
    
    public String getPosition() { return position; }
    public void setPosition(String position) { this.position = position; }
    
    public String getVacancyUrl() { return vacancyUrl; }
    public void setVacancyUrl(String vacancyUrl) { this.vacancyUrl = vacancyUrl; }
    
    public String getVacancyText() { return vacancyText; }
    public void setVacancyText(String vacancyText) { this.vacancyText = vacancyText; }
    
    public AdaptedResumeDataDTO getAdaptedResumeData() { return adaptedResumeData; }
    public void setAdaptedResumeData(AdaptedResumeDataDTO adaptedResumeData) { this.adaptedResumeData = adaptedResumeData; }
    
    public String getCoverLetter() { return coverLetter; }
    public void setCoverLetter(String coverLetter) { this.coverLetter = coverLetter; }
    
    public List<String> getAdaptationsMade() { return adaptationsMade; }
    public void setAdaptationsMade(List<String> adaptationsMade) { this.adaptationsMade = adaptationsMade; }
    
    public JobApplication.ApplicationStatus getStatus() { return status; }
    public void setStatus(JobApplication.ApplicationStatus status) { this.status = status; }
    
    public LocalDateTime getApplicationDate() { return applicationDate; }
    public void setApplicationDate(LocalDateTime applicationDate) { this.applicationDate = applicationDate; }
    
    public Boolean getResponseReceived() { return responseReceived; }
    public void setResponseReceived(Boolean responseReceived) { this.responseReceived = responseReceived; }
    
    public LocalDateTime getResponseDate() { return responseDate; }
    public void setResponseDate(LocalDateTime responseDate) { this.responseDate = responseDate; }
    
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
    
    public Integer getDownloadCount() { return downloadCount; }
    public void setDownloadCount(Integer downloadCount) { this.downloadCount = downloadCount; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
    
    public String getUserName() { return userName; }
    public void setUserName(String userName) { this.userName = userName; }
    
    public String getResumeTitle() { return resumeTitle; }
    public void setResumeTitle(String resumeTitle) { this.resumeTitle = resumeTitle; }
}