package com.medismart.medismart_backend.controller;

import com.medismart.medismart_backend.entity.MedicalRecord;
import com.medismart.medismart_backend.service.MedicalRecordService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/medical-records")
public class MedicalRecordController {

    private final MedicalRecordService medicalRecordService;

    public MedicalRecordController(MedicalRecordService medicalRecordService) {
        this.medicalRecordService = medicalRecordService;
    }

    @GetMapping("/all")
    public List<MedicalRecord> getAll() {
        return medicalRecordService.getAllMedicalRecords();
    }

    @GetMapping("/patient/{id}")
    public List<MedicalRecord> getByPatient(@PathVariable Long id) {
        return medicalRecordService.getByPatientId(id);
    }

    @GetMapping("/{id}")
    public MedicalRecord getById(@PathVariable Long id) {
        return medicalRecordService.getMedicalRecordById(id);
    }

    @PostMapping
    public MedicalRecord create(@RequestBody MedicalRecord record) {
        return medicalRecordService.saveMedicalRecord(record);
    }
}
