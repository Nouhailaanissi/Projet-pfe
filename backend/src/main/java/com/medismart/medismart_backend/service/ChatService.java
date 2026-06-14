package com.medismart.medismart_backend.service;

import com.medismart.medismart_backend.entity.ChatMessage;
import com.medismart.medismart_backend.repository.ChatMessageRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ChatService {

    private final ChatMessageRepository chatRepository;

    public ChatService(ChatMessageRepository chatRepository) {
        this.chatRepository = chatRepository;
    }

    public ChatMessage saveMessage(ChatMessage message) {
        return chatRepository.save(message);
    }

    public List<ChatMessage> getPatientHistory(Long patientId) {
        return chatRepository.findByPatientId(patientId);
    }
}