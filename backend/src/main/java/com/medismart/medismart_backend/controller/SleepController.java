package com.medismart.medismart_backend.controller;

import com.medismart.medismart_backend.entity.SleepRecord;
import com.medismart.medismart_backend.service.SleepService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/sleep")
public class SleepController {

    private final SleepService sleepService;

    public SleepController(SleepService sleepService) {
        this.sleepService = sleepService;
    }

    @PostMapping("/add")
    public ResponseEntity<SleepRecord> addSleep(@RequestBody SleepRecord record) {
        return ResponseEntity.ok(sleepService.saveSleep(record));
    }

    @GetMapping("/history/{patientId}")
    public ResponseEntity<List<SleepRecord>> getSleepHistory(@PathVariable Long patientId) {
        return ResponseEntity.ok(sleepService.getHistory(patientId));
    }
}
