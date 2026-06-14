package com.medismart.medismart_backend.service;

import com.medismart.medismart_backend.entity.SleepRecord;
import com.medismart.medismart_backend.repository.SleepRecordRepository;
import org.springframework.stereotype.Service;
import java.time.Duration;
import java.util.List;

@Service
public class SleepService {

    private final SleepRecordRepository sleepRepository;

    public SleepService(SleepRecordRepository sleepRepository) {
        this.sleepRepository = sleepRepository;
    }

    public SleepRecord saveSleep(SleepRecord record) {
        if (record.getBedtime() != null && record.getWakeUpTime() != null) {
            Duration duration = Duration.between(record.getBedtime(), record.getWakeUpTime());
            long minutes = duration.toMinutes();

            if (minutes < 0) {
                minutes += 24 * 60;
            }

            record.setDuration(minutes / 60.0);
        }
        return sleepRepository.save(record);
    }

    public List<SleepRecord> getHistory(Long patientId) {
        return sleepRepository.findByPatientIdOrderByRecordDateDesc(patientId);
    }
}