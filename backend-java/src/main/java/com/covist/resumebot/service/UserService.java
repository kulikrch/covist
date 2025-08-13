package com.covist.resumebot.service;

import com.covist.resumebot.dto.UserDTO;
import com.covist.resumebot.entity.Statistics;
import com.covist.resumebot.entity.User;
import com.covist.resumebot.exception.ResourceNotFoundException;
import com.covist.resumebot.mapper.UserMapper;
import com.covist.resumebot.repository.JobApplicationRepository;
import com.covist.resumebot.repository.ResumeRepository;
import com.covist.resumebot.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@Transactional
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ResumeRepository resumeRepository;

    @Autowired
    private JobApplicationRepository jobApplicationRepository;

    @Autowired
    private UserMapper userMapper;

    @Autowired
    private StatisticsService statisticsService;

    @Cacheable(value = "users", key = "#id")
    public UserDTO getUserById(UUID id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
        
        UserDTO userDTO = userMapper.toDTO(user);
        
        // Add statistics
        userDTO.setResumesCount(resumeRepository.countByUserIdAndIsActiveTrue(id));
        userDTO.setApplicationsCount(jobApplicationRepository.countByUserId(id));
        
        return userDTO;
    }

    @Cacheable(value = "users", key = "'telegram:' + #telegramId")
    public UserDTO getUserByTelegramId(String telegramId) {
        User user = userRepository.findByTelegramId(telegramId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with telegram id: " + telegramId));
        
        UserDTO userDTO = userMapper.toDTO(user);
        
        // Add statistics
        userDTO.setResumesCount(resumeRepository.countByUserIdAndIsActiveTrue(user.getId()));
        userDTO.setApplicationsCount(jobApplicationRepository.countByUserId(user.getId()));
        
        return userDTO;
    }

    public Optional<UserDTO> findUserByTelegramId(String telegramId) {
        return userRepository.findByTelegramId(telegramId)
                .map(userMapper::toDTO);
    }

    public Page<UserDTO> getAllUsers(Pageable pageable) {
        Page<User> users = userRepository.findByIsActiveTrue(pageable);
        List<UserDTO> userDTOs = users.getContent().stream()
                .map(user -> {
                    UserDTO dto = userMapper.toDTO(user);
                    dto.setResumesCount(resumeRepository.countByUserIdAndIsActiveTrue(user.getId()));
                    dto.setApplicationsCount(jobApplicationRepository.countByUserId(user.getId()));
                    return dto;
                })
                .collect(Collectors.toList());
        
        return new PageImpl<>(userDTOs, pageable, users.getTotalElements());
    }

    public Page<UserDTO> searchUsers(String search, Pageable pageable) {
        Page<User> users = userRepository.searchActiveUsers(search, pageable);
        List<UserDTO> userDTOs = users.getContent().stream()
                .map(user -> {
                    UserDTO dto = userMapper.toDTO(user);
                    dto.setResumesCount(resumeRepository.countByUserIdAndIsActiveTrue(user.getId()));
                    dto.setApplicationsCount(jobApplicationRepository.countByUserId(user.getId()));
                    return dto;
                })
                .collect(Collectors.toList());
        
        return new PageImpl<>(userDTOs, pageable, users.getTotalElements());
    }

    @CacheEvict(value = "users", key = "#result.id")
    public UserDTO createUser(UserDTO userDTO) {
        if (userDTO.getTelegramId() != null && userRepository.existsByTelegramId(userDTO.getTelegramId())) {
            throw new IllegalArgumentException("User with this telegram ID already exists");
        }
        
        if (userDTO.getEmail() != null && userRepository.existsByEmail(userDTO.getEmail())) {
            throw new IllegalArgumentException("User with this email already exists");
        }

        User user = userMapper.toEntity(userDTO);
        user = userRepository.save(user);

        // Log user registration
        statisticsService.logAction(user, Statistics.ActionType.USER_REGISTRATION, null, null, true, null);

        return userMapper.toDTO(user);
    }

    @CacheEvict(value = "users", key = "#id")
    public UserDTO updateUser(UUID id, UserDTO userDTO) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));

        // Update fields
        if (userDTO.getFirstName() != null) user.setFirstName(userDTO.getFirstName());
        if (userDTO.getLastName() != null) user.setLastName(userDTO.getLastName());
        if (userDTO.getEmail() != null) user.setEmail(userDTO.getEmail());
        if (userDTO.getPhone() != null) user.setPhone(userDTO.getPhone());
        if (userDTO.getLocation() != null) user.setLocation(userDTO.getLocation());
        if (userDTO.getProfessionalTitle() != null) user.setProfessionalTitle(userDTO.getProfessionalTitle());
        if (userDTO.getBio() != null) user.setBio(userDTO.getBio());
        if (userDTO.getExperienceYears() != null) user.setExperienceYears(userDTO.getExperienceYears());

        user = userRepository.save(user);
        
        UserDTO result = userMapper.toDTO(user);
        result.setResumesCount(resumeRepository.countByUserIdAndIsActiveTrue(id));
        result.setApplicationsCount(jobApplicationRepository.countByUserId(id));
        
        return result;
    }

    @CacheEvict(value = "users", key = "#id")
    public void deleteUser(UUID id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
        
        user.setIsActive(false);
        userRepository.save(user);
    }

    // Statistics methods
    public Long getTotalUsersCount() {
        return userRepository.countActiveUsers();
    }

    public Long getRecentUsersCount(int days) {
        LocalDateTime since = LocalDateTime.now().minusDays(days);
        return userRepository.countUsersRegisteredSince(since);
    }

    public List<UserDTO> getRecentUsers(int days, int limit) {
        LocalDateTime since = LocalDateTime.now().minusDays(days);
        List<User> users = userRepository.findRecentUsers(since);
        
        return users.stream()
                .limit(limit)
                .map(userMapper::toDTO)
                .collect(Collectors.toList());
    }

    // Helper method for bot integration
    public UserDTO getOrCreateUserByTelegramId(String telegramId, String firstName, String lastName, String username) {
        Optional<User> existingUser = userRepository.findByTelegramId(telegramId);
        
        if (existingUser.isPresent()) {
            User user = existingUser.get();
            // Update basic info if changed
            if (firstName != null && !firstName.equals(user.getFirstName())) {
                user.setFirstName(firstName);
                user = userRepository.save(user);
            }
            if (lastName != null && !lastName.equals(user.getLastName())) {
                user.setLastName(lastName);
                user = userRepository.save(user);
            }
            if (username != null && !username.equals(user.getUsername())) {
                user.setUsername(username);
                user = userRepository.save(user);
            }
            return userMapper.toDTO(user);
        } else {
            // Create new user
            UserDTO newUser = new UserDTO();
            newUser.setTelegramId(telegramId);
            newUser.setFirstName(firstName);
            newUser.setLastName(lastName);
            newUser.setUsername(username);
            return createUser(newUser);
        }
    }
}