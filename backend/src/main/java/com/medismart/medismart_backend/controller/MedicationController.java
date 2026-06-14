package com.medismart.medismart_backend.controller;

import com.medismart.medismart_backend.entity.Medication;
import com.medismart.medismart_backend.repository.MedicationRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/medications")
public class MedicationController {

    private final MedicationRepository medicationRepository;

    public MedicationController(MedicationRepository medicationRepository) {
        this.medicationRepository = medicationRepository;
    }

    @GetMapping("/patient/{id}")
    public List<Medication> getMedications(@PathVariable Long id) {
        return medicationRepository.findByPatientId(id);
    }
}
