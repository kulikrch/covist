package com.covist.resumebot.repository;

import com.covist.resumebot.entity.Resume;
import com.covist.resumebot.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Repository
public interface ResumeRepository extends JpaRepository<Resume, UUID> {
    
    List<Resume> findByUserAndIsActiveTrueOrderByCreatedAtDesc(User user);
    
    Page<Resume> findByUserAndIsActiveTrueOrderByCreatedAtDesc(User user, Pageable pageable);
    
    List<Resume> findByUserIdAndIsActiveTrueOrderByCreatedAtDesc(UUID userId);
    
    Page<Resume> findByIsActiveTrueOrderByCreatedAtDesc(Pageable pageable);
    
    @Query("SELECT r FROM Resume r WHERE r.isActive = true AND " +
           "(LOWER(r.title) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(r.originalFilename) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(r.user.firstName) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(r.user.lastName) LIKE LOWER(CONCAT('%', :search, '%')))")
    Page<Resume> searchActiveResumes(@Param("search") String search, Pageable pageable);
    
    @Query("SELECT r FROM Resume r WHERE r.user.id = :userId AND r.isActive = true AND " +
           "(LOWER(r.title) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(r.originalFilename) LIKE LOWER(CONCAT('%', :search, '%')))")
    Page<Resume> searchUserResumes(@Param("userId") UUID userId, @Param("search") String search, Pageable pageable);
    
    List<Resume> findByStatus(Resume.ProcessingStatus status);
    
    @Query("SELECT COUNT(r) FROM Resume r WHERE r.isActive = true")
    Long countActiveResumes();
    
    @Query("SELECT COUNT(r) FROM Resume r WHERE r.createdAt >= :since")
    Long countResumesCreatedSince(@Param("since") LocalDateTime since);
    
    @Query("SELECT COUNT(r) FROM Resume r WHERE r.status = :status")
    Long countByStatus(@Param("status") Resume.ProcessingStatus status);
    
    @Query("SELECT r FROM Resume r WHERE r.createdAt >= :since ORDER BY r.createdAt DESC")
    List<Resume> findRecentResumes(@Param("since") LocalDateTime since);
    
    @Query("SELECT AVG(r.fileSize) FROM Resume r WHERE r.fileSize IS NOT NULL")
    Double getAverageFileSize();
    
    @Query("SELECT SUM(r.downloadCount) FROM Resume r WHERE r.downloadCount IS NOT NULL")
    Long getTotalDownloads();
}