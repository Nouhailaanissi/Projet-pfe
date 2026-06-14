import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import {
  LayoutDashboard, Calendar, FileText, Bell, MessageSquare, Settings, LogOut,
  Sparkles, Send, Stethoscope, ArrowUpRight, Activity, Pill, ChevronRight,
  Clock, CheckCircle2, AlertCircle, User, Shield, Globe,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SleepTracker } from "@/components/SleepTracker";
import { ProgressStepper } from "@/components/ProgressStepper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useApp, type Lang } from "@/lib/app-context";
import {
  usePatient,
  usePatientActivities,
  usePatientAppointments,
  usePatientDashboardSummary,
  usePatientInbox,
  usePatientMedicalRecords,
  usePatientMedications,
  usePatientNotifications,
  useUpdatePatient,
  useUpdateUser,
} from "@/lib/hooks/use-api";

export const Route = createFileRoute("/dashboard-patient")({
  head: () => ({
    meta: [
      { title: "Patient Dashboard — MediSmart" },
      { name: "description", content: "Your appointments, medical history and AI assistant in one place." },
    ],
  }),
  component: PatientDashboard,
});

type TabId = "overview" | "appointments" | "history" | "messages" | "notifications" | "settings";

const NAV_ITEMS: { id: TabId; key: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", key: "pdOverview", icon: LayoutDashboard },
  { id: "appointments", key: "pdAppointments", icon: Calendar },
  { id: "history", key: "pdHistory", icon: FileText },
  { id: "messages", key: "pdMessages", icon: MessageSquare },
  { id: "notifications", key: "pdNotifications", icon: Bell },
  { id: "settings", key: "pdSettings", icon: Settings },
];

function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div>
      <h1 className="text-2xl md:text-3xl font-bold tracking-tight">{title}</h1>
      {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
    </div>
  );
}

