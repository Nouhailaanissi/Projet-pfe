package com.medismart.medismart_backend.dto;

import com.medismart.medismart_backend.entity.Appointment;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BookingResponse {
    private Appointment appointment;
    private boolean emailSent;
    private String emailTo;
    private String emailMessage;
}
