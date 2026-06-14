package com.medismart.medismart_backend.service;

import com.medismart.medismart_backend.dto.DashboardSummary;
import com.medismart.medismart_backend.repository.AppointmentRepository;
import com.medismart.medismart_backend.repository.MedicalRecordRepository;
import com.medismart.medismart_backend.repository.NotificationRepository;
import org.springframework.stereotype.Service;

@Service
public class DashboardService {

    private final AppointmentRepository appointmentRepository;
    private final MedicalRecordRepository medicalRecordRepository;
    private final NotificationRepository notificationRepository;

    public DashboardService(AppointmentRepository appointmentRepository,
                            MedicalRecordRepository medicalRecordRepository,
                            NotificationRepository notificationRepository) {
        this.appointmentRepository = appointmentRepository;
        this.medicalRecordRepository = medicalRecordRepository;
        this.notificationRepository = notificationRepository;
    }

    public DashboardSummary getDashboardSummary(Long patientId) {
        DashboardSummary summary = new DashboardSummary();
        summary.setTotalAppointments(appointmentRepository.countByPatientId(patientId));
        summary.setTotalMedicalRecords(medicalRecordRepository.countByPatientId(patientId));
        summary.setTotalNotifications(notificationRepository.countByPatientId(patientId));
        return summary;
    }
}