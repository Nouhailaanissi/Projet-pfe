import { api, ApiError } from "@/lib/api";
import { mapRole } from "@/lib/mappers";
import type { Role, User } from "@/lib/app-context";

const ROLE_ERRORS: Record<Role, string> = {
  patient: "Ce compte n'est pas un compte patient. Utilisez la connexion médecin.",
  doctor: "Ce compte n'est pas un compte médecin. Utilisez la connexion patient.",
  admin: "Ce compte n'a pas les droits administrateur.",
};

export async function resolveUserProfile(
  email: string,
  apiUser: { id: number; role: string },
): Promise<Pick<User, "patientId" | "doctorId" | "name" | "specialty" | "clinic" | "phone" | "firstName" | "lastName">> {
  const role = mapRole(apiUser.role);

  if (role === "doctor") {
    const doctors = await api.getDoctors();
    const doctor = doctors.find((d) => d.user?.id === apiUser.id || d.email === email);
    if (doctor) {
      return {
        name: `Dr. ${doctor.firstName} ${doctor.lastName}`,
        doctorId: doctor.id,
        firstName: doctor.firstName,
        lastName: doctor.lastName,
        specialty: doctor.specialty,
        clinic: doctor.clinic,
      };
    }
    return { name: email.split("@")[0] };
  }

  if (role === "admin") {
    return { name: "Super Admin" };
  }

  const patients = await api.getPatients();
  const patient = patients.find((p) => p.user?.id === apiUser.id || p.email === email);
  if (patient) {
    return {
      name: `${patient.firstName} ${patient.lastName}`,
      patientId: patient.id,
      firstName: patient.firstName,
      lastName: patient.lastName,
      phone: patient.phone,
    };
  }

  const display = email.split("@")[0].replace(/^./, (c) => c.toUpperCase());
  return { name: display };
}

export async function loginWithApi(
  email: string,
  password: string,
  expectedRole: Role,
): Promise<User> {
  const apiUser = await api.login(email, password);
  const role = mapRole(apiUser.role);

  if (role !== expectedRole) {
    throw new ApiError(ROLE_ERRORS[expectedRole], 403);
  }

  const profile = await resolveUserProfile(email, apiUser);

  return {
    id: apiUser.id,
    email: apiUser.email,
    role,
    ...profile,
  };
}

export async function registerWithApi(data: {
  email: string;
  password: string;
  role: "patient" | "doctor";
  firstName: string;
  lastName: string;
  phone?: string;
  dateOfBirth?: string;
  specialty?: string;
  clinic?: string;
}): Promise<User> {
  const apiUser = await api.register(data.email, data.password, data.role === "doctor" ? "DOCTOR" : "PATIENT");

  if (data.role === "doctor") {
    const doctor = await api.createDoctor({
      firstName: data.firstName,
      lastName: data.lastName,
      specialty: data.specialty,
      clinic: data.clinic,
      email: data.email,
      status: "pending",
      user: { id: apiUser.id },
    });
    return {
      id: apiUser.id,
      email: data.email,
      role: "doctor",
      name: `Dr. ${data.firstName} ${data.lastName}`,
      doctorId: doctor.id,
    };
  }

  const patient = await api.createPatient({
    firstName: data.firstName,
    lastName: data.lastName,
    phone: data.phone,
    email: data.email,
    dateOfBirth: data.dateOfBirth,
    user: { id: apiUser.id },
  });

  return {
    id: apiUser.id,
    email: data.email,
    role: "patient",
    name: `${data.firstName} ${data.lastName}`,
    patientId: patient.id,
  };
}
