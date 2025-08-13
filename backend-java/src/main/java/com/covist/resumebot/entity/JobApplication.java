package com.covist.resumebot.entity;

import jakarta.persistence.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "job_applications")
@EntityListeners(AuditingEntityListener.class)
public class JobApplication {
    
    @Id
    @GeneratedValue
    private UUID id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "resume_id", nullable = false)
    private Resume resume;
    
    @Column(name = "vacancy_title")
    private String vacancyTitle;
    
    @Column(name = "company_name")
    private String companyName;
    
    @Column(name = "position")
    private String position;
    
    @Column(name = "vacancy_url")
    private String vacancyUrl;
    
    @Column(name = "vacancy_text", columnDefinition = "TEXT")
    private String vacancyText;
    
    @Column(name = "adapted_resume_data", columnDefinition = "TEXT")
    private String adaptedResumeData; // JSON as string
    
    @Column(name = "cover_letter", columnDefinition = "TEXT")
    private String coverLetter;
    
    @Column(name = "adaptations_made", columnDefinition = "TEXT")
    private String adaptationsMade; // JSON array as string
    
    @Enumerated(EnumType.STRING)
    @Column(name = "status")
    private ApplicationStatus status = ApplicationStatus.DRAFT;
    
    @Column(name = "application_date")
    private LocalDateTime applicationDate;
    
    @Column(name = "response_received")
    private Boolean responseReceived = false;
    
    @Column(name = "response_date")
    private LocalDateTime responseDate;
    
    @Column(name = "notes", columnDefinition = "TEXT")
    private String notes;
    
    @Column(name = "download_count")
    private Integer downloadCount = 0;
    
    @CreatedDate
    @Column(name = "created_at")
    private LocalDateTime createdAt;
    
    @LastModifiedDate
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    
    // Enums
    public enum ApplicationStatus {
        DRAFT, APPLIED, IN_REVIEW, INTERVIEWED, ACCEPTED, REJECTED
    }
    
    // Constructors
    public JobApplication() {}
    
    public JobApplication(User user, Resume resume, String vacancyTitle, String companyName) {
        this.user = user;
        this.resume = resume;
        this.vacancyTitle = vacancyTitle;
        this.companyName = companyName;
    }
    
    // Getters and Setters
    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }
    
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    
    public Resume getResume() { return resume; }
    public void setResume(Resume resume) { this.resume = resume; }
    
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
    
    public String getAdaptedResumeData() { return adaptedResumeData; }
    public void setAdaptedResumeData(String adaptedResumeData) { this.adaptedResumeData = adaptedResumeData; }
    
    public String getCoverLetter() { return coverLetter; }
    public void setCoverLetter(String coverLetter) { this.coverLetter = coverLetter; }
    
    public String getAdaptationsMade() { return adaptationsMade; }
    public void setAdaptationsMade(String adaptationsMade) { this.adaptationsMade = adaptationsMade; }
    
    public ApplicationStatus getStatus() { return status; }
    public void setStatus(ApplicationStatus status) { this.status = status; }
    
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
    
    // Helper methods
    public void incrementDownloadCount() {
        this.downloadCount = (this.downloadCount == null ? 0 : this.downloadCount) + 1;
    }
}