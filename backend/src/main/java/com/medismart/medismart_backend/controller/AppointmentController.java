package com.medismart.medismart_backend.controller;

import com.medismart.medismart_backend.dto.BookingResponse;
import com.medismart.medismart_backend.entity.Appointment;
import com.medismart.medismart_backend.service.AppointmentService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {

    private final AppointmentService appointmentService;

    public AppointmentController(AppointmentService appointmentService) {
        this.appointmentService = appointmentService;
    }

    @PostMapping("/book")
    public BookingResponse book(@RequestBody Appointment appointment) {
        return appointmentService.createAppointment(appointment);
    }

    @GetMapping("/all")
    public List<Appointment> getAll() {
        return appointmentService.getAllAppointments();
    }

    @PutMapping("/{id}")
    public Appointment update(@PathVariable Long id, @RequestBody Appointment appointment) {
        return appointmentService.updateAppointment(id, appointment);
    }
}
