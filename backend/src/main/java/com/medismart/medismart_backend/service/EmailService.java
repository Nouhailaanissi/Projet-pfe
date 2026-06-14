package com.medismart.medismart_backend.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Locale;

@Service
public class EmailService {

    private static final Logger log = LoggerFactory.getLogger(EmailService.class);
    private static final DateTimeFormatter DATE_FORMAT =
            DateTimeFormatter.ofPattern("EEEE d MMMM yyyy 'à' HH:mm", Locale.FRENCH);

    private final JavaMailSender mailSender;
    private final String fromEmail;
    private final String confirmationOverride;

    public EmailService(
            JavaMailSender mailSender,
            @Value("${spring.mail.username:}") String fromEmail,
            @Value("${medismart.mail.confirmation-to:}") String confirmationOverride) {
        this.mailSender = mailSender;
        this.fromEmail = fromEmail;
        this.confirmationOverride = confirmationOverride != null ? confirmationOverride.trim() : "";
    }

    public String resolveRecipient(String patientEmail) {
        if (!confirmationOverride.isBlank()) {
            return confirmationOverride;
        }
        if (patientEmail == null || patientEmail.isBlank()) {
            throw new IllegalArgumentException("Adresse email du patient manquante");
        }
        return patientEmail;
    }

    public void sendBookingConfirmation(
            String patientEmail,
            String patientName,
            String doctorName,
            String specialty,
            String clinic,
            LocalDateTime appointmentDate,
            String status) {
        if (fromEmail == null || fromEmail.isBlank()) {
            throw new IllegalStateException("spring.mail.username n'est pas configuré");
        }

        String toEmail = resolveRecipient(patientEmail);
        boolean redirected = !confirmationOverride.isBlank()
                && patientEmail != null
                && !patientEmail.isBlank()
                && !patientEmail.equalsIgnoreCase(toEmail);

        String formattedDate = appointmentDate != null
                ? appointmentDate.format(DATE_FORMAT)
                : "date à confirmer";

        String statusLabel = "confirmed".equalsIgnoreCase(status) || "confirmé".equalsIgnoreCase(status)
                ? "confirmé"
                : "enregistré (en attente de validation)";

        String body = String.format(
                Locale.FRENCH,
                """
                Bonjour %s,

                Votre rendez-vous MediSmart a bien été %s.

                Médecin : %s
                Spécialité : %s
                Établissement : %s
                Date : %s
                %s
                Connectez-vous à votre espace patient pour suivre votre rendez-vous.

                Cordialement,
                L'équipe MediSmart
                """,
                patientName != null && !patientName.isBlank() ? patientName : "cher patient",
                statusLabel,
                doctorName != null ? doctorName : "votre médecin",
                specialty != null && !specialty.isBlank() ? specialty : "—",
                clinic != null && !clinic.isBlank() ? clinic : "—",
                formattedDate,
                redirected
                        ? "\n[Copie admin] Email patient d'origine : " + patientEmail + "\n"
                        : ""
        );

        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(fromEmail);
        message.setTo(toEmail);
        message.setSubject("Confirmation de rendez-vous — MediSmart");
        message.setText(body);

        mailSender.send(message);
        if (redirected) {
            log.info("Email de confirmation redirigé vers {} (patient: {})", toEmail, patientEmail);
        } else {
            log.info("Email de confirmation envoyé à {}", toEmail);
        }
    }
}
