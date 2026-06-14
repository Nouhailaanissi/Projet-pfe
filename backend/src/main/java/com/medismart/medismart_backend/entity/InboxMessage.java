package com.medismart.medismart_backend.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "inbox_messages")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class InboxMessage {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "sender_name")
    private String senderName;

    @Column(name = "sender_initials")
    private String senderInitials;

    @Column(name = "last_message")
    private String lastMessage;

    @Column(name = "time_ago")
    private String timeAgo;

    @Column(name = "is_read")
    private boolean isRead;

    @ManyToOne
    @JoinColumn(name = "patient_id")
    private Patient patient;
}