function PatientDashboard() {
  const { user, logout, updateUser, lang, setLang, t } = useApp();
  const navigate = useNavigate();
  const [active, setActive] = useState<TabId>("overview");
  const [prompt, setPrompt] = useState("");
  const [thinking, setThinking] = useState(false);

  const patientId = user?.patientId;
  const { data: appointments = [], isLoading: loadingAppts } = usePatientAppointments(patientId);
  const { data: summary } = usePatientDashboardSummary(patientId);
  const { data: medications = [] } = usePatientMedications(patientId);
  const { data: activities = [] } = usePatientActivities(patientId);
  const { data: inbox = [] } = usePatientInbox(patientId);
  const { data: notifications = [] } = usePatientNotifications(patientId);
  const { data: records = [] } = usePatientMedicalRecords(patientId);

  useEffect(() => {
    if (!user) navigate({ to: "/portal", search: { role: "patient" } });
    else if (user.role !== "patient") navigate({ to: user.role === "doctor" ? "/dashboard" : "/admin" });
  }, [user, navigate]);

  if (!user || user.role !== "patient") return null;

  const firstName = (user?.name ?? t("pdPatient")).split(" ")[0];

  const STATS = useMemo(() => [
    { id: "appointments", label: t("pdStatAppts"), value: String(summary?.totalAppointments ?? appointments.length), sub: t("pdStatApptsSub"), icon: Calendar, accent: "from-teal-500/15 to-teal-500/0", iconBg: "bg-teal-500/15 text-teal-600 dark:text-teal-400" },
    { id: "history", label: t("pdStatHistory"), value: String(summary?.totalMedicalRecords ?? records.length), sub: t("pdStatHistorySub"), icon: FileText, accent: "from-slate-500/15 to-slate-500/0", iconBg: "bg-slate-500/15 text-slate-600 dark:text-slate-300" },
    { id: "notifications", label: t("pdStatNotifs"), value: String(summary?.totalNotifications ?? notifications.length), sub: t("pdStatNotifsSub"), icon: Bell, accent: "from-emerald-500/15 to-emerald-500/0", iconBg: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" },
  ], [summary, appointments.length, records.length, notifications.length, t]);

  const handleAsk = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    setThinking(true);
    toast.success(t("pdAiAnalyzing"));
    setTimeout(() => {
      setThinking(false);
      toast(t("pdAiSuggested"), { description: t("pdAiSuggestedDesc") });
      setPrompt("");
    }, 1100);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader />

      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 md:py-10 grid lg:grid-cols-[260px_1fr] gap-6">
        {/* Sidebar */}
        <aside className="lg:sticky lg:top-20 self-start rounded-2xl border border-border bg-card p-3 shadow-card">
          <div className="px-3 py-3 mb-2 rounded-xl bg-gradient-to-br from-teal-500/10 to-emerald-500/5 border border-teal-500/15">
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">{t("pdPatient")}</p>
            <p className="mt-0.5 font-semibold text-foreground truncate">{user?.name ?? t("pdGuestPatient")}</p>
            <p className="text-xs text-muted-foreground truncate">{user?.email ?? "guest@medismart.io"}</p>
          </div>
          <nav className="space-y-0.5">
            {NAV_ITEMS.map((n) => {
              const Icon = n.icon;
              const isActive = active === n.id;
              return (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => setActive(n.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-teal-500 to-emerald-500 text-white shadow-md"
                      : "text-slate-600 dark:text-slate-300 hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{t(n.key)}</span>
                  {isActive && <ChevronRight className="h-3.5 w-3.5 ms-auto rtl:rotate-180" />}
                </button>
              );
            })}
            <div className="my-2 h-px bg-border" />
            <button
              onClick={() => { logout(); toast(t("pdSignedOut")); }}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-destructive hover:bg-destructive/10"
            >
              <LogOut className="h-4 w-4" /> {t("signOut")}
            </button>
          </nav>
        </aside>

        {/* Main */}
        <main className="space-y-6 min-w-0">
          <ProgressStepper
            hasAccount={!!user}
            hasAppointment={appointments.length > 0}
            emailSent={appointments.some((a) => a.status === "confirmed" || a.status === "pending")}
          />

          {active === "overview" && (
            <>
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
                    {t("pdWelcome")}, <span className="text-teal-600 dark:text-teal-400">{firstName}</span>
                  </h1>
                  <p className="text-sm text-muted-foreground mt-1">{t("pdWelcomeSub")}</p>
                </div>
                <Link to="/services">
                  <Button size="sm" variant="outline" className="rounded-xl border-teal-500/30 text-teal-700 dark:text-teal-300 hover:bg-teal-500/10">
                    {t("bookNewVisit")} <ArrowUpRight className="h-4 w-4 ms-1" />
                  </Button>
                </Link>
              </div>

              <section className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {STATS.map((s) => {
                  const Icon = s.icon;
                  return (
                    <article key={s.id} className="relative overflow-hidden rounded-xl border border-border bg-card p-5 shadow-card hover:shadow-elevated transition-shadow">
                      <div className={`absolute inset-0 bg-gradient-to-br ${s.accent} pointer-events-none`} />
                      <div className="relative flex items-start justify-between">
                        <div>
                          <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{s.label}</p>
                          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground">{s.value}</p>
                          <p className="mt-1 text-xs text-muted-foreground">{s.sub}</p>
                        </div>
                        <span className={`h-10 w-10 rounded-xl flex items-center justify-center ${s.iconBg}`}>
                          <Icon className="h-5 w-5" />
                        </span>
                      </div>
                    </article>
                  );
                })}
              </section>

              <section className="relative overflow-hidden rounded-2xl border border-teal-500/20 shadow-elevated">
                <div className="absolute inset-0 bg-gradient-to-br from-teal-600 via-teal-500 to-emerald-500" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(255,255,255,0.25),transparent_55%)]" />
                <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
                <div className="relative p-6 md:p-8 text-white">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 backdrop-blur ring-1 ring-white/30">
                      <Sparkles className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[11px] uppercase tracking-widest font-semibold text-white/80">{t("pdAiKicker")}</p>
                      <h2 className="text-xl md:text-2xl font-bold">{t("pdAiTitle")}</h2>
                    </div>
                  </div>
                  <p className="mt-3 text-sm md:text-base text-white/85 max-w-2xl">{t("pdAiDesc")}</p>
                  <form onSubmit={handleAsk} className="mt-6 flex flex-col sm:flex-row gap-2 sm:gap-3">
                    <div className="flex-1 flex items-center rounded-xl bg-white/95 dark:bg-card text-foreground px-4 h-12 shadow-card ring-1 ring-white/30 focus-within:ring-2 focus-within:ring-white">
                      <MessageSquare className="h-4 w-4 text-teal-600 me-2 shrink-0" />
                      <input
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder={t("pdAiPlaceholder")}
                        className="flex-1 bg-transparent outline-none text-sm placeholder:text-muted-foreground"
                      />
                    </div>
                    <Button type="submit" disabled={thinking} className="h-12 px-6 rounded-xl bg-white text-teal-700 hover:bg-white/90 font-semibold shadow-card">
                      {thinking ? t("pdThinking") : (<>{t("pdAskAi")} <Send className="h-4 w-4 ms-2" /></>)}
                    </Button>
                  </form>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {[t("pdChip1"), t("pdChip2"), t("pdChip3")].map((s) => (
                      <button key={s} onClick={() => setPrompt(s)} className="text-xs px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 ring-1 ring-white/25 backdrop-blur transition-colors">
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </section>

              <SleepTracker />

              <section className="grid md:grid-cols-2 gap-4">
                <article className="rounded-xl border border-border bg-card p-5 shadow-card">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold flex items-center gap-2"><Activity className="h-4 w-4 text-teal-600" /> {t("pdRecentActivity")}</h3>
                    <span className="text-xs text-muted-foreground">{t("thisWeek")}</span>
                  </div>
                  <ul className="mt-4 space-y-3 text-sm">
                    {activities.length === 0 && (
                      <li className="text-muted-foreground text-xs">{t("svLoading")}</li>
                    )}
                    {activities.map((i) => (
                      <li key={i.id} className="flex items-start gap-3">
                        <span className="mt-1 h-2 w-2 rounded-full bg-teal-500" />
                        <div>
                          <p className="font-medium text-foreground">{i.title}</p>
                          <p className="text-xs text-muted-foreground">{i.description ?? i.type ?? ""}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </article>

                <article className="rounded-xl border border-border bg-card p-5 shadow-card">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold flex items-center gap-2"><Pill className="h-4 w-4 text-emerald-600" /> {t("pdCurrentMeds")}</h3>
                    <Button size="sm" variant="ghost" className="h-8 text-xs">{t("manage")}</Button>
                  </div>
                  <ul className="mt-4 space-y-3 text-sm">
                    {medications.length === 0 && (
                      <li className="text-muted-foreground text-xs px-3">—</li>
                    )}
                    {medications.map((m) => (
                      <li key={m.id} className="flex items-center justify-between gap-3 px-3 py-2 rounded-lg bg-secondary/50">
                        <span className="font-medium text-foreground">{m.name} {m.dosage ?? ""}</span>
                        <span className="text-xs text-muted-foreground">{m.timing ?? ""}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </section>
            </>
          )}

          {active === "appointments" && (
            <>
              <SectionHeader title={t("pdAppointments")} subtitle={t("pdSubAppts")} />
              <section className="rounded-xl border border-border bg-card shadow-card divide-y">
                {loadingAppts && (
                  <div className="p-6 text-center text-muted-foreground text-sm">{t("svLoading")}</div>
                )}
                {!loadingAppts && appointments.length === 0 && (
                  <div className="p-6 text-center text-muted-foreground text-sm">Aucun rendez-vous</div>
                )}
                {appointments.map((a) => {
                  const Icon = a.status === "pending" ? Clock : a.status === "completed" ? AlertCircle : CheckCircle2;
                  const color = a.status === "pending" ? "text-amber-600" : a.status === "completed" ? "text-slate-500" : "text-emerald-600";
                  return (
                    <div key={a.id} className="flex items-center gap-4 p-4">
                      <div className="h-11 w-11 rounded-xl bg-teal-500/10 text-teal-600 flex items-center justify-center">
                        <Stethoscope className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-foreground truncate">{a.doctorName ?? "Médecin"}</p>
                        <p className="text-xs text-muted-foreground">{a.clinic ?? ""} · {a.date} {a.time}</p>
                      </div>
                      <span className={`text-xs font-medium flex items-center gap-1 ${color}`}>
                        <Icon className="h-4 w-4" /> {t(a.status === "confirmed" ? "confirmed" : a.status === "pending" ? "pending" : "completed")}
                      </span>
                    </div>
                  );
                })}
              </section>
              <Link to="/services">
                <Button className="rounded-xl bg-teal-600 hover:bg-teal-700">{t("bookNewAppointment")}</Button>
              </Link>
            </>
          )}

          {active === "history" && (
            <>
              <SectionHeader title={t("pdHistory")} subtitle={t("pdSubHistory")} />
              <section className="rounded-xl border border-border bg-card p-5 shadow-card">
                <h3 className="font-semibold mb-3 flex items-center gap-2"><FileText className="h-4 w-4 text-teal-600" /> {t("pdRecords")}</h3>
                <ul className="divide-y">
                  {records.length === 0 && (
                    <li className="py-3 text-sm text-muted-foreground">Aucun dossier médical</li>
                  )}
                  {records.map((r) => (
                    <li key={r.id} className="flex items-center justify-between py-3">
                      <span className="text-sm font-medium">{r.name}</span>
                      <span className="text-xs text-muted-foreground">{r.date ?? ""}</span>
                    </li>
                  ))}
                </ul>
              </section>
              <SleepTracker />
            </>
          )}

          {active === "messages" && (
            <>
              <SectionHeader title={t("pdMessages")} subtitle={t("pdSubMessages")} />
              <section className="rounded-xl border border-border bg-card shadow-card divide-y">
                {inbox.length === 0 && (
                  <div className="p-6 text-center text-muted-foreground text-sm">Aucun message</div>
                )}
                {inbox.map((m) => (
                  <div key={m.id} className="flex items-start gap-3 p-4 hover:bg-secondary/40 transition-colors cursor-pointer">
                    <div className="h-10 w-10 rounded-full bg-teal-500/15 text-teal-600 flex items-center justify-center font-semibold">
                      {(m.senderInitials ?? m.senderName ?? "?").slice(0, 2)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-semibold text-sm truncate">{m.senderName ?? "—"}</p>
                        <span className="text-[11px] text-muted-foreground">{m.timeAgo ?? ""}</span>
                      </div>
                      <p className="text-sm text-muted-foreground truncate">{m.lastMessage ?? ""}</p>
                    </div>
                    {!m.isRead && <span className="h-2 w-2 rounded-full bg-teal-500 mt-2" />}
                  </div>
                ))}
              </section>
            </>
          )}

          {active === "notifications" && (
            <>
              <SectionHeader title={t("pdNotifications")} subtitle={t("pdSubNotifications")} />
              <section className="space-y-3">
                {notifications.length === 0 && (
                  <div className="p-6 text-center text-muted-foreground text-sm rounded-xl border border-border bg-card">Aucune notification</div>
                )}
                {notifications.map((n) => (
                  <article key={n.id} className="flex items-start gap-3 p-4 rounded-xl border border-border bg-card shadow-card">
                    <span className="h-10 w-10 rounded-xl flex items-center justify-center bg-teal-500/15 text-teal-600">
                      <Bell className="h-5 w-5" />
                    </span>
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{n.title ?? "Notification"}</p>
                      <p className="text-xs text-muted-foreground">{n.message ?? ""}</p>
                    </div>
                  </article>
                ))}
              </section>
            </>
          )}

          {active === "settings" && patientId && (
            <PatientSettings
              patientId={patientId}
              userId={user.id}
              user={user}
              lang={lang}
              setLang={setLang}
              updateUser={updateUser}
              t={t}
            />
          )}

          <p className="text-[11px] text-muted-foreground flex items-center gap-1.5">
            <Stethoscope className="h-3 w-3" /> {t("pdAiDisclaimer")}
          </p>
        </main>
      </div>

      <SiteFooter />
    </div>
  );
}

function PatientSettings({
  patientId,
  userId,
  user,
  lang,
  setLang,
  updateUser,
  t,
}: {
  patientId: number;
  userId?: number;
  user: { name: string; email: string };
  lang: Lang;
  setLang: (l: Lang) => void;
  updateUser: (p: Partial<{ name: string; email: string; phone?: string }>) => void;
  t: (k: string) => string;
}) {
  const { data: patient } = usePatient(String(patientId));
  const updatePatient = useUpdatePatient();
  const updateUserApi = useUpdateUser();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [emailNotifs, setEmailNotifs] = useState(() => localStorage.getItem("medi.patient.notif.email") !== "false");
  const [smsNotifs, setSmsNotifs] = useState(() => localStorage.getItem("medi.patient.notif.sms") !== "false");

  useEffect(() => {
    if (patient) {
      const parts = patient.name.split(" ");
      setFirstName(parts[0] ?? "");
      setLastName(parts.slice(1).join(" "));
      setEmail(patient.email || user.email);
      setPhone(patient.phone || "");
    }
  }, [patient, user.email]);

  const saveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updatePatient.mutateAsync({
        id: patientId,
        data: { firstName, lastName, email, phone },
      });
      updateUser({ name: `${firstName} ${lastName}`, email, phone });
      toast.success(t("save"));
    } catch {
      toast.error("Impossible d'enregistrer le profil");
    }
  };

  const savePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId) return;
    if (password.length < 6) {
      toast.error("Le mot de passe doit faire au moins 6 caractères");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Les mots de passe ne correspondent pas");
      return;
    }
    try {
      await updateUserApi.mutateAsync({ id: userId, data: { password } });
      setPassword("");
      setConfirmPassword("");
      toast.success(t("save"));
    } catch {
      toast.error("Impossible de changer le mot de passe");
    }
  };

  const saveNotifs = () => {
    localStorage.setItem("medi.patient.notif.email", String(emailNotifs));
    localStorage.setItem("medi.patient.notif.sms", String(smsNotifs));
    toast.success(t("save"));
  };

  return (
    <>
      <SectionHeader title={t("pdSettings")} subtitle={t("pdSubSettings")} />
      <section className="grid md:grid-cols-2 gap-4">
        <form onSubmit={saveProfile} className="p-5 rounded-xl border border-border bg-card shadow-card space-y-3">
          <div className="flex items-center gap-3 mb-2">
            <span className="h-10 w-10 rounded-xl flex items-center justify-center bg-teal-500/15 text-teal-600">
              <User className="h-5 w-5" />
            </span>
            <div>
              <p className="font-semibold text-sm">{t("pdSettingProfile")}</p>
              <p className="text-xs text-muted-foreground">{t("pdSettingProfileD")}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-sm">
              <span className="text-muted-foreground">Prénom</span>
              <Input value={firstName} onChange={(e) => setFirstName(e.target.value)} className="mt-1.5 h-10" />
            </label>
            <label className="block text-sm">
              <span className="text-muted-foreground">Nom</span>
              <Input value={lastName} onChange={(e) => setLastName(e.target.value)} className="mt-1.5 h-10" />
            </label>
          </div>
          <label className="block text-sm">
            <span className="text-muted-foreground">{t("email")}</span>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1.5 h-10" />
          </label>
          <label className="block text-sm">
            <span className="text-muted-foreground">Téléphone</span>
            <Input value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-1.5 h-10" />
          </label>
          <Button type="submit" className="bg-teal-600 hover:bg-teal-700">{t("save")}</Button>
        </form>

        <form onSubmit={savePassword} className="p-5 rounded-xl border border-border bg-card shadow-card space-y-3">
          <div className="flex items-center gap-3 mb-2">
            <span className="h-10 w-10 rounded-xl flex items-center justify-center bg-teal-500/15 text-teal-600">
              <Shield className="h-5 w-5" />
            </span>
            <div>
              <p className="font-semibold text-sm">{t("pdSettingSecurity")}</p>
              <p className="text-xs text-muted-foreground">{t("pdSettingSecurityD")}</p>
            </div>
          </div>
          <label className="block text-sm">
            <span className="text-muted-foreground">{t("password")}</span>
            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1.5 h-10" />
          </label>
          <label className="block text-sm">
            <span className="text-muted-foreground">Confirmation</span>
            <Input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="mt-1.5 h-10" />
          </label>
          <Button type="submit" variant="outline">{t("save")}</Button>
        </form>

        <div className="p-5 rounded-xl border border-border bg-card shadow-card">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-10 w-10 rounded-xl flex items-center justify-center bg-teal-500/15 text-teal-600">
              <Bell className="h-5 w-5" />
            </span>
            <div>
              <p className="font-semibold text-sm">{t("pdSettingNotifs")}</p>
              <p className="text-xs text-muted-foreground">{t("pdSettingNotifsD")}</p>
            </div>
          </div>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center justify-between">
              <span>Email</span>
              <input type="checkbox" checked={emailNotifs} onChange={(e) => setEmailNotifs(e.target.checked)} className="h-4 w-4 accent-teal-600" />
            </li>
            <li className="flex items-center justify-between">
              <span>SMS</span>
              <input type="checkbox" checked={smsNotifs} onChange={(e) => setSmsNotifs(e.target.checked)} className="h-4 w-4 accent-teal-600" />
            </li>
          </ul>
          <Button type="button" onClick={saveNotifs} variant="outline" className="mt-4">{t("save")}</Button>
        </div>

        <div className="p-5 rounded-xl border border-border bg-card shadow-card">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-10 w-10 rounded-xl flex items-center justify-center bg-teal-500/15 text-teal-600">
              <Globe className="h-5 w-5" />
            </span>
            <div>
              <p className="font-semibold text-sm">{t("pdSettingLang")}</p>
              <p className="text-xs text-muted-foreground">{t("pdSettingLangD")}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {(["en", "fr", "ar"] as Lang[]).map((l) => (
              <Button
                key={l}
                type="button"
                variant={lang === l ? "default" : "outline"}
                className={lang === l ? "bg-teal-600 hover:bg-teal-700" : ""}
                onClick={() => setLang(l)}
              >
                {l === "en" ? "English" : l === "fr" ? "Français" : "العربية"}
              </Button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
