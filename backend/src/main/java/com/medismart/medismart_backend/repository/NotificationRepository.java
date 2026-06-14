package com.medismart.medismart_backend.repository;

import com.medismart.medismart_backend.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {
    long countByPatientId(Long patientId);
    List<Notification> findByPatientId(Long patientId);
}