import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  LayoutDashboard, Calendar, Users, Settings, Stethoscope, Bell,
  Search, Menu, X, TrendingUp, Activity, AlertTriangle, Sparkles,
  CheckCircle2, Clock, ArrowUpRight, ChevronRight, Plus, Mail, Phone, Check, MessageSquare, CalendarDays,
} from "lucide-react";
import { initialNotifications, NotificationItem, type Appointment, type PatientRecord } from "@/lib/mock-data";
import { useAppointments, useDoctor, usePatients, useUpdateAppointment, useUpdateDoctor } from "@/lib/hooks/use-api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useApp } from "@/lib/app-context";
import type { ApiDoctor } from "@/lib/api";
import {
  getDoctorDisplayName,
  getDoctorInitials,
  getDoctorSpecialty,
} from "@/lib/doctor-profile";
import { toast } from "sonner";

const NAV_DEF = [
  { id: "dashboard", key: "ddDashboard", icon: LayoutDashboard },
  { id: "appointments", key: "ddAppointments", icon: Calendar },
  { id: "patients", key: "ddPatients", icon: Users },
  { id: "settings", key: "ddSettings", icon: Settings },
] as const;

type View = (typeof NAV_DEF)[number]["id"];

export function DoctorDashboard() {
  const { user, updateUser, t } = useApp();
  const navigate = useNavigate();
  const { data: doctorProfile } = useDoctor(user?.doctorId);
  const { data: allAppointments = [] } = useAppointments();
  const { data: patientsRecords = [] } = usePatients();
  const updateAppointment = useUpdateAppointment();
  const appointments = useMemo(
    () => (user?.doctorId ? allAppointments.filter((a) => a.doctorId === String(user.doctorId)) : allAppointments),
    [allAppointments, user?.doctorId],
  );
  const stats = {
    totalPatients: patientsRecords.length,
    todaysAppointments: appointments.length,
    pendingConsultations: appointments.filter((a) => a.status === "pending").length,
    satisfaction: 96,
  };
  const [active, setActive] = useState<View>("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [openNew, setOpenNew] = useState(false);
  const [viewPatient, setViewPatient] = useState<any>(null);

  useEffect(() => {
    if (!user) navigate({ to: "/portal", search: { role: "doctor" } });
    else if (user.role !== "doctor") navigate({ to: "/dashboard-patient" });
  }, [user, navigate]);

  useEffect(() => {
    if (!doctorProfile || !user?.doctorId) return;
    const name = getDoctorDisplayName(doctorProfile, user);
    const specialty = getDoctorSpecialty(doctorProfile, user);
    if (name !== user.name || specialty !== user.specialty) {
      updateUser({
        name,
        specialty,
        clinic: doctorProfile.clinic,
        firstName: doctorProfile.firstName,
        lastName: doctorProfile.lastName,
      });
    }
  }, [doctorProfile, user, updateUser]);

  if (!user) return null;

  const aiAlerts = appointments.filter((a) => a.symptomsAI);

  const filteredPatients = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return patientsRecords;
    return patientsRecords.filter((p) =>
      [p.name, p.email, p.condition].some((v) => v.toLowerCase().includes(q))
    );
  }, [patientsRecords, search]);

  const confirmAppointment = async (appt: Appointment) => {
    try {
      await updateAppointment.mutateAsync({
        id: Number(appt.id),
        data: { status: "confirmed" },
      });
      toast.success(t("ddReviewConfirm"), {
        description: `${appt.patientName} — ${t("pdEmailSent")}`,
      });
    } catch {
      toast.error("Impossible de confirmer le rendez-vous.");
    }
  };

  const filteredAppointments = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return appointments;
    return appointments.filter((a) =>
      [a.patientName, a.reason].some((v) => v.toLowerCase().includes(q))
    );
  }, [appointments, search]);

  return (
    <div className="min-h-screen flex bg-secondary/30">
      <aside
        className={`fixed lg:static inset-y-0 start-0 z-40 w-64 bg-sidebar border-e border-sidebar-border flex flex-col transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0 rtl:translate-x-full rtl:lg:translate-x-0"
        }`}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-sidebar-border">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-gradient-primary flex items-center justify-center">
              <Stethoscope className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-bold tracking-tight text-sidebar-foreground">Medi<span className="text-primary">Smart</span></span>
          </Link>
          <button onClick={() => setMobileOpen(false)} className="lg:hidden p-1">
            <X className="h-5 w-5 text-sidebar-foreground" />
          </button>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {NAV_DEF.map((n) => {
            const isActive = active === n.id;
            return (
              <button
                key={n.id}
                onClick={() => { setActive(n.id); setMobileOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-card"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                }`}
              >
                <n.icon className="h-4 w-4" />
                {t(n.key)}
              </button>
            );
          })}
        </nav>
        <DoctorSidebarProfile
          user={user}
          doctor={doctorProfile}
          onOpenSettings={() => { setActive("settings"); setMobileOpen(false); }}
          clinicianLabel={t("ddClinician")}
        />
      </aside>

      {mobileOpen && <div className="fixed inset-0 z-30 bg-foreground/40 lg:hidden" onClick={() => setMobileOpen(false)} />}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-background border-b px-4 sm:px-6 flex items-center gap-4 sticky top-0 z-20">
          <button onClick={() => setMobileOpen(true)} className="lg:hidden p-2 -ms-2">
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex-1 max-w-md relative">
            <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={active === "patients" ? t("ddSearchPatients") : t("ddSearchAll")}
              className="w-full h-10 ps-9 pe-4 rounded-lg bg-secondary border-0 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <NotificationsBell />
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-x-hidden">
          {active === "dashboard" && (
            <DashboardView
              aiAlerts={aiAlerts}
              appointments={filteredAppointments}
              stats={stats}
              userName={user.name}
              onNew={() => setOpenNew(true)}
              onNavigate={(v: View) => setActive(v)}
              onViewPatient={(a: any) => setViewPatient(a)}
              onConfirmAppointment={confirmAppointment}
            />
          )}
          {active === "appointments" && (
            <AppointmentsView appointments={filteredAppointments} onNew={() => setOpenNew(true)} onViewPatient={(a: any) => setViewPatient(a)} />
          )}
          {active === "patients" && <PatientsView patients={filteredPatients} />}
          {active === "settings" && (
            <SettingsView
              user={user}
              doctor={doctorProfile}
              onSaved={(name, specialty) => updateUser({ name, specialty })}
            />
          )}
        </main>
      </div>

      {openNew && <NewAppointmentModal onClose={() => setOpenNew(false)} />}
      {viewPatient && (
        <PatientFileModal
          appt={viewPatient}
          onClose={() => setViewPatient(null)}
          onConfirm={() => confirmAppointment(viewPatient)}
        />
      )}
    </div>
  );
}

function DoctorSidebarProfile({
  user,
  doctor,
  onOpenSettings,
  clinicianLabel,
}: {
  user: { name: string; firstName?: string; lastName?: string; specialty?: string; email: string };
  doctor?: ApiDoctor | null;
  onOpenSettings: () => void;
  clinicianLabel: string;
}) {
  const displayName = getDoctorDisplayName(doctor, user);
  const specialty = getDoctorSpecialty(doctor, user, clinicianLabel);
  const initials = getDoctorInitials(
    doctor?.firstName ?? user.firstName,
    doctor?.lastName ?? user.lastName,
    displayName,
  );

  return (
    <div className="p-3 border-t border-sidebar-border">
      <button
        type="button"
        onClick={onOpenSettings}
        className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-sidebar-accent transition text-start cursor-pointer"
        title="Ouvrir les paramètres du profil"
      >
        <div className="h-9 w-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold shrink-0">
          {initials}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-sidebar-foreground truncate">{displayName}</p>
          <p className="text-xs text-sidebar-foreground/60 truncate">{specialty}</p>
          {doctor?.clinic && (
            <p className="text-[11px] text-sidebar-foreground/50 truncate mt-0.5">{doctor.clinic}</p>
          )}
        </div>
        <ChevronRight className="h-4 w-4 text-sidebar-foreground/40 shrink-0 rtl:rotate-180" />
      </button>
    </div>
  );
}

// ---------- Views ----------
function DashboardView({
  aiAlerts,
  appointments,
  stats,
  userName,
  onNew,
  onNavigate,
  onViewPatient,
  onConfirmAppointment,
}: {
  aiAlerts: Appointment[];
  appointments: Appointment[];
  stats: { totalPatients: number; todaysAppointments: number; pendingConsultations: number; satisfaction: number };
  userName: string;
  onNew: () => void;
  onNavigate: (v: View) => void;
  onViewPatient: (a: Appointment) => void;
  onConfirmAppointment: (a: Appointment) => void;
}) {
  const { t } = useApp();
  const first = userName.split(" ").slice(-1)[0];
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">{t("ddGoodMorning")} {first}</h1>
          <p className="text-muted-foreground mt-1">{t("ddGoodMorningSub")}</p>
        </div>
        <Button onClick={onNew} className="bg-primary hover:bg-primary-deep cursor-pointer">
          <Plus className="h-4 w-4 me-2" /> {t("ddNewAppt")}
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
        <StatCard icon={Users} label={t("ddTotalPatients")} value={stats.totalPatients.toLocaleString()} delta={t("ddDelta12")} tone="primary" onClick={() => onNavigate("patients")} />
        <StatCard icon={Calendar} label={t("ddTodaysAppts")} value={stats.todaysAppointments} delta={t("ddDeltaUpcoming")} tone="accent" onClick={() => onNavigate("appointments")} />
        <StatCard icon={Clock} label={t("ddPending")} value={stats.pendingConsultations} delta={t("ddDeltaPriority")} tone="warning" onClick={() => onNavigate("appointments")} />
        <StatCard icon={TrendingUp} label={t("ddSatisfaction")} value={`${stats.satisfaction}%`} delta={t("ddDeltaSat")} tone="accent" onClick={() => onNavigate("dashboard")} />
      </div>

      <section>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-primary flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <h2 className="text-lg font-semibold">{t("ddAiAlerts")}</h2>
            <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">{aiAlerts.length} {t("new")}</span>
          </div>
        </div>
        <div className="grid lg:grid-cols-2 gap-4">
          {aiAlerts.map((a: any) => (
            <SymptomAlertCard
              key={a.id}
              appt={a}
              onView={() => onViewPatient(a)}
              onConfirm={() => onConfirmAppointment(a)}
            />
          ))}
        </div>
      </section>

      <section className="bg-card rounded-2xl shadow-card border">
        <div className="p-5 border-b flex items-center justify-between">
          <div>
            <h2 className="font-semibold">{t("ddTodaysSchedule")}</h2>
            <p className="text-xs text-muted-foreground mt-0.5">{t("ddAppointmentsCount", { n: appointments.length })}</p>
          </div>
          <Button variant="ghost" size="sm" className="text-primary cursor-pointer" onClick={() => onNavigate("appointments")}>
            {t("seeAll")} <ArrowUpRight className="h-4 w-4 ms-1" />
          </Button>
        </div>
        <ul className="divide-y">
          {appointments.map((a: any) => (
            <li key={a.id} className="p-4 sm:p-5 flex items-center gap-4 hover:bg-secondary/50 transition">
              <div className="h-11 w-11 rounded-xl bg-primary/10 text-primary flex flex-col items-center justify-center shrink-0">
                <span className="text-[10px] uppercase font-semibold leading-none">{a.time.split(" ")[1]}</span>
                <span className="text-sm font-bold leading-tight">{a.time.split(" ")[0]}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{a.patientName}</p>
                <p className="text-sm text-muted-foreground truncate">{a.reason}</p>
              </div>
              <StatusBadge status={a.status} />
              <ChevronRight className="h-4 w-4 text-muted-foreground hidden sm:block rtl:rotate-180" />
            </li>
          ))}
        </ul>
      </section>

      <WeeklyCalendar appointments={appointments} />
    </>
  );
}

