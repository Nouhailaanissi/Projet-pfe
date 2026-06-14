package com.medismart.medismart_backend.repository;

import com.medismart.medismart_backend.entity.MedicalRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface MedicalRecordRepository extends JpaRepository<MedicalRecord, Long> {
    long countByPatientId(Long patientId);
    List<MedicalRecord> findByPatientId(Long patientId);
}