package com.covist.resumebot.entity;

import jakarta.persistence.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "statistics")
@EntityListeners(AuditingEntityListener.class)
public class Statistics {
    
    @Id
    @GeneratedValue
    private UUID id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "action_type", nullable = false)
    private ActionType actionType;
    
    @Column(name = "entity_type")
    private String entityType; // resume, job_application, etc.
    
    @Column(name = "entity_id")
    private UUID entityId;
    
    @Column(name = "details", columnDefinition = "TEXT")
    private String details; // JSON as string
    
    @Column(name = "success")
    private Boolean success = true;
    
    @Column(name = "processing_time_ms")
    private Long processingTimeMs;
    
    @Column(name = "ip_address")
    private String ipAddress;
    
    @Column(name = "user_agent")
    private String userAgent;
    
    @CreatedDate
    @Column(name = "created_at")
    private LocalDateTime createdAt;
    
    // Enums
    public enum ActionType {
        USER_REGISTRATION,
        RESUME_UPLOAD,
        RESUME_PROCESSING,
        RESUME_DOWNLOAD,
        VACANCY_ADAPTATION,
        JOB_APPLICATION_CREATE,
        JOB_SEARCH,
        BOT_COMMAND_START,
        BOT_COMMAND_VACANCY,
        BOT_COMMAND_HISTORY,
        BOT_COMMAND_STATS,
        PDF_GENERATION,
        COVER_LETTER_GENERATION,
        FILE_UPLOAD_ERROR,
        PROCESSING_ERROR
    }
    
    // Constructors
    public Statistics() {}
    
    public Statistics(User user, ActionType actionType) {
        this.user = user;
        this.actionType = actionType;
    }
    
    public Statistics(ActionType actionType, String entityType, UUID entityId) {
        this.actionType = actionType;
        this.entityType = entityType;
        this.entityId = entityId;
    }
    
    // Getters and Setters
    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }
    
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    
    public ActionType getActionType() { return actionType; }
    public void setActionType(ActionType actionType) { this.actionType = actionType; }
    
    public String getEntityType() { return entityType; }
    public void setEntityType(String entityType) { this.entityType = entityType; }
    
    public UUID getEntityId() { return entityId; }
    public void setEntityId(UUID entityId) { this.entityId = entityId; }
    
    public String getDetails() { return details; }
    public void setDetails(String details) { this.details = details; }
    
    public Boolean getSuccess() { return success; }
    public void setSuccess(Boolean success) { this.success = success; }
    
    public Long getProcessingTimeMs() { return processingTimeMs; }
    public void setProcessingTimeMs(Long processingTimeMs) { this.processingTimeMs = processingTimeMs; }
    
    public String getIpAddress() { return ipAddress; }
    public void setIpAddress(String ipAddress) { this.ipAddress = ipAddress; }
    
    public String getUserAgent() { return userAgent; }
    public void setUserAgent(String userAgent) { this.userAgent = userAgent; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}