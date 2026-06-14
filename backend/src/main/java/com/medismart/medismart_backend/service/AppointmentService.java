package com.medismart.medismart_backend.service;

import com.medismart.medismart_backend.dto.BookingResponse;
import com.medismart.medismart_backend.entity.Appointment;
import com.medismart.medismart_backend.entity.Doctor;
import com.medismart.medismart_backend.entity.Patient;
import com.medismart.medismart_backend.repository.AppointmentRepository;
import com.medismart.medismart_backend.repository.DoctorRepository;
import com.medismart.medismart_backend.repository.PatientRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class AppointmentService {

    private static final Logger log = LoggerFactory.getLogger(AppointmentService.class);

    private final AppointmentRepository appointmentRepository;
    private final EmailService emailService;
    private final DoctorRepository doctorRepository;
    private final PatientRepository patientRepository;

    public AppointmentService(AppointmentRepository appointmentRepository,
                              EmailService emailService,
                              DoctorRepository doctorRepository,
                              PatientRepository patientRepository) {
        this.appointmentRepository = appointmentRepository;
        this.emailService = emailService;
        this.doctorRepository = doctorRepository;
        this.patientRepository = patientRepository;
    }

    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }

    @Transactional
    public BookingResponse createAppointment(Appointment appointment) {
        Patient patient = patientRepository.findById(appointment.getPatient().getId())
                .orElseThrow(() -> new RuntimeException("Patient non trouvé"));

        Doctor doctor = doctorRepository.findById(appointment.getDoctor().getId())
                .orElseThrow(() -> new RuntimeException("Doctor non trouvé"));

        appointment.setPatient(patient);
        appointment.setDoctor(doctor);

        Appointment savedApp = appointmentRepository.save(appointment);
        return buildResponse(savedApp, sendConfirmationEmail(savedApp));
    }

    @Transactional
    public Appointment updateAppointment(Long id, Appointment appointment) {
        Appointment existing = appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Rendez-vous non trouvé"));

        String previousStatus = existing.getStatus();
        if (appointment.getStatus() != null) {
            existing.setStatus(appointment.getStatus());
        }

        Appointment saved = appointmentRepository.save(existing);

        boolean becameConfirmed = appointment.getStatus() != null
                && !appointment.getStatus().equalsIgnoreCase(previousStatus)
                && isConfirmedStatus(appointment.getStatus());

        if (becameConfirmed) {
            sendConfirmationEmail(saved);
        }

        return saved;
    }

    private BookingResponse buildResponse(Appointment appointment, EmailResult emailResult) {
        return new BookingResponse(
                appointment,
                emailResult.sent(),
                emailResult.to(),
                emailResult.message()
        );
    }

    private EmailResult sendConfirmationEmail(Appointment appointment) {
        Patient patient = appointment.getPatient();
        Doctor doctor = appointment.getDoctor();

        String patientEmail = resolvePatientEmail(patient);
        if (patientEmail == null) {
            String message = "Aucune adresse email trouvée pour le patient";
            log.warn(message);
            return new EmailResult(false, null, message);
        }

        String recipientEmail;
        try {
            recipientEmail = emailService.resolveRecipient(patientEmail);
        } catch (IllegalArgumentException e) {
            return new EmailResult(false, null, e.getMessage());
        }

        String patientName = formatName(patient.getFirstName(), patient.getLastName());
        String doctorName = "Dr. " + formatName(doctor.getFirstName(), doctor.getLastName());

        try {
            emailService.sendBookingConfirmation(
                    patientEmail,
                    patientName,
                    doctorName,
                    doctor.getSpecialty(),
                    doctor.getClinic(),
                    appointment.getAppointmentDate(),
                    appointment.getStatus()
            );
            return new EmailResult(true, recipientEmail, "Email de confirmation envoyé");
        } catch (Exception e) {
            log.error("Erreur envoi email à {}: {}", recipientEmail, e.getMessage());
            return new EmailResult(false, recipientEmail, e.getMessage());
        }
    }

    private String resolvePatientEmail(Patient patient) {
        if (patient.getUser() != null && patient.getUser().getEmail() != null && !patient.getUser().getEmail().isBlank()) {
            return patient.getUser().getEmail();
        }
        if (patient.getEmail() != null && !patient.getEmail().isBlank()) {
            return patient.getEmail();
        }
        return null;
    }

    private String formatName(String firstName, String lastName) {
        String first = firstName != null ? firstName.trim() : "";
        String last = lastName != null ? lastName.trim() : "";
        return (first + " " + last).trim();
    }

    private boolean isConfirmedStatus(String status) {
        return "confirmed".equalsIgnoreCase(status) || "confirmé".equalsIgnoreCase(status);
    }

    private record EmailResult(boolean sent, String to, String message) {}
}
