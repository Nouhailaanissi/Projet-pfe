package com.medismart.medismart_backend.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(name = "sleep_records")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class SleepRecord {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "patient_id", nullable = false)
    private Patient patient;

    private LocalTime bedtime;

    @Column(name = "wake_up_time")
    private LocalTime wakeUpTime;

    private double duration;

    @Column(name = "record_date")
    private LocalDate recordDate;
}