import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Mail, Phone, Calendar, Pill, AlertTriangle, FileText, ClipboardList, Plus, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { usePatient } from "@/lib/hooks/use-api";
import { useApp } from "@/lib/app-context";
import { toast } from "sonner";

export const Route = createFileRoute("/patient/$patientId")({
  head: () => ({
    meta: [
      { title: "Patient — MediSmart" },
      { name: "description", content: "Comprehensive patient record with history, notes and appointments." },
    ],
  }),
  component: PatientDetailPage,
});

type Tab = "history" | "notes" | "appts";

function PatientDetailPage() {
  const { patientId } = Route.useParams();
  const { user, t, dir } = useApp();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("history");
  const [newNote, setNewNote] = useState("");

  useEffect(() => {
    if (!user) navigate({ to: "/portal", search: { role: "doctor" } });
    else if (user.role !== "doctor") navigate({ to: "/dashboard-patient" });
  }, [user, navigate]);

  const { data: patient, isLoading } = usePatient(patientId);
  const [notes, setNotes] = useState(patient?.notes ?? []);

  useEffect(() => { setNotes(patient?.notes ?? []); }, [patient]);

  if (!user) return null;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-secondary/30" dir={dir}>
        <p className="text-muted-foreground">{t("svLoading")}</p>
      </div>
    );
  }

  if (!patient) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-secondary/30" dir={dir}>
        <div className="text-center">
          <p className="text-lg font-semibold">{t("pxNotFound")}</p>
          <Link to="/dashboard" className="text-primary text-sm mt-2 inline-block">{t("pxBack")}</Link>
        </div>
      </div>
    );
  }

  const initials = patient.name.split(" ").map((s) => s[0]).join("");

  return (
    <div className="min-h-screen bg-secondary/30" dir={dir}>
      <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        <Link to="/dashboard" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition">
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> {t("pxBack")}
        </Link>

        {/* Header */}
        <section className="bg-card rounded-2xl border shadow-card p-6 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="h-20 w-20 rounded-2xl bg-gradient-primary text-primary-foreground flex items-center justify-center text-2xl font-bold shrink-0">
              {initials}
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-bold tracking-tight">{patient.name}</h1>
              <p className="text-sm text-muted-foreground mt-0.5">{patient.condition}</p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5"><Mail className="h-3.5 w-3.5" />{patient.email}</span>
                <span className="inline-flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" />{patient.phone}</span>
                <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" />{t("pxDob")}: {patient.dob}</span>
              </div>
            </div>
            <div className="flex gap-2 shrink-0">
              <Button size="sm" variant="outline" onClick={() => toast.success(t("pxMessagePatient"), { description: patient.name })}>
                <MessageSquare className="h-4 w-4 me-1.5" /> {t("pxMessagePatient")}
              </Button>
              <Button size="sm" className="bg-primary hover:bg-primary-deep" onClick={() => navigate({ to: "/book" })}>
                <Plus className="h-4 w-4 me-1.5" /> {t("pxBookFollowup")}
              </Button>
            </div>
          </div>

          {/* Quick meta */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: t("pxGender"), value: patient.gender },
              { label: t("pxBlood"), value: patient.bloodType },
              { label: t("ddLastVisit"), value: patient.lastVisit },
              { label: t("pxAllergies"), value: patient.allergies.length ? patient.allergies.length : "—" },
            ].map((m) => (
              <div key={m.label} className="p-3 rounded-xl bg-secondary/60 border border-border/60">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">{m.label}</p>
                <p className="mt-1 text-sm font-medium text-foreground">{m.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tabs */}
        <section className="bg-card rounded-2xl border shadow-card overflow-hidden">
          <div className="flex border-b overflow-x-auto">
            {([
              { id: "history", label: t("pxMedicalHistory"), icon: AlertTriangle },
              { id: "notes", label: t("pxClinicalNotes"), icon: FileText },
              { id: "appts", label: t("pxApptHistory"), icon: ClipboardList },
            ] as { id: Tab; label: string; icon: any }[]).map((tb) => {
              const active = tab === tb.id;
              return (
                <button
                  key={tb.id}
                  onClick={() => setTab(tb.id)}
                  className={`flex items-center gap-2 px-5 py-3.5 text-sm font-medium border-b-2 transition whitespace-nowrap ${
                    active ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <tb.icon className="h-4 w-4" /> {tb.label}
                </button>
              );
            })}
          </div>

          <div className="p-5 sm:p-6">
            {tab === "history" && (
              <div className="grid md:grid-cols-2 gap-5">
                <InfoBlock icon={AlertTriangle} title={t("pxAllergies")} items={patient.allergies} empty={t("pxNone")} tone="warning" />
                <InfoBlock icon={FileText} title={t("pxChronic")} items={patient.chronicConditions} empty={t("pxNone")} tone="primary" />
                <div className="md:col-span-2">
                  <div className="flex items-center gap-2 mb-3">
                    <Pill className="h-4 w-4 text-primary" />
                    <h3 className="font-semibold text-sm">{t("pxMedications")}</h3>
                  </div>
                  {patient.medications.length === 0 ? (
                    <p className="text-sm text-muted-foreground">{t("pxNone")}</p>
                  ) : (
                    <ul className="grid sm:grid-cols-2 gap-2">
                      {patient.medications.map((m, i) => (
                        <li key={i} className="p-3 rounded-xl border bg-secondary/40 text-sm">
                          <p className="font-medium text-foreground">{m.name}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{m.dosage}</p>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}

            {tab === "notes" && (
              <div className="space-y-4">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newNote.trim()) return;
                    setNotes([{ date: new Date().toLocaleDateString(), author: user.name, text: newNote.trim() }, ...notes]);
                    setNewNote("");
                    toast.success(t("pxAddNote"));
                  }}
                  className="flex flex-col sm:flex-row gap-2"
                >
                  <Input value={newNote} onChange={(e) => setNewNote(e.target.value)} placeholder={t("pxAddNote")} className="h-10" />
                  <Button type="submit" className="bg-primary hover:bg-primary-deep">
                    <Plus className="h-4 w-4 me-1.5" /> {t("save")}
                  </Button>
                </form>
                {notes.length === 0 ? (
                  <p className="text-sm text-muted-foreground py-6 text-center">{t("pxNone")}</p>
                ) : (
                  <ul className="space-y-3">
                    {notes.map((n, i) => (
                      <li key={i} className="p-4 rounded-xl border bg-secondary/30">
                        <div className="flex items-center justify-between text-xs text-muted-foreground mb-1.5">
                          <span className="font-medium text-foreground">{n.author}</span>
                          <span>{n.date}</span>
                        </div>
                        <p className="text-sm leading-relaxed">{n.text}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {tab === "appts" && (
              <ul className="divide-y">
                {patient.history.map((h, i) => (
                  <li key={i} className="py-3.5 flex items-center gap-4">
                    <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <Calendar className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{h.reason}</p>
                      <p className="text-xs text-muted-foreground">{h.doctor} · {h.date}</p>
                    </div>
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                      h.status === "completed" ? "bg-secondary text-secondary-foreground"
                      : h.status === "confirmed" ? "bg-accent/15 text-accent-foreground"
                      : "bg-warning/20 text-warning-foreground"
                    }`}>{t(h.status)}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

function InfoBlock({ icon: Icon, title, items, empty, tone }: { icon: any; title: string; items: string[]; empty: string; tone: "warning" | "primary" }) {
  const toneCls = tone === "warning" ? "text-warning-foreground bg-warning/15" : "text-primary bg-primary/10";
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <span className={`h-7 w-7 rounded-lg inline-flex items-center justify-center ${toneCls}`}><Icon className="h-3.5 w-3.5" /></span>
        <h3 className="font-semibold text-sm">{title}</h3>
      </div>
      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground">{empty}</p>
      ) : (
        <ul className="flex flex-wrap gap-2">
          {items.map((it, i) => (
            <li key={i} className="text-xs px-2.5 py-1 rounded-full bg-secondary border border-border/60 text-foreground">{it}</li>
          ))}
        </ul>
      )}
    </div>
  );
}