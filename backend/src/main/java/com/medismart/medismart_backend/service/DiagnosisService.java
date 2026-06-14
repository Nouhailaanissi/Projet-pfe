package com.medismart.medismart_backend.service;

import org.springframework.stereotype.Service;

@Service
public class DiagnosisService {

    public String predictSpecialty(String symptoms) {
        String s = symptoms.toLowerCase();

        if (s.contains("قلب") || s.contains("صدر") || s.contains("coeur") || s.contains("chest") || s.contains("heart")) {
            return "Cardiologue";
        } else if (s.contains("عين") || s.contains("شوف") || s.contains("oeil") || s.contains("eye")) {
            return "Ophtalmologue";
        } else if (s.contains("جلد") || s.contains("حكة") || s.contains("peau") || s.contains("skin")) {
            return "Dermatologue";
        } else if (s.contains("عظام") || s.contains("رجل") || s.contains("os") || s.contains("bone")) {
            return "Orthopédiste";
        }

        return "Généraliste";
    }
}