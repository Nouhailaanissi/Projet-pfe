package com.medismart.medismart_backend.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "medications")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Medication {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String dosage;

    private String timing;

    @ManyToOne
    @JoinColumn(name = "patient_id")
    private Patient patient;
}