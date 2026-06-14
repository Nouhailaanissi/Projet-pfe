import type { ApiAppointment, ApiDoctor, ApiPatient } from "@/lib/api";
import type { Appointment, Doctor, PatientRecord } from "@/lib/mock-data";

const AVATAR_COLORS = ["#0056b3", "#10b981", "#0ea5e9", "#8b5cf6", "#f59e0b", "#ef4444"];

function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}

function mapStatus(status?: string): Appointment["status"] {
  const s = (status ?? "pending").toLowerCase();
  if (s === "confirmed" || s === "completed" || s === "canceled" || s === "cancelled") {
    return s === "cancelled" ? "canceled" : (s as Appointment["status"]);
  }
  return "pending";
}

export function mapDoctor(d: ApiDoctor): Doctor {
  const id = d.id ?? 0;
  return {
    id: String(id),
    name: `Dr. ${d.firstName} ${d.lastName}`,
    specialty: d.specialty ?? "General Physician",
    rating: 4.5 + (id % 5) * 0.1,
    reviews: 50 + id * 30,
    distanceKm: 1 + (id % 6) * 0.8,
    experienceYears: 5 + (id % 15),
    available: d.status === "approved" || d.status === "APPROVED" ? "Today" : "—",
    avatarColor: AVATAR_COLORS[id % AVATAR_COLORS.length],
    email: d.email ?? d.user?.email,
    clinic: d.clinic ?? undefined,
    status: normalizeDoctorStatus(d.status),
  };
}

function normalizeDoctorStatus(status?: string): Doctor["status"] {
  const s = (status ?? "approved").toLowerCase();
  if (s === "pending" || s === "suspended") return s;
  return "approved";
}

export function mapAppointment(a: ApiAppointment): Appointment | null {
  if (!a.appointmentDate || !a.doctor || !a.patient) return null;
  const date = new Date(a.appointmentDate);
  const doctor = a.doctor;
  const patient = a.patient;

  return {
    id: String(a.id),
    patientName: `${patient.firstName} ${patient.lastName}`,
    time: formatTime(a.appointmentDate),
    reason: "Consultation",
    status: mapStatus(a.status),
    doctorId: String(doctor.id),
    doctorName: `Dr. ${doctor.firstName} ${doctor.lastName}`,
    clinic: doctor.clinic ?? undefined,
    date: date.toISOString().split("T")[0],
    patientId: String(patient.id),
  };
}

export function mapPatient(p: ApiPatient): PatientRecord {
  return {
    id: String(p.id),
    name: `${p.firstName} ${p.lastName}`,
    email: p.email ?? p.user?.email ?? "",
    phone: p.phone ?? "",
    dob: p.dateOfBirth ?? "",
    gender: (p.gender as PatientRecord["gender"]) ?? "Other",
    bloodType: p.bloodGroup ?? "—",
    lastVisit: "—",
    condition: "—",
    allergies: [],
    chronicConditions: [],
    medications: [],
    notes: [],
    history: [],
  };
}

export function mapRole(role: string): "patient" | "doctor" | "admin" {
  const r = role.toLowerCase();
  if (r === "doctor") return "doctor";
  if (r === "admin") return "admin";
  return "patient";
}

export function toApiRole(role: "patient" | "doctor"): string {
  return role === "doctor" ? "DOCTOR" : "PATIENT";
}
