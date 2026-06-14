package com.medismart.medismart_backend.service;

import com.medismart.medismart_backend.entity.Doctor;
import com.medismart.medismart_backend.repository.DoctorRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class DoctorService {

    private final DoctorRepository doctorRepository;

    public DoctorService(DoctorRepository doctorRepository) {
        this.doctorRepository = doctorRepository;
    }

    public List<Doctor> getAllDoctors() {
        return doctorRepository.findAll();
    }

    public Doctor getDoctorById(Long id) {
        return doctorRepository.findById(id).orElse(null);
    }

    public Doctor saveDoctor(Doctor doctor) {
        return doctorRepository.save(doctor);
    }

    public Doctor updateDoctor(Long id, Doctor doctor) {
        Doctor existing = doctorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Doctor non trouvé"));
        if (doctor.getFirstName() != null) existing.setFirstName(doctor.getFirstName());
        if (doctor.getLastName() != null) existing.setLastName(doctor.getLastName());
        if (doctor.getEmail() != null) existing.setEmail(doctor.getEmail());
        if (doctor.getStatus() != null) existing.setStatus(doctor.getStatus());
        if (doctor.getSpecialty() != null) existing.setSpecialty(doctor.getSpecialty());
        if (doctor.getClinic() != null) existing.setClinic(doctor.getClinic());
        return doctorRepository.save(existing);
    }
}