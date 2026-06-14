package com.medismart.medismart_backend.controller;

import com.medismart.medismart_backend.entity.Notification;
import com.medismart.medismart_backend.repository.NotificationRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private final NotificationRepository notificationRepository;

    public NotificationController(NotificationRepository notificationRepository) {
        this.notificationRepository = notificationRepository;
    }

    @GetMapping("/patient/{id}")
    public List<Notification> getByPatient(@PathVariable Long id) {
        return notificationRepository.findByPatientId(id);
    }
}
