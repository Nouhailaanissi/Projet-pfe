package com.medismart.medismart_backend.controller;

import com.medismart.medismart_backend.entity.ChatMessage;
import com.medismart.medismart_backend.service.ChatService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/chat")
public class ChatController {

    private final ChatService chatService;

    public ChatController(ChatService chatService) {
        this.chatService = chatService;
    }

    @PostMapping("/send")
    public ResponseEntity<ChatMessage> sendMessage(@RequestBody ChatMessage message) {
        ChatMessage savedMessage = chatService.saveMessage(message);
        return ResponseEntity.ok(savedMessage);
    }

    @GetMapping("/history/{patientId}")
    public ResponseEntity<List<ChatMessage>> getChatHistory(@PathVariable Long patientId) {
        List<ChatMessage> history = chatService.getPatientHistory(patientId);
        return ResponseEntity.ok(history);
    }
}
