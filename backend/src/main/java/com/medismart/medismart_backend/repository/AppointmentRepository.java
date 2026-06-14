package com.medismart.medismart_backend.repository;

import com.medismart.medismart_backend.entity.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    long countByPatientId(Long patientId);
}