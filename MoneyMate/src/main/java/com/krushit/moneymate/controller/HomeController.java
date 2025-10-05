package com.krushit.moneymate.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000", "http://127.0.0.1:5173", "http://127.0.0.1:3000"}, 
             allowedHeaders = {"Authorization", "Content-Type", "Accept"},
             methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE, RequestMethod.OPTIONS})
public class HomeController {

    @GetMapping("/status")
    public String getStatus() {
        return "Money Manager Backend is running!";
    }

    @GetMapping("/health")
    public String getHealth() {
        return "Backend is healthy!";
    }

    @GetMapping("/cors-test")
    public String corsTest() {
        return "CORS is working! This endpoint should be accessible from your frontend.";
    }

    @RequestMapping(value = "/**", method = RequestMethod.OPTIONS)
    public String handleOptions() {
        return "OK";
    }
}
