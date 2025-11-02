package com.carlinker.controllers;

import com.carlinker.dtos.CreateSubscriptionRequest;
import com.carlinker.dtos.SubscriptionDto;
import com.carlinker.enums.SubscriptionStatus;
import com.carlinker.services.subscription.ExpertSubscriptionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/admin/subscriptions")
@RequiredArgsConstructor
public class AdminSubscriptionController {
    
    private final ExpertSubscriptionService subscriptionService;

    @PostMapping
    public ResponseEntity<?> createSubscription(@RequestBody CreateSubscriptionRequest request) {
        try {
            SubscriptionDto subscription = subscriptionService.createSubscription(request);
            return new ResponseEntity<>(subscription, HttpStatus.CREATED);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping
    public ResponseEntity<List<SubscriptionDto>> getAllSubscriptions() {
        List<SubscriptionDto> subscriptions = subscriptionService.getAllSubscriptions();
        return new ResponseEntity<>(subscriptions, HttpStatus.OK);
    }

    @GetMapping("/expert/{expertId}")
    public ResponseEntity<?> getSubscriptionByExpertId(@PathVariable Long expertId) {
        try {
            SubscriptionDto subscription = subscriptionService.getSubscriptionByExpertId(expertId);
            return new ResponseEntity<>(subscription, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
        }
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<SubscriptionDto>> getSubscriptionsByStatus(@PathVariable String status) {
        try {
            SubscriptionStatus subscriptionStatus = SubscriptionStatus.valueOf(status.toUpperCase());
            List<SubscriptionDto> subscriptions = subscriptionService.getSubscriptionsByStatus(subscriptionStatus);
            return new ResponseEntity<>(subscriptions, HttpStatus.OK);
        } catch (IllegalArgumentException e) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateSubscriptionStatus(
            @PathVariable Long id,
            @RequestParam String status) {
        try {
            SubscriptionStatus subscriptionStatus = SubscriptionStatus.valueOf(status.toUpperCase());
            SubscriptionDto updated = subscriptionService.updateSubscriptionStatus(id, subscriptionStatus);
            return new ResponseEntity<>(updated, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @PostMapping("/{id}/renew")
    public ResponseEntity<?> renewSubscription(
            @PathVariable Long id,
            @RequestParam(required = false, defaultValue = "1") Integer months) {
        try {
            SubscriptionDto renewed = subscriptionService.renewSubscription(id, months);
            return new ResponseEntity<>(renewed, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @PostMapping("/{id}/extend")
    public ResponseEntity<?> extendSubscription(
            @PathVariable Long id,
            @RequestParam Integer months) {
        try {
            SubscriptionDto extended = subscriptionService.extendSubscription(id, months);
            return new ResponseEntity<>(extended, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteSubscription(@PathVariable Long id) {
        try {
            subscriptionService.deleteSubscription(id);
            return new ResponseEntity<>("Subscription deleted successfully", HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }
}
