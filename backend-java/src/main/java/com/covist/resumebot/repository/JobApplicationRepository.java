package com.covist.resumebot.repository;

import com.covist.resumebot.entity.JobApplication;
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
public interface JobApplicationRepository extends JpaRepository<JobApplication, UUID> {
    
    List<JobApplication> findByUserOrderByCreatedAtDesc(User user);
    
    Page<JobApplication> findByUserOrderByCreatedAtDesc(User user, Pageable pageable);
    
    List<JobApplication> findByUserIdOrderByCreatedAtDesc(UUID userId);
    
    Page<JobApplication> findAllByOrderByCreatedAtDesc(Pageable pageable);
    
    @Query("SELECT ja FROM JobApplication ja WHERE " +
           "(LOWER(ja.vacancyTitle) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(ja.companyName) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(ja.position) LIKE LOWER(CONCAT('%', :search, '%')))")
    Page<JobApplication> searchJobApplications(@Param("search") String search, Pageable pageable);
    
    @Query("SELECT ja FROM JobApplication ja WHERE ja.user.id = :userId AND " +
           "(LOWER(ja.vacancyTitle) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(ja.companyName) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(ja.position) LIKE LOWER(CONCAT('%', :search, '%')))")
    Page<JobApplication> searchUserJobApplications(@Param("userId") UUID userId, @Param("search") String search, Pageable pageable);
    
    List<JobApplication> findByStatus(JobApplication.ApplicationStatus status);
    
    List<JobApplication> findByResumeId(UUID resumeId);
    
    @Query("SELECT COUNT(ja) FROM JobApplication ja")
    Long countAllJobApplications();
    
    @Query("SELECT COUNT(ja) FROM JobApplication ja WHERE ja.createdAt >= :since")
    Long countJobApplicationsCreatedSince(@Param("since") LocalDateTime since);
    
    @Query("SELECT COUNT(ja) FROM JobApplication ja WHERE ja.status = :status")
    Long countByStatus(@Param("status") JobApplication.ApplicationStatus status);
    
    @Query("SELECT ja FROM JobApplication ja WHERE ja.createdAt >= :since ORDER BY ja.createdAt DESC")
    List<JobApplication> findRecentJobApplications(@Param("since") LocalDateTime since);
    
    @Query("SELECT ja.companyName, COUNT(ja) as count FROM JobApplication ja " +
           "GROUP BY ja.companyName ORDER BY count DESC")
    List<Object[]> getTopCompanies();
    
    @Query("SELECT ja.status, COUNT(ja) as count FROM JobApplication ja " +
           "GROUP BY ja.status ORDER BY count DESC")
    List<Object[]> getStatusDistribution();
    
    @Query("SELECT SUM(ja.downloadCount) FROM JobApplication ja WHERE ja.downloadCount IS NOT NULL")
    Long getTotalDownloads();
}