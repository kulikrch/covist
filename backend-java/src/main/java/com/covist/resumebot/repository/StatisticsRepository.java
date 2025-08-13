package com.covist.resumebot.repository;

import com.covist.resumebot.entity.Statistics;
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
public interface StatisticsRepository extends JpaRepository<Statistics, UUID> {
    
    List<Statistics> findByUserOrderByCreatedAtDesc(User user);
    
    Page<Statistics> findByUserOrderByCreatedAtDesc(User user, Pageable pageable);
    
    List<Statistics> findByActionTypeOrderByCreatedAtDesc(Statistics.ActionType actionType);
    
    Page<Statistics> findAllByOrderByCreatedAtDesc(Pageable pageable);
    
    @Query("SELECT s FROM Statistics s WHERE s.createdAt >= :since ORDER BY s.createdAt DESC")
    List<Statistics> findRecentStatistics(@Param("since") LocalDateTime since);
    
    @Query("SELECT s.actionType, COUNT(s) as count FROM Statistics s " +
           "WHERE s.createdAt >= :since GROUP BY s.actionType ORDER BY count DESC")
    List<Object[]> getActionTypeStats(@Param("since") LocalDateTime since);
    
    @Query("SELECT DATE(s.createdAt), COUNT(s) as count FROM Statistics s " +
           "WHERE s.createdAt >= :since GROUP BY DATE(s.createdAt) ORDER BY DATE(s.createdAt)")
    List<Object[]> getDailyStats(@Param("since") LocalDateTime since);
    
    @Query("SELECT COUNT(s) FROM Statistics s WHERE s.actionType = :actionType AND s.createdAt >= :since")
    Long countByActionTypeSince(@Param("actionType") Statistics.ActionType actionType, @Param("since") LocalDateTime since);
    
    @Query("SELECT AVG(s.processingTimeMs) FROM Statistics s WHERE s.processingTimeMs IS NOT NULL AND s.actionType = :actionType")
    Double getAverageProcessingTime(@Param("actionType") Statistics.ActionType actionType);
    
    @Query("SELECT COUNT(s) FROM Statistics s WHERE s.success = false AND s.createdAt >= :since")
    Long countFailuresSince(@Param("since") LocalDateTime since);
    
    @Query("SELECT COUNT(DISTINCT s.user.id) FROM Statistics s WHERE s.createdAt >= :since")
    Long countUniqueUsersSince(@Param("since") LocalDateTime since);
}