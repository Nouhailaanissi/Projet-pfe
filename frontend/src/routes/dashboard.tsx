import { createFileRoute } from "@tanstack/react-router";
import { DoctorDashboard } from "@/components/DoctorDashboard";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Doctor Dashboard — MediCare+" },
      { name: "description", content: "Manage appointments, patients and AI symptom alerts." },
    ],
  }),
  component: DoctorDashboard,
});
