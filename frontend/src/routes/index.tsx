import { createFileRoute } from "@tanstack/react-router";
import { PatientPortal } from "@/components/PatientPortal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MediSmart — AI-Powered Gateway to Personalized Care" },
      { name: "description", content: "Describe your symptoms and let MediSmart's AI match you with the right local doctor in seconds." },
      { property: "og:title", content: "MediSmart — AI-Powered Healthcare" },
      { property: "og:description", content: "AI symptom matching and verified specialists, in one secure platform." },
    ],
  }),
  component: PatientPortal,
});
