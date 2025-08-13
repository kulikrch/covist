package com.covist.resumebot;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

@SpringBootApplication
@EnableCaching
@EnableJpaAuditing
public class CoVistResumeBotApplication {
    public static void main(String[] args) {
        SpringApplication.run(CoVistResumeBotApplication.class, args);
    }
}