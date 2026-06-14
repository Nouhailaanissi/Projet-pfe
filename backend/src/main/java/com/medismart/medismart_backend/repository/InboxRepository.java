package com.medismart.medismart_backend.repository;

import com.medismart.medismart_backend.entity.InboxMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface InboxRepository extends JpaRepository<InboxMessage, Long> {
    List<InboxMessage> findByPatientId(Long patientId);
}