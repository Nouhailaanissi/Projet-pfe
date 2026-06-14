import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { CalendarCheck, ShieldCheck, Clock, CheckCircle2, ArrowRight, ArrowLeft, User, Stethoscope, Mail, AlertCircle } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useApp } from "@/lib/app-context";
import { api } from "@/lib/api";
import { useBookAppointment, useDoctors } from "@/lib/hooks/use-api";

export const Route = createFileRoute("/book")({
  head: () => ({
    meta: [
      { title: "Book Appointment — MediSmart" },
      { name: "description", content: "Book a secure, HIPAA-compliant appointment with a verified specialist in minutes." },
      { property: "og:title", content: "Secure Booking — MediSmart" },
      { property: "og:description", content: "End-to-end encrypted appointment booking." },
    ],
  }),
  component: BookPage,
});

const TIMES = ["09:00 AM", "10:30 AM", "11:15 AM", "01:00 PM", "02:30 PM", "03:30 PM", "04:45 PM"];

function BookPage() {
  const { t, dir, user } = useApp();
  const navigate = useNavigate();
  const { data: doctors = [], isLoading } = useDoctors(true);
  const bookMutation = useBookAppointment();
  const [step, setStep] = useState(1);
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [reason, setReason] = useState("");
  const [emailSent, setEmailSent] = useState<boolean | null>(null);
  const [emailTo, setEmailTo] = useState("");

  const doctor = doctors.find((d) => d.id === doctorId);

  const next = () => setStep((s) => Math.min(4, s + 1));
  const back = () => setStep((s) => Math.max(1, s - 1));

  const confirm = async () => {
    if (!doctor) return;

    try {
      let patientId = user?.patientId;
      if (!patientId) {
        const patients = await api.getPatients();
        const found = patients.find((p) => p.email === email || p.user?.email === email);
        patientId = found?.id;
      }

      if (!patientId) {
        toast.error("Compte patient requis. Veuillez vous inscrire d'abord.");
        return;
      }

      const [hours, minutesPart] = time.replace(" AM", "").replace(" PM", "").split(":");
      let hours24 = Number(hours);
      if (time.includes("PM") && hours24 < 12) hours24 += 12;
      if (time.includes("AM") && hours24 === 12) hours24 = 0;
      const appointmentDate = `${date}T${String(hours24).padStart(2, "0")}:${minutesPart}:00`;

      const result = await bookMutation.mutateAsync({
        appointmentDate,
        status: "pending",
        doctor: { id: Number(doctor.id) },
        patient: { id: patientId },
      });

      const sent = result.emailSent;
      const target = result.emailTo ?? email;
      setEmailSent(sent);
      setEmailTo(target);

      if (sent) {
        toast.success(t("bkConfirmed"), {
          description: t("bkEmailSent").replace("{email}", target),
        });
      } else {
        toast.warning(t("bkConfirmed"), {
          description: t("bkEmailFailed"),
        });
      }
      setStep(4);
    } catch {
      toast.error("Impossible de réserver le rendez-vous.");
    }
  };

  const canNext =
    (step === 1 && !!doctorId) ||
    (step === 2 && !!date && !!time) ||
    (step === 3 && !!name && !!email);

  const STEPS = [t("bkStep1"), t("bkStep2"), t("bkStep3"), t("bkStep4")];

  return (
    <div className="min-h-screen flex flex-col bg-background" dir={dir}>
      <SiteHeader />

      <section className="bg-gradient-hero border-b border-border/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-14">
          <span className="inline-flex items-center gap-2 bg-card border border-border px-3 py-1.5 rounded-full text-xs font-medium text-primary shadow-card">
            <ShieldCheck className="h-3.5 w-3.5" /> {t("bkBadge")}
          </span>
          <h1 className="mt-5 text-3xl md:text-5xl font-bold tracking-tight">
            {t("bkTitle1")} <span className="bg-gradient-primary bg-clip-text text-transparent">{t("bkTitle2")}</span>
          </h1>
          <p className="mt-3 text-muted-foreground max-w-2xl">{t("bkSub")}</p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto w-full px-4 sm:px-6 py-10">
        <ol className="flex items-center justify-between mb-8">
          {STEPS.map((label, i) => {
            const n = i + 1;
            const done = step > n;
            const active = step === n;
            return (
              <li key={label} className="flex-1 flex items-center">
                <div className="flex items-center gap-2">
                  <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-semibold transition ${
                    done ? "bg-accent text-accent-foreground"
                    : active ? "bg-primary text-primary-foreground shadow-card"
                    : "bg-secondary text-muted-foreground"
                  }`}>
                    {done ? <CheckCircle2 className="h-4 w-4" /> : n}
                  </div>
                  <span className={`text-xs sm:text-sm font-medium hidden sm:inline ${active ? "text-foreground" : "text-muted-foreground"}`}>{label}</span>
                </div>
                {n < 4 && <div className={`flex-1 h-px mx-3 ${step > n ? "bg-accent" : "bg-border"}`} />}
              </li>
            );
          })}
        </ol>

        <div className="bg-card border border-border rounded-3xl shadow-card p-6 md:p-8">
          {step === 1 && (
            <>
              <h2 className="text-xl font-semibold flex items-center gap-2"><Stethoscope className="h-5 w-5 text-primary" /> {t("bkChooseDoc")}</h2>
              <p className="text-sm text-muted-foreground mt-1">{t("bkChooseDocSub")}</p>
              <div className="mt-6 grid sm:grid-cols-2 gap-3">
                {isLoading && <p className="text-sm text-muted-foreground col-span-2">{t("svLoading")}</p>}
                {doctors.map((d) => {
                  const selected = doctorId === d.id;
                  return (
                    <button
                      key={d.id}
                      onClick={() => setDoctorId(d.id)}
                      className={`text-start p-4 rounded-2xl border transition ${
                        selected ? "border-primary bg-primary/5 shadow-card" : "border-border hover:border-primary/40"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-11 w-11 rounded-xl flex items-center justify-center text-primary-foreground font-semibold" style={{ backgroundColor: d.avatarColor }}>
                          {d.name.replace("Dr. ", "").split(" ").map((n) => n[0]).join("")}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold truncate">{d.name}</p>
                          <p className="text-xs text-muted-foreground">{d.specialty} · {d.distanceKm} km</p>
                        </div>
                        {selected && <CheckCircle2 className="h-5 w-5 text-primary" />}
                      </div>
                      <p className="mt-2 text-xs text-muted-foreground inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {t("bkNextAvail")} {d.available}</p>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h2 className="text-xl font-semibold flex items-center gap-2"><CalendarCheck className="h-5 w-5 text-primary" /> {t("bkPickDT")}</h2>
              <p className="text-sm text-muted-foreground mt-1">{t("bkSlotsWith")} {doctor?.name ?? ""}.</p>
              <div className="mt-6 grid sm:grid-cols-2 gap-6">
                <label className="block text-sm">
                  <span className="text-muted-foreground">{t("bkDate")}</span>
                  <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1.5 h-11" />
                </label>
                <div>
                  <span className="text-sm text-muted-foreground">{t("bkTime")}</span>
                  <div className="mt-1.5 grid grid-cols-3 gap-2">
                    {TIMES.map((tt) => (
                      <button
                        key={tt}
                        onClick={() => setTime(tt)}
                        className={`px-2 py-2 text-xs rounded-lg border transition ${
                          time === tt ? "bg-primary text-primary-foreground border-primary" : "border-border hover:border-primary"
                        }`}
                      >
                        {tt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <h2 className="text-xl font-semibold flex items-center gap-2"><User className="h-5 w-5 text-primary" /> {t("bkYourInfo")}</h2>
              <p className="text-sm text-muted-foreground mt-1">{t("bkYourInfoSub")}</p>
              <div className="mt-6 space-y-4 max-w-md">
                <label className="block text-sm">
                  <span className="text-muted-foreground">{t("bkFullName")}</span>
                  <Input value={name} onChange={(e) => setName(e.target.value)} placeholder={t("bkNamePh")} className="mt-1.5 h-11" />
                </label>
                <label className="block text-sm">
                  <span className="text-muted-foreground">{t("bkEmail")}</span>
                  <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t("bkEmailPh")} className="mt-1.5 h-11" />
                </label>
                <label className="block text-sm">
                  <span className="text-muted-foreground">{t("bkReason")}</span>
                  <Input value={reason} onChange={(e) => setReason(e.target.value)} placeholder={t("bkReasonPh")} className="mt-1.5 h-11" />
                </label>
              </div>
            </>
          )}

          {step === 4 && (
            <div className="text-center py-6">
              <div className="mx-auto h-16 w-16 rounded-full bg-accent/15 flex items-center justify-center">
                <CheckCircle2 className="h-8 w-8 text-accent-foreground" />
              </div>
              <h2 className="mt-5 text-2xl font-bold">{t("bkBooked")}</h2>
              <p className="mt-2 text-muted-foreground">
                {t("bkBookedDescA")} <strong className="text-foreground">{doctor?.name ?? ""}</strong> {t("bkBookedDescB")} {date || t("bkSelectedDate")} {t("bkBookedDescC")} {time || t("bkSelectedTime")}.
              </p>
              {emailSent === true && (
                <div className="mt-5 mx-auto max-w-md flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-start">
                  <Mail className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <p className="text-sm text-emerald-700 dark:text-emerald-300">
                    {t("bkEmailSent").replace("{email}", emailTo)}
                  </p>
                </div>
              )}
              {emailSent === false && (
                <div className="mt-5 mx-auto max-w-md flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-start">
                  <AlertCircle className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <p className="text-sm text-amber-700 dark:text-amber-300">{t("bkEmailFailed")}</p>
                </div>
              )}
              <div className="mt-6 inline-flex gap-3 flex-wrap justify-center">
                <Button onClick={() => navigate({ to: "/dashboard-patient" })} className="bg-primary hover:bg-primary-deep">{t("bkGoDash")}</Button>
                <Button variant="outline" onClick={() => { setStep(1); setDate(""); setTime(""); setName(user?.name ?? ""); setEmail(user?.email ?? ""); setReason(""); setEmailSent(null); }}>{t("bkAnother")}</Button>
              </div>
            </div>
          )}

          {step < 4 && (
            <div className="mt-8 flex items-center justify-between border-t pt-5">
              <Button variant="ghost" onClick={back} disabled={step === 1}>
                <ArrowLeft className="h-4 w-4 me-1.5" /> {t("bkBack")}
              </Button>
              {step < 3 ? (
                <Button onClick={next} disabled={!canNext} className="bg-primary hover:bg-primary-deep">
                  {t("bkNext")} <ArrowRight className="h-4 w-4 ms-1.5" />
                </Button>
              ) : (
                <Button onClick={confirm} disabled={!canNext} className="bg-accent hover:bg-accent-bright text-accent-foreground">
                  {t("bkConfirm")} <CheckCircle2 className="h-4 w-4 ms-1.5" />
                </Button>
              )}
            </div>
          )}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
