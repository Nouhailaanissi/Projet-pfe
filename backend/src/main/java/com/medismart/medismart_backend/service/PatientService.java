package com.medismart.medismart_backend.service;

import com.medismart.medismart_backend.entity.Patient;
import com.medismart.medismart_backend.repository.PatientRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class PatientService {

    private final PatientRepository patientRepository;

    public PatientService(PatientRepository patientRepository) {
        this.patientRepository = patientRepository;
    }

    public List<Patient> getAllPatients() {
        return patientRepository.findAll();
    }

    public Patient getPatientById(Long id) {
        return patientRepository.findById(id).orElse(null);
    }

    public Patient savePatient(Patient patient) {
        return patientRepository.save(patient);
    }

    public Patient updatePatient(Long id, Patient patient) {
        Patient existing = patientRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Patient non trouvé"));
        if (patient.getFirstName() != null) existing.setFirstName(patient.getFirstName());
        if (patient.getLastName() != null) existing.setLastName(patient.getLastName());
        if (patient.getEmail() != null) existing.setEmail(patient.getEmail());
        if (patient.getPhone() != null) existing.setPhone(patient.getPhone());
        if (patient.getGender() != null) existing.setGender(patient.getGender());
        if (patient.getBloodGroup() != null) existing.setBloodGroup(patient.getBloodGroup());
        if (patient.getDateOfBirth() != null) existing.setDateOfBirth(patient.getDateOfBirth());
        return patientRepository.save(existing);
    }
}