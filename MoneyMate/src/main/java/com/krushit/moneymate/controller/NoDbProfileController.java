package com.krushit.moneymate.controller;

import java.util.Map;

import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@ConditionalOnProperty(name = "spring.jpa.enabled", havingValue = "false")
public class NoDbProfileController {

    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> registerProfile(@RequestBody Map<String, Object> profileData) {
        // Mock response for no-database profile
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
            "message", "Registration endpoint reached successfully (No-DB Mode)",
            "status", "success",
            "note", "This is a mock response. Use full profile for actual registration."
        ));
    }

    @GetMapping("/activate")
    public ResponseEntity<String> activateProfile(@RequestParam String token) {
        return ResponseEntity.ok("Activation endpoint reached successfully (No-DB Mode)");
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody Map<String, Object> authData) {
        return ResponseEntity.ok(Map.of(
            "message", "Login endpoint reached successfully (No-DB Mode)",
            "status", "success",
            "note", "This is a mock response. Use full profile for actual authentication."
        ));
    }

    @GetMapping("/profile")
    public ResponseEntity<Map<String, Object>> getPublicProfile() {
        return ResponseEntity.ok(Map.of(
            "message", "Profile endpoint reached successfully (No-DB Mode)",
            "status", "success"
        ));
    }

    @GetMapping("/status")
    public ResponseEntity<String> getStatus() {
        return ResponseEntity.ok("Money Manager Backend is running in No-DB Mode!");
    }

    @GetMapping("/health")
    public ResponseEntity<String> getHealth() {
        return ResponseEntity.ok("Backend is healthy (No-DB Mode)!");
    }

    @GetMapping("/cors-test")
    public ResponseEntity<String> corsTest() {
        return ResponseEntity.ok("CORS is working! This endpoint should be accessible from your frontend.");
    }
}
