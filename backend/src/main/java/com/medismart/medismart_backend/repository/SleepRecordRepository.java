package com.medismart.medismart_backend.repository;

import com.medismart.medismart_backend.entity.SleepRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface SleepRecordRepository extends JpaRepository<SleepRecord, Long> {
    List<SleepRecord> findByPatientIdOrderByRecordDateDesc(Long patientId);
}