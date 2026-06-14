package com.medismart.medismart_backend.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "medical_records")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class MedicalRecord {
    @Id
    private Long id;

    private String name;

    private String date;

    @Column(name = "patient_id")
    private Long patientId;
}