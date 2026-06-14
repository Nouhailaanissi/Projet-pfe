import type { ApiDoctor } from "@/lib/api";
import type { User } from "@/lib/app-context";

export function getDoctorInitials(firstName?: string, lastName?: string, fallbackName?: string) {
  if (firstName && lastName) {
    return `${firstName[0] ?? ""}${lastName[0] ?? ""}`.toUpperCase();
  }
  if (!fallbackName) return "DR";
  const parts = fallbackName.replace(/^Dr\.\s*/i, "").trim().split(/\s+/).filter(Boolean);
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("") || "DR";
}

export function getDoctorDisplayName(
  doctor?: Pick<ApiDoctor, "firstName" | "lastName"> | null,
  user?: Pick<User, "name" | "firstName" | "lastName"> | null,
) {
  if (doctor?.firstName && doctor?.lastName) {
    return `Dr. ${doctor.firstName} ${doctor.lastName}`;
  }
  if (user?.firstName && user?.lastName) {
    return `Dr. ${user.firstName} ${user.lastName}`;
  }
  return user?.name ?? "Médecin";
}

export function getDoctorSpecialty(
  doctor?: Pick<ApiDoctor, "specialty"> | null,
  user?: Pick<User, "specialty"> | null,
  fallback = "Clinicien",
) {
  return doctor?.specialty?.trim() || user?.specialty?.trim() || fallback;
}
