const API_BASE = import.meta.env.VITE_API_URL ?? "";

export interface ApiUser {
  id: number;
  email: string;
  password?: string;
  role: string;
}

export interface ApiDoctor {
  id: number;
  firstName: string;
  lastName: string;
  specialty?: string;
  clinic?: string;
  email?: string;
  status?: string;
  user?: Partial<ApiUser> | null;
}

export interface ApiPatient {
  id: number;
  firstName: string;
  lastName: string;
  phone?: string;
  email?: string;
  gender?: string;
  bloodGroup?: string;
  dateOfBirth?: string;
  user?: Partial<ApiUser> | null;
}

export interface ApiAppointment {
  id: number;
  appointmentDate?: string;
  status?: string;
  doctor?: ApiDoctor;
  patient?: ApiPatient;
}

export interface ApiBookingResponse {
  appointment: ApiAppointment;
  emailSent: boolean;
  emailTo?: string;
  emailMessage?: string;
}

export interface ApiMedication {
  id: number;
  name: string;
  dosage?: string;
  timing?: string;
}

export interface ApiActivity {
  id: number;
  title: string;
  description?: string;
  type?: string;
}

export interface ApiInboxMessage {
  id: number;
  senderName?: string;
  senderInitials?: string;
  lastMessage?: string;
  timeAgo?: string;
  isRead?: boolean;
}

export interface ApiNotification {
  id: number;
  title?: string;
  message?: string;
  icon?: string;
  isRead?: boolean;
}

export interface ApiMedicalRecord {
  id: number;
  name: string;
  date?: string;
  patientId?: number;
}

export interface ApiDashboardSummary {
  totalAppointments: number;
  totalMedicalRecords: number;
  totalNotifications: number;
}

export interface ApiSleepRecord {
  id: number;
  bedtime?: string;
  wakeUpTime?: string;
  duration?: number;
  recordDate?: string;
}

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...options?.headers },
    ...options,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new ApiError(text || res.statusText, res.status);
  }

  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export const api = {
  login: (email: string, password: string) =>
    apiFetch<ApiUser>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  register: (email: string, password: string, role: string) =>
    apiFetch<ApiUser>("/api/users/register", {
      method: "POST",
      body: JSON.stringify({ email, password, role }),
    }),

  getDoctors: () => apiFetch<ApiDoctor[]>("/api/doctors"),

  getDoctor: (id: number) => apiFetch<ApiDoctor>(`/api/doctors/${id}`),

  updateDoctor: (id: number, data: Partial<ApiDoctor>) =>
    apiFetch<ApiDoctor>(`/api/doctors/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  createDoctor: (doctor: Partial<ApiDoctor>) =>
    apiFetch<ApiDoctor>("/api/doctors", {
      method: "POST",
      body: JSON.stringify(doctor),
    }),

  getPatients: () => apiFetch<ApiPatient[]>("/api/patients/all"),

  getPatient: (id: number) => apiFetch<ApiPatient>(`/api/patients/${id}`),

  createPatient: (patient: Partial<ApiPatient>) =>
    apiFetch<ApiPatient>("/api/patients/add", {
      method: "POST",
      body: JSON.stringify(patient),
    }),

  updatePatient: (id: number, data: Partial<ApiPatient>) =>
    apiFetch<ApiPatient>(`/api/patients/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  updateUser: (id: number, data: Partial<ApiUser>) =>
    apiFetch<ApiUser>(`/api/users/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  getAppointments: () => apiFetch<ApiAppointment[]>("/api/appointments/all"),

  bookAppointment: (appointment: {
    appointmentDate: string;
    status: string;
    doctor: { id: number };
    patient: { id: number };
  }) =>
    apiFetch<ApiBookingResponse>("/api/appointments/book", {
      method: "POST",
      body: JSON.stringify(appointment),
    }),

  updateAppointment: (id: number, data: Partial<ApiAppointment>) =>
    apiFetch<ApiAppointment>(`/api/appointments/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  getMedications: (patientId: number) =>
    apiFetch<ApiMedication[]>(`/api/medications/patient/${patientId}`),

  getActivities: (patientId: number) =>
    apiFetch<ApiActivity[]>(`/api/activities/patient/${patientId}`),

  getInbox: (patientId: number) =>
    apiFetch<ApiInboxMessage[]>(`/api/inbox/patient/${patientId}`),

  getNotifications: (patientId: number) =>
    apiFetch<ApiNotification[]>(`/api/notifications/patient/${patientId}`),

  getMedicalRecords: (patientId: number) =>
    apiFetch<ApiMedicalRecord[]>(`/api/medical-records/patient/${patientId}`),

  getDashboardSummary: (patientId: number) =>
    apiFetch<ApiDashboardSummary>(`/api/dashboard/summary/${patientId}`),

  getSleepHistory: (patientId: number) =>
    apiFetch<ApiSleepRecord[]>(`/api/sleep/history/${patientId}`),
};
