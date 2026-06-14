package com.medismart.medismart_backend.controller;

import com.medismart.medismart_backend.dto.DashboardSummary;
import com.medismart.medismart_backend.service.DashboardService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/summary/{patientId}")
    public ResponseEntity<DashboardSummary> getSummary(@PathVariable Long patientId) {
        try {
            DashboardSummary summary = dashboardService.getDashboardSummary(patientId);
            return ResponseEntity.ok(summary);
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }
}
