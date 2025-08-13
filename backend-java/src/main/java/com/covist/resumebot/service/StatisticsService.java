package com.covist.resumebot.service;

import com.covist.resumebot.entity.Statistics;
import com.covist.resumebot.entity.User;
import com.covist.resumebot.repository.StatisticsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
@Transactional
public class StatisticsService {

    @Autowired
    private StatisticsRepository statisticsRepository;

    public void logAction(User user, Statistics.ActionType actionType, String entityType, 
                         UUID entityId, Boolean success, Long processingTimeMs) {
        Statistics stats = new Statistics();
        stats.setUser(user);
        stats.setActionType(actionType);
        stats.setEntityType(entityType);
        stats.setEntityId(entityId);
        stats.setSuccess(success);
        stats.setProcessingTimeMs(processingTimeMs);
        
        statisticsRepository.save(stats);
    }

    public void logAction(Statistics.ActionType actionType, String entityType, 
                         UUID entityId, Boolean success, Long processingTimeMs) {
        Statistics stats = new Statistics();
        stats.setActionType(actionType);
        stats.setEntityType(entityType);
        stats.setEntityId(entityId);
        stats.setSuccess(success);
        stats.setProcessingTimeMs(processingTimeMs);
        
        statisticsRepository.save(stats);
    }

    @Cacheable(value = "statistics", key = "'action-stats:' + #days")
    public Map<String, Object> getActionTypeStatistics(int days) {
        LocalDateTime since = LocalDateTime.now().minusDays(days);
        List<Object[]> results = statisticsRepository.getActionTypeStats(since);
        
        Map<String, Object> stats = new HashMap<>();
        Map<String, Long> actionCounts = new HashMap<>();
        
        for (Object[] result : results) {
            Statistics.ActionType actionType = (Statistics.ActionType) result[0];
            Long count = (Long) result[1];
            actionCounts.put(actionType.name(), count);
        }
        
        stats.put("action_counts", actionCounts);
        stats.put("period_days", days);
        stats.put("since", since);
        
        return stats;
    }

    @Cacheable(value = "statistics", key = "'daily-stats:' + #days")
    public Map<String, Object> getDailyStatistics(int days) {
        LocalDateTime since = LocalDateTime.now().minusDays(days);
        List<Object[]> results = statisticsRepository.getDailyStats(since);
        
        Map<String, Object> stats = new HashMap<>();
        Map<String, Long> dailyCounts = new HashMap<>();
        
        for (Object[] result : results) {
            String date = result[0].toString();
            Long count = (Long) result[1];
            dailyCounts.put(date, count);
        }
        
        stats.put("daily_counts", dailyCounts);
        stats.put("period_days", days);
        stats.put("since", since);
        
        return stats;
    }

    @Cacheable(value = "statistics", key = "'overview-stats'")
    public Map<String, Object> getOverviewStatistics() {
        LocalDateTime lastWeek = LocalDateTime.now().minusDays(7);
        LocalDateTime lastMonth = LocalDateTime.now().minusDays(30);
        
        Map<String, Object> stats = new HashMap<>();
        
        // Action counts
        stats.put("total_resume_uploads", 
                statisticsRepository.countByActionTypeSince(Statistics.ActionType.RESUME_UPLOAD, lastMonth));
        stats.put("total_vacancy_adaptations", 
                statisticsRepository.countByActionTypeSince(Statistics.ActionType.VACANCY_ADAPTATION, lastMonth));
        stats.put("total_pdf_generations", 
                statisticsRepository.countByActionTypeSince(Statistics.ActionType.PDF_GENERATION, lastMonth));
        stats.put("total_job_applications", 
                statisticsRepository.countByActionTypeSince(Statistics.ActionType.JOB_APPLICATION_CREATE, lastMonth));
        
        // Weekly counts
        stats.put("weekly_resume_uploads", 
                statisticsRepository.countByActionTypeSince(Statistics.ActionType.RESUME_UPLOAD, lastWeek));
        stats.put("weekly_vacancy_adaptations", 
                statisticsRepository.countByActionTypeSince(Statistics.ActionType.VACANCY_ADAPTATION, lastWeek));
        
        // Success rates
        Long totalActions = statisticsRepository.count();
        Long failedActions = statisticsRepository.countFailuresSince(lastMonth);
        Double successRate = totalActions > 0 ? ((totalActions - failedActions) * 100.0 / totalActions) : 100.0;
        stats.put("success_rate", successRate);
        
        // Average processing times
        stats.put("avg_resume_processing_time", 
                statisticsRepository.getAverageProcessingTime(Statistics.ActionType.RESUME_PROCESSING));
        stats.put("avg_pdf_generation_time", 
                statisticsRepository.getAverageProcessingTime(Statistics.ActionType.PDF_GENERATION));
        
        // Unique users
        stats.put("unique_users_this_month", statisticsRepository.countUniqueUsersSince(lastMonth));
        stats.put("unique_users_this_week", statisticsRepository.countUniqueUsersSince(lastWeek));
        
        return stats;
    }

    @Cacheable(value = "statistics", key = "'bot-commands-stats:' + #days")
    public Map<String, Object> getBotCommandStatistics(int days) {
        LocalDateTime since = LocalDateTime.now().minusDays(days);
        
        Map<String, Object> stats = new HashMap<>();
        Map<String, Long> commandCounts = new HashMap<>();
        
        // Bot command counts
        commandCounts.put("start", statisticsRepository.countByActionTypeSince(Statistics.ActionType.BOT_COMMAND_START, since));
        commandCounts.put("vacancy", statisticsRepository.countByActionTypeSince(Statistics.ActionType.BOT_COMMAND_VACANCY, since));
        commandCounts.put("history", statisticsRepository.countByActionTypeSince(Statistics.ActionType.BOT_COMMAND_HISTORY, since));
        commandCounts.put("stats", statisticsRepository.countByActionTypeSince(Statistics.ActionType.BOT_COMMAND_STATS, since));
        
        stats.put("command_counts", commandCounts);
        stats.put("period_days", days);
        stats.put("since", since);
        
        // Calculate percentages
        Long totalCommands = commandCounts.values().stream().mapToLong(Long::longValue).sum();
        Map<String, Double> commandPercentages = new HashMap<>();
        
        if (totalCommands > 0) {
            commandCounts.forEach((command, count) -> 
                commandPercentages.put(command, (count * 100.0) / totalCommands)
            );
        }
        
        stats.put("command_percentages", commandPercentages);
        stats.put("total_commands", totalCommands);
        
        return stats;
    }
}