package com.medismart.medismart_backend.controller;

import com.medismart.medismart_backend.entity.InboxMessage;
import com.medismart.medismart_backend.repository.InboxRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/inbox")
public class InboxController {

    private final InboxRepository inboxRepository;

    public InboxController(InboxRepository inboxRepository) {
        this.inboxRepository = inboxRepository;
    }

    @GetMapping("/patient/{id}")
    public List<InboxMessage> getInbox(@PathVariable Long id) {
        return inboxRepository.findByPatientId(id);
    }
}
