import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { mapAppointment, mapDoctor, mapPatient } from "@/lib/mappers";

export function useDoctors(approvedOnly = false) {
  return useQuery({
    queryKey: ["doctors", approvedOnly],
    queryFn: async () => {
      const doctors = (await api.getDoctors()).map(mapDoctor);
      return approvedOnly ? doctors.filter((d) => d.status === "approved") : doctors;
    },
  });
}

export function useDoctor(id?: number) {
  return useQuery({
    queryKey: ["doctor", id],
    queryFn: () => api.getDoctor(id!),
    enabled: !!id,
  });
}

export function useUpdatePatient() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Parameters<typeof api.updatePatient>[1] }) =>
      api.updatePatient(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: ["patients"] });
      qc.invalidateQueries({ queryKey: ["patients", String(id)] });
    },
  });
}

export function useUpdateUser() {
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Parameters<typeof api.updateUser>[1] }) =>
      api.updateUser(id, data),
  });
}

export function usePatients() {
  return useQuery({
    queryKey: ["patients"],
    queryFn: async () => (await api.getPatients()).map(mapPatient),
  });
}

export function usePatient(id: string) {
  return useQuery({
    queryKey: ["patients", id],
    queryFn: async () => mapPatient(await api.getPatient(Number(id))),
    enabled: !!id && !Number.isNaN(Number(id)),
  });
}

export function useAppointments() {
  return useQuery({
    queryKey: ["appointments"],
    queryFn: async () =>
      (await api.getAppointments()).map(mapAppointment).filter((a): a is NonNullable<typeof a> => a !== null),
  });
}

export function usePatientAppointments(patientId?: number) {
  const q = useAppointments();
  return {
    ...q,
    data: q.data?.filter((a) => !patientId || a.patientId === String(patientId)),
  };
}

export function useDoctorAppointments(doctorId?: number) {
  const q = useAppointments();
  return {
    ...q,
    data: q.data?.filter((a) => !doctorId || a.doctorId === String(doctorId)),
  };
}

export function usePatientMedications(patientId?: number) {
  return useQuery({
    queryKey: ["medications", patientId],
    queryFn: () => api.getMedications(patientId!),
    enabled: !!patientId,
  });
}

export function usePatientActivities(patientId?: number) {
  return useQuery({
    queryKey: ["activities", patientId],
    queryFn: () => api.getActivities(patientId!),
    enabled: !!patientId,
  });
}

export function usePatientInbox(patientId?: number) {
  return useQuery({
    queryKey: ["inbox", patientId],
    queryFn: () => api.getInbox(patientId!),
    enabled: !!patientId,
  });
}

export function usePatientNotifications(patientId?: number) {
  return useQuery({
    queryKey: ["notifications", patientId],
    queryFn: () => api.getNotifications(patientId!),
    enabled: !!patientId,
  });
}

export function usePatientMedicalRecords(patientId?: number) {
  return useQuery({
    queryKey: ["medical-records", patientId],
    queryFn: () => api.getMedicalRecords(patientId!),
    enabled: !!patientId,
  });
}

export function usePatientDashboardSummary(patientId?: number) {
  return useQuery({
    queryKey: ["dashboard-summary", patientId],
    queryFn: () => api.getDashboardSummary(patientId!),
    enabled: !!patientId,
  });
}

export function useBookAppointment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: api.bookAppointment,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["appointments"] }),
  });
}

export function useUpdateDoctor() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Parameters<typeof api.updateDoctor>[1] }) =>
      api.updateDoctor(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["doctors"] }),
  });
}

export function useUpdateAppointment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Parameters<typeof api.updateAppointment>[1] }) =>
      api.updateAppointment(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["appointments"] }),
  });
}
