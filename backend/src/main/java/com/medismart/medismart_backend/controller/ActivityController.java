package com.medismart.medismart_backend.controller;

import com.medismart.medismart_backend.entity.Activity;
import com.medismart.medismart_backend.repository.ActivityRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/activities")
public class ActivityController {

    private final ActivityRepository activityRepository;

    public ActivityController(ActivityRepository activityRepository) {
        this.activityRepository = activityRepository;
    }

    @GetMapping("/patient/{id}")
    public List<Activity> getActivities(@PathVariable Long id) {
        return activityRepository.findByPatientId(id);
    }
}