function AppointmentsView({ appointments, onNew, onViewPatient }: any) {
  const { t } = useApp();
  return (
    <>
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">{t("ddAppointments")}</h1>
          <p className="text-muted-foreground mt-1">{t("ddMatching", { n: appointments.length })}</p>
        </div>
        <Button onClick={onNew} className="bg-primary hover:bg-primary-deep cursor-pointer">
          <Plus className="h-4 w-4 me-2" /> {t("ddNewAppt")}
        </Button>
      </div>
      <section className="bg-card rounded-2xl shadow-card border">
        <ul className="divide-y">
          {appointments.length === 0 && (
            <li className="p-10 text-center text-muted-foreground text-sm">{t("ddNoAppts")}</li>
          )}
          {appointments.map((a: any) => (
            <li
              key={a.id}
              onClick={() => onViewPatient?.(a)}
              className="p-5 flex items-center gap-4 hover:bg-secondary/50 transition cursor-pointer"
            >
              <div className="h-11 w-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Calendar className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{a.patientName}</p>
                <p className="text-sm text-muted-foreground truncate">{a.reason}</p>
              </div>
              <span className="text-sm text-foreground hidden sm:block">{a.time}</span>
              <StatusBadge status={a.status} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function PatientsView({ patients }: { patients: PatientRecord[] }) {
  const { t } = useApp();
  const navigate = useNavigate();
  return (
    <>
      <div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">{t("ddPatients")}</h1>
        <p className="text-muted-foreground mt-1">{t("ddMatching", { n: patients.length })}</p>
      </div>
      <section className="bg-card rounded-2xl shadow-card border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/60 text-muted-foreground">
              <tr>
                <th className="text-start px-5 py-3 font-medium">{t("ddName")}</th>
                <th className="text-start px-5 py-3 font-medium">{t("ddContact")}</th>
                <th className="text-start px-5 py-3 font-medium">{t("ddCondition")}</th>
                <th className="text-start px-5 py-3 font-medium">{t("ddLastVisit")}</th>
              </tr>
            </thead>
            <tbody>
              {patients.length === 0 && (
                <tr><td colSpan={4} className="p-10 text-center text-muted-foreground">{t("ddNoPatients")}</td></tr>
              )}
              {patients.map((p) => (
                <tr
                  key={p.id}
                  onClick={() => navigate({ to: "/patient/$patientId", params: { patientId: p.id } })}
                  className="border-t hover:bg-secondary/30 cursor-pointer transition-colors"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-semibold">
                        {p.name.split(" ").map((s) => s[0]).join("")}
                      </div>
                      <span className="font-medium text-foreground">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-col gap-0.5 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5"><Mail className="h-3 w-3" />{p.email}</span>
                      <span className="inline-flex items-center gap-1.5"><Phone className="h-3 w-3" />{p.phone}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-foreground">{p.condition}</td>
                  <td className="px-5 py-4 text-muted-foreground whitespace-nowrap">{p.lastVisit}</td>
                  <td className="px-5 py-4 text-end"><ChevronRight className="h-4 w-4 text-muted-foreground inline rtl:rotate-180" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function SettingsView({
  user,
  doctor,
  onSaved,
}: {
  user: { name: string; email: string; doctorId?: number };
  doctor?: { firstName: string; lastName: string; specialty?: string; clinic?: string; email?: string };
  onSaved: (name: string, specialty: string) => void;
}) {
  const { t } = useApp();
  const updateDoctor = useUpdateDoctor();
  const [firstName, setFirstName] = useState(doctor?.firstName ?? user.name.replace(/^Dr\.\s*/, "").split(" ")[0] ?? "");
  const [lastName, setLastName] = useState(doctor?.lastName ?? user.name.replace(/^Dr\.\s*/, "").split(" ").slice(1).join(" ") ?? "");
  const [specialty, setSpecialty] = useState(doctor?.specialty ?? "");
  const [clinic, setClinic] = useState(doctor?.clinic ?? "");
  const [email, setEmail] = useState(doctor?.email ?? user.email);
  const [notifAi, setNotifAi] = useState(() => localStorage.getItem("medi.notif.ai") !== "false");
  const [notifBook, setNotifBook] = useState(() => localStorage.getItem("medi.notif.book") !== "false");
  const [notifDaily, setNotifDaily] = useState(() => localStorage.getItem("medi.notif.daily") !== "false");

  useEffect(() => {
    if (doctor) {
      setFirstName(doctor.firstName);
      setLastName(doctor.lastName);
      setSpecialty(doctor.specialty ?? "");
      setClinic(doctor.clinic ?? "");
      setEmail(doctor.email ?? user.email);
    }
  }, [doctor, user.email]);

  const saveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user.doctorId) return;
    try {
      await updateDoctor.mutateAsync({
        id: user.doctorId,
        data: { firstName, lastName, specialty, clinic, email },
      });
      const fullName = `Dr. ${firstName} ${lastName}`;
      onSaved(fullName, specialty);
      toast.success(t("save"));
    } catch {
      toast.error("Impossible d'enregistrer le profil");
    }
  };

  const saveNotifs = () => {
    localStorage.setItem("medi.notif.ai", String(notifAi));
    localStorage.setItem("medi.notif.book", String(notifBook));
    localStorage.setItem("medi.notif.daily", String(notifDaily));
    toast.success(t("save"));
  };

  return (
    <>
      <div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">{t("ddSettings")}</h1>
        <p className="text-muted-foreground mt-1">{t("ddSettingsSub")}</p>
      </div>
      <div className="grid md:grid-cols-2 gap-4 max-w-3xl">
        <form onSubmit={saveProfile} className="p-6 rounded-2xl border border-border bg-card shadow-card">
          <h3 className="font-semibold">{t("ddProfile")}</h3>
          <p className="text-sm text-muted-foreground mt-1">{user.email}</p>
          <div className="mt-4 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <SettingsField label="Prénom" value={firstName} onChange={setFirstName} />
              <SettingsField label="Nom" value={lastName} onChange={setLastName} />
            </div>
            <SettingsField label={t("ddSpecialty")} value={specialty} onChange={setSpecialty} />
            <SettingsField label="Clinique" value={clinic} onChange={setClinic} />
            <SettingsField label={t("email")} value={email} onChange={setEmail} type="email" />
          </div>
          <Button type="submit" className="mt-4 bg-primary hover:bg-primary-deep" disabled={updateDoctor.isPending}>
            {t("save")}
          </Button>
        </form>
        <div className="p-6 rounded-2xl border border-border bg-card shadow-card">
          <h3 className="font-semibold">{t("ddNotifs")}</h3>
          <p className="text-sm text-muted-foreground mt-1">{t("ddNotifsSub")}</p>
          <ul className="mt-4 space-y-3 text-sm">
            {[
              { label: "Urgent AI alerts", checked: notifAi, set: setNotifAi },
              { label: "New bookings", checked: notifBook, set: setNotifBook },
              { label: "Daily summary email", checked: notifDaily, set: setNotifDaily },
            ].map(({ label, checked, set }) => (
              <li key={label} className="flex items-center justify-between">
                <span>{label}</span>
                <input type="checkbox" checked={checked} onChange={(e) => set(e.target.checked)} className="h-4 w-4 accent-primary" />
              </li>
            ))}
          </ul>
          <Button type="button" onClick={saveNotifs} variant="outline" className="mt-4">{t("save")}</Button>
        </div>
      </div>
    </>
  );
}

function SettingsField({
  label, value, onChange, type = "text", readOnly,
}: {
  label: string; value: string; onChange: (v: string) => void; type?: string; readOnly?: boolean;
}) {
  return (
    <label className="block text-sm">
      <span className="text-muted-foreground">{label}</span>
      <Input value={value} onChange={(e) => onChange(e.target.value)} type={type} readOnly={readOnly} className="mt-1.5 h-10" />
    </label>
  );
}

function Field({ label, defaultValue }: { label: string; defaultValue?: string }) {
  return (
    <label className="block text-sm">
      <span className="text-muted-foreground">{label}</span>
      <Input defaultValue={defaultValue} className="mt-1.5 h-10" />
    </label>
  );
}

// ---------- Modal ----------
function NewAppointmentModal({ onClose }: { onClose: () => void }) {
  const { t } = useApp();
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-card rounded-2xl border border-border shadow-elevated p-6 animate-in fade-in zoom-in-95">
        <div className="flex items-start justify-between mb-1">
          <h2 className="text-lg font-semibold">{t("ddNewAppt")}</h2>
          <button onClick={onClose} className="p-1 rounded-md hover:bg-secondary"><X className="h-4 w-4" /></button>
        </div>
        <p className="text-sm text-muted-foreground mb-5">{t("ddNewApptSub")}</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            toast.success(t("ddApptCreated"), { description: t("ddApptCreatedDesc") });
            onClose();
          }}
          className="space-y-3"
        >
          <Field label={t("ddPatientName")} defaultValue="" />
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-sm">
              <span className="text-muted-foreground">{t("ddDate")}</span>
              <Input type="date" className="mt-1.5 h-10" required />
            </label>
            <label className="block text-sm">
              <span className="text-muted-foreground">{t("ddTime")}</span>
              <Input type="time" className="mt-1.5 h-10" required />
            </label>
          </div>
          <label className="block text-sm">
            <span className="text-muted-foreground">{t("ddReason")}</span>
            <Input placeholder={t("ddReasonPlaceholder")} className="mt-1.5 h-10" />
          </label>
          <div className="flex gap-2 pt-2">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">{t("cancel")}</Button>
            <Button type="submit" className="flex-1 bg-primary hover:bg-primary-deep">
              <CheckCircle2 className="h-4 w-4 me-1.5" /> {t("confirm")}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ---------- Shared ----------
function StatCard({ icon: Icon, label, value, delta, tone, onClick }: { icon: any; label: string; value: string | number; delta: string; tone: "primary" | "accent" | "warning"; onClick?: () => void }) {
  const toneCls = {
    primary: "bg-primary/10 text-primary",
    accent: "bg-accent/15 text-accent",
    warning: "bg-warning/15 text-warning-foreground",
  }[tone];
  return (
    <button
      type="button"
      onClick={onClick}
      className="text-start bg-card rounded-2xl p-5 shadow-card border h-full flex flex-col justify-between cursor-pointer hover:shadow-elevated hover:-translate-y-0.5 transition-all focus:outline-none focus:ring-2 focus:ring-ring"
    >
      <div className="flex items-start justify-between">
        <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${toneCls}`}>
          <Icon className="h-5 w-5" />
        </div>
        <Activity className="h-4 w-4 text-muted-foreground/40" />
      </div>
      <div className="mt-4">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-2xl font-bold mt-1 tracking-tight">{value}</p>
        <p className="text-xs text-muted-foreground mt-1">{delta}</p>
      </div>
    </button>
  );
}

function StatusBadge({ status }: { status: string }) {
  const { t } = useApp();
  const map: Record<string, string> = {
    confirmed: "bg-accent/15 text-accent-foreground",
    pending: "bg-warning/20 text-warning-foreground",
    completed: "bg-secondary text-secondary-foreground",
  };
  const labelMap: Record<string, string> = {
    confirmed: t("confirmed"),
    pending: t("pending"),
    completed: t("completed"),
  };
  return (
    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${map[status] ?? ""}`}>
      {labelMap[status] ?? status}
    </span>
  );
}

function SymptomAlertCard({ appt, onView, onConfirm }: { appt: Appointment; onView?: () => void; onConfirm?: () => void }) {
  const { t } = useApp();
  const urgency = appt.urgency || "low";
  const urgencyMap = {
    high: { color: "bg-destructive text-destructive-foreground", label: t("ddHighUrgency"), ring: "ring-destructive/30" },
    medium: { color: "bg-warning text-warning-foreground", label: t("ddMedUrgency"), ring: "ring-warning/30" },
    low: { color: "bg-accent text-accent-foreground", label: t("ddLowUrgency"), ring: "ring-accent/30" },
  }[urgency as "high" | "medium" | "low"];

  return (
    <div
      onClick={onView}
      className={`relative bg-card rounded-2xl p-5 border shadow-card ring-1 cursor-pointer hover:shadow-elevated hover:-translate-y-0.5 transition-all ${urgencyMap.ring}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold text-sm">
            {appt.patientName.split(" ").map((n) => n[0]).join("")}
          </div>
          <div>
            <p className="font-semibold">{appt.patientName}</p>
            <p className="text-xs text-muted-foreground">{t("ddBooked")} {appt.time}</p>
          </div>
        </div>
        <span className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full ${urgencyMap.color}`}>
          <AlertTriangle className="h-3 w-3" />
          {urgencyMap.label}
        </span>
      </div>

      <div className="mt-4 p-3 rounded-xl bg-secondary/60 border border-border/60">
        <div className="flex items-center gap-1.5 mb-2">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">{t("ddAiSummary")}</span>
        </div>
        <p className="text-sm text-foreground leading-relaxed">{appt.symptomsAI}</p>
      </div>

      <div className="mt-4 flex gap-2" onClick={(e) => e.stopPropagation()}>
        <Button
          size="sm"
          className="flex-1 bg-primary hover:bg-primary-deep cursor-pointer"
          onClick={onConfirm}
          disabled={appt.status === "confirmed"}
        >
          <CheckCircle2 className="h-4 w-4 me-1.5" /> {t("ddReviewConfirm")}
        </Button>
        <Button size="sm" variant="outline" className="cursor-pointer" onClick={onView}>{t("ddViewChart")}</Button>
      </div>
    </div>
  );
}

function PatientFileModal({ appt, onClose, onConfirm }: { appt: any; onClose: () => void; onConfirm: () => void }) {
  const { t } = useApp();
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-card rounded-2xl border border-border shadow-elevated p-6 animate-in fade-in zoom-in-95">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
              {appt.patientName.split(" ").map((n: string) => n[0]).join("")}
            </div>
            <div>
              <h2 className="text-lg font-semibold">{appt.patientName}</h2>
              <p className="text-xs text-muted-foreground">{t("ddBooked")} {appt.time}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-md hover:bg-secondary cursor-pointer"><X className="h-4 w-4" /></button>
        </div>
        <div className="space-y-3 text-sm">
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-1">{t("ddReason")}</p>
            <p>{appt.reason}</p>
          </div>
          {appt.symptomsAI && (
            <div className="p-3 rounded-xl bg-secondary/60 border">
              <div className="flex items-center gap-1.5 mb-2">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">{t("ddAiSummary")}</span>
              </div>
              <p className="leading-relaxed">{appt.symptomsAI}</p>
            </div>
          )}
          <div className="flex items-center justify-between pt-2">
            <StatusBadge status={appt.status} />
            <Button
              size="sm"
              className="bg-primary hover:bg-primary-deep cursor-pointer"
              disabled={appt.status === "confirmed"}
              onClick={() => { onConfirm(); onClose(); }}
            >
              <CheckCircle2 className="h-4 w-4 me-1.5" /> {t("ddReviewConfirm")}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Notifications dropdown ----------
function NotificationsBell() {
  const { t } = useApp();
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<NotificationItem[]>(initialNotifications);
  const unread = items.filter((n) => n.unread).length;

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("[data-notif-root]")) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  const markAll = () => {
    setItems(items.map((n) => ({ ...n, unread: false })));
    toast.success(t("notifMarkAll"));
  };
  const markOne = (id: string) => setItems(items.map((n) => (n.id === id ? { ...n, unread: false } : n)));

  return (
    <div className="relative" data-notif-root>
      <button
        onClick={() => setOpen((v) => !v)}
        className="relative p-2 rounded-lg hover:bg-secondary transition cursor-pointer"
        aria-label="Notifications"
      >
        <Bell className="h-5 w-5 text-muted-foreground" />
        {unread > 0 && (
          <span className="absolute top-1 end-1 min-w-[18px] h-[18px] px-1 rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold flex items-center justify-center ring-2 ring-background">
            {unread}
          </span>
        )}
      </button>
      {open && (
        <div className="absolute end-0 mt-2 w-[340px] max-w-[92vw] rounded-xl border border-border bg-popover shadow-elevated z-50 overflow-hidden animate-in fade-in zoom-in-95">
          <div className="px-4 py-3 border-b flex items-center justify-between">
            <div>
              <p className="font-semibold text-sm">{t("notifTitle")}</p>
              <p className="text-xs text-muted-foreground">{unread} {t("notifUnread")}</p>
            </div>
            <button
              onClick={markAll}
              disabled={unread === 0}
              className="text-xs font-medium text-primary hover:underline disabled:text-muted-foreground disabled:no-underline cursor-pointer"
            >
              {t("notifMarkAll")}
            </button>
          </div>
          <ul className="max-h-96 overflow-y-auto divide-y">
            {items.length === 0 && (
              <li className="p-6 text-center text-sm text-muted-foreground">{t("notifEmpty")}</li>
            )}
            {items.map((n) => {
              const Icon = n.type === "ai" ? Sparkles : n.type === "booking" ? Calendar : n.type === "message" ? MessageSquare : Bell;
              const tone = n.type === "ai" ? "bg-destructive/10 text-destructive" : n.type === "booking" ? "bg-primary/10 text-primary" : "bg-accent/15 text-accent";
              return (
                <li
                  key={n.id}
                  onClick={() => markOne(n.id)}
                  className={`p-3.5 flex gap-3 cursor-pointer transition ${n.unread ? "bg-primary/5 hover:bg-primary/10" : "hover:bg-secondary/60"}`}
                >
                  <span className={`h-9 w-9 shrink-0 rounded-lg flex items-center justify-center ${tone}`}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium truncate">{n.title}</p>
                      {n.unread && <span className="h-2 w-2 rounded-full bg-primary shrink-0" />}
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">{n.description}</p>
                    <p className="text-[11px] text-muted-foreground mt-1">{n.time}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="px-4 py-2.5 border-t bg-secondary/40">
            <button
              onClick={() => { setOpen(false); toast.success(t("notifViewAll")); }}
              className="w-full text-xs font-medium text-primary hover:underline cursor-pointer flex items-center justify-center gap-1"
            >
              <Check className="h-3 w-3" /> {t("notifViewAll")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------- Weekly calendar ----------
function WeeklyCalendar({ appointments }: { appointments: any[] }) {
  const { t, lang } = useApp();
  // Build current week (Mon-Sun)
  const today = new Date();
  const dayIdx = (today.getDay() + 6) % 7; // 0 = Mon
  const monday = new Date(today);
  monday.setDate(today.getDate() - dayIdx);
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
  const locale = lang === "fr" ? "fr-FR" : lang === "ar" ? "ar-EG" : "en-US";
  // Distribute mock appointments across the week deterministically by id hash
  const apptByDay: Record<number, any[]> = {};
  appointments.forEach((a, i) => {
    const idx = i % 7;
    (apptByDay[idx] ||= []).push(a);
  });

  return (
    <section className="bg-card rounded-2xl shadow-card border">
      <div className="p-5 border-b flex items-center gap-3">
        <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
          <CalendarDays className="h-4 w-4" />
        </div>
        <div>
          <h2 className="font-semibold">{t("ddWeeklyCal")}</h2>
          <p className="text-xs text-muted-foreground mt-0.5">{t("ddWeeklyCalSub")}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-px bg-border">
        {days.map((d, i) => {
          const isToday = d.toDateString() === today.toDateString();
          const dayAppts = apptByDay[i] ?? [];
          return (
            <div key={i} className={`bg-card p-3 min-h-[120px] flex flex-col ${isToday ? "ring-2 ring-inset ring-primary" : ""}`}>
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">
                  {d.toLocaleDateString(locale, { weekday: "short" })}
                </span>
                <span className={`text-sm font-bold ${isToday ? "text-primary" : "text-foreground"}`}>{d.getDate()}</span>
              </div>
              {dayAppts.length === 0 ? (
                <p className="text-[11px] text-muted-foreground/60 mt-1">{t("ddNoneThisDay")}</p>
              ) : (
                <ul className="space-y-1.5">
                  {dayAppts.slice(0, 3).map((a) => (
                    <li
                      key={a.id}
                      className="text-[11px] px-2 py-1 rounded-md bg-primary/10 text-primary truncate font-medium"
                      title={`${a.time} · ${a.patientName}`}
                    >
                      {a.time.split(" ")[0]} · {a.patientName.split(" ")[0]}
                    </li>
                  ))}
                  {dayAppts.length > 3 && (
                    <li className="text-[11px] text-muted-foreground">+{dayAppts.length - 3}</li>
                  )}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
