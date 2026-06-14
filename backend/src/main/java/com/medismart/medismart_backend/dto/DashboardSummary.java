package com.medismart.medismart_backend.dto;

public class DashboardSummary {
    private long totalAppointments;
    private long totalMedicalRecords;
    private long totalNotifications;

    public DashboardSummary() {}

    public DashboardSummary(long totalAppointments, long totalMedicalRecords, long totalNotifications) {
        this.totalAppointments = totalAppointments;
        this.totalMedicalRecords = totalMedicalRecords;
        this.totalNotifications = totalNotifications;
    }

    public long getTotalAppointments() { return totalAppointments; }
    public void setTotalAppointments(long totalAppointments) { this.totalAppointments = totalAppointments; }

    public long getTotalMedicalRecords() { return totalMedicalRecords; }
    public void setTotalMedicalRecords(long totalMedicalRecords) { this.totalMedicalRecords = totalMedicalRecords; }

    public long getTotalNotifications() { return totalNotifications; }
    public void setTotalNotifications(long totalNotifications) { this.totalNotifications = totalNotifications; }
}