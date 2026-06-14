import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  ShieldCheck,
  Search,
  Stethoscope,
  Building2,
  CalendarDays,
  CheckCircle2,
  Ban,
  RotateCcw,
  XCircle,
  Users,
  Activity,
  Clock3,
  AlertTriangle,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useApp } from "@/lib/app-context";
import type { Doctor, Appointment } from "@/lib/mock-data";
import { useAppointments, useDoctors, useUpdateAppointment, useUpdateDoctor } from "@/lib/hooks/use-api";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Super Admin — MediSmart" },
      { name: "description", content: "Super admin console for MediSmart." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminPage,
});

type DocStatus = NonNullable<Doctor["status"]>;
type ApptStatus = Appointment["status"];

function AdminPage() {
  const { user, t, dir } = useApp();
  const navigate = useNavigate();

  // Guard
  if (!user || user.role !== "admin") {
    return (
      <div dir={dir} className="min-h-screen flex flex-col bg-background">
        <SiteHeader />
        <main className="flex-1 flex items-center justify-center px-6">
          <div className="max-w-md text-center">
            <div className="mx-auto h-14 w-14 rounded-2xl bg-destructive/10 text-destructive flex items-center justify-center">
              <ShieldCheck className="h-7 w-7" />
            </div>
            <h1 className="mt-5 text-2xl font-semibold tracking-tight">{t("adminAccessDenied")}</h1>
            <p className="mt-2 text-muted-foreground">{t("adminAccessDeniedSub")}</p>
            <p className="mt-4 text-xs text-muted-foreground">{t("adminDemoEmail")}</p>
            <div className="mt-6 flex justify-center gap-2">
              <Button onClick={() => navigate({ to: "/" })} variant="outline">{t("adminGoHome")}</Button>
              <Link to="/portal" search={{ role: "doctor" }}>
                <Button>{t("signIn")}</Button>
              </Link>
            </div>
          </div>
        </main>
        <SiteFooter />
      </div>
    );
  }

  const [tab, setTab] = useState<"clinics" | "appts">("clinics");
  const { data: docs = [] } = useDoctors();
  const { data: appts = [] } = useAppointments();

  const pendingCount = docs.filter((d) => d.status === "pending").length;
  const activeCount = docs.filter((d) => d.status === "approved").length;

  return (
    <div dir={dir} className="min-h-screen flex flex-col bg-background">
      <SiteHeader />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-10 md:py-14">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold">
              <ShieldCheck className="h-3.5 w-3.5" /> {t("adminClinicianSignIn")}
            </span>
            <h1 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight">{t("adminTitle")}</h1>
            <p className="mt-2 text-muted-foreground max-w-2xl">{t("adminSub")}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatTile icon={Building2} label={t("adminStatClinics")} value={docs.length} />
          <StatTile icon={Clock3} label={t("adminStatPending")} value={pendingCount} accent />
          <StatTile icon={CalendarDays} label={t("adminStatAppts")} value={appts.length} />
          <StatTile icon={Users} label={t("adminStatActive")} value={activeCount} />
        </div>

        {/* Tabs */}
        <div className="mt-10 flex items-center gap-1 p-1 rounded-xl bg-secondary/50 w-fit">
          <TabBtn active={tab === "clinics"} onClick={() => setTab("clinics")} icon={Stethoscope}>
            {t("adminTabClinics")}
          </TabBtn>
          <TabBtn active={tab === "appts"} onClick={() => setTab("appts")} icon={CalendarDays}>
            {t("adminTabAppts")}
          </TabBtn>
        </div>

        <div className="mt-6">
          {tab === "clinics" ? (
            <ClinicsTable docs={docs} />
          ) : (
            <AppointmentsTable appts={appts} />
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

/* ---------- Stat tile ---------- */
function StatTile({ icon: Icon, label, value, accent }: { icon: any; label: string; value: number; accent?: boolean }) {
  return (
    <div className="rounded-2xl border border-border/60 bg-card p-5 flex items-center justify-between">
      <div>
        <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">{label}</p>
        <p className="mt-2 text-3xl font-semibold tracking-tight">{value}</p>
      </div>
      <div className={cn(
        "h-11 w-11 rounded-xl flex items-center justify-center",
        accent ? "bg-amber-500/10 text-amber-600 dark:text-amber-400" : "bg-primary/10 text-primary"
      )}>
        <Icon className="h-5 w-5" />
      </div>
    </div>
  );
}

/* ---------- Tab button ---------- */
function TabBtn({ active, onClick, icon: Icon, children }: { active: boolean; onClick: () => void; icon: any; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors",
        active ? "bg-background text-foreground shadow-card" : "text-muted-foreground hover:text-foreground"
      )}
    >
      <Icon className="h-4 w-4" />
      {children}
    </button>
  );
}

/* ---------- Status badge ---------- */
function DocStatusBadge({ s, t }: { s: DocStatus; t: (k: string) => string }) {
  const map: Record<DocStatus, { label: string; cls: string }> = {
    pending: { label: t("adminStatusPending"), cls: "bg-amber-500/10 text-amber-700 dark:text-amber-300 ring-amber-500/20" },
    approved: { label: t("adminStatusApproved"), cls: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 ring-emerald-500/20" },
    suspended: { label: t("adminStatusSuspended"), cls: "bg-rose-500/10 text-rose-700 dark:text-rose-300 ring-rose-500/20" },
  };
  const v = map[s];
  return <span className={cn("inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ring-1 ring-inset", v.cls)}>{v.label}</span>;
}
function ApptStatusBadge({ s, t }: { s: ApptStatus; t: (k: string) => string }) {
  const map: Record<ApptStatus, { label: string; cls: string }> = {
    confirmed: { label: t("adminApptConfirmed"), cls: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 ring-emerald-500/20" },
    pending: { label: t("adminApptPending"), cls: "bg-amber-500/10 text-amber-700 dark:text-amber-300 ring-amber-500/20" },
    completed: { label: t("adminApptCompleted"), cls: "bg-sky-500/10 text-sky-700 dark:text-sky-300 ring-sky-500/20" },
    canceled: { label: t("adminApptCanceled"), cls: "bg-rose-500/10 text-rose-700 dark:text-rose-300 ring-rose-500/20" },
  };
  const v = map[s];
  return <span className={cn("inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ring-1 ring-inset", v.cls)}>{v.label}</span>;
}

/* ---------- Clinics & Doctors table ---------- */
function ClinicsTable({ docs }: { docs: Doctor[] }) {
  const { t } = useApp();
  const updateDoctor = useUpdateDoctor();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<"all" | DocStatus>("all");

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return docs.filter((d) => {
      if (status !== "all" && (d.status ?? "pending") !== status) return false;
      if (!needle) return true;
      return [d.name, d.specialty, d.clinic, d.email].filter(Boolean).some((x) => x!.toLowerCase().includes(needle));
    });
  }, [docs, q, status]);

  const setStatusFor = async (id: string, next: DocStatus) => {
    const target = docs.find((d) => d.id === id);
    const name = target?.name ?? "Doctor";
    try {
      await updateDoctor.mutateAsync({ id: Number(id), data: { status: next } });
      if (next === "approved") {
        toast.success(t("adminApproveToast"), { description: t("adminApproveToastDesc").replace("{name}", name) });
      } else if (next === "suspended") {
        toast.success(t("adminSuspendToast"), { description: t("adminSuspendToastDesc").replace("{name}", name) });
      } else {
        toast.success(t("adminReactivateToast"));
      }
    } catch {
      toast.error("Mise à jour impossible");
    }
  };

  return (
    <div className="rounded-2xl border border-border/60 bg-card overflow-hidden">
      {/* toolbar */}
      <div className="p-4 sm:p-5 border-b border-border/60 flex flex-col md:flex-row md:items-center gap-3">
        <div className="relative flex-1">
          <Search className="h-4 w-4 absolute start-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("adminSearchClinics")} className="ps-9 h-10" />
        </div>
        <div className="flex items-center gap-1 p-1 rounded-lg bg-secondary/50">
          {(["all", "pending", "approved", "suspended"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatus(s)}
              className={cn(
                "px-3 py-1.5 rounded-md text-xs font-medium transition-colors",
                status === s ? "bg-background text-foreground shadow-card" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {s === "all" ? t("adminFilterAll") : t(`adminStatus${s.charAt(0).toUpperCase() + s.slice(1)}`)}
            </button>
          ))}
        </div>
      </div>

      {/* table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/40 text-muted-foreground">
            <tr className="text-start">
              <Th>{t("adminColName")}</Th>
              <Th>{t("adminColSpecialty")}</Th>
              <Th>{t("adminColClinic")}</Th>
              <Th className="hidden md:table-cell">{t("adminColEmail")}</Th>
              <Th className="hidden lg:table-cell">{t("adminColRegistered")}</Th>
              <Th>{t("adminColStatus")}</Th>
              <Th className="text-end">{t("adminColActions")}</Th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {filtered.length === 0 && (
              <tr><td colSpan={7} className="px-5 py-10 text-center text-muted-foreground">{t("adminNoClinics")}</td></tr>
            )}
            {filtered.map((d) => {
              const s = (d.status ?? "pending") as DocStatus;
              return (
                <tr key={d.id} className="hover:bg-muted/30 transition-colors">
                  <Td>
                    <div className="flex items-center gap-3">
                      <span className="h-8 w-8 rounded-full text-xs font-semibold text-white flex items-center justify-center" style={{ background: d.avatarColor }}>
                        {d.name.replace("Dr. ", "").split(" ").map((n) => n[0]).slice(0, 2).join("")}
                      </span>
                      <span className="font-medium text-foreground">{d.name}</span>
                    </div>
                  </Td>
                  <Td className="text-muted-foreground">{d.specialty}</Td>
                  <Td className="text-muted-foreground">{d.clinic ?? "—"}</Td>
                  <Td className="hidden md:table-cell text-muted-foreground">{d.email ?? "—"}</Td>
                  <Td className="hidden lg:table-cell text-muted-foreground">{d.registeredAt ?? "—"}</Td>
                  <Td><DocStatusBadge s={s} t={t} /></Td>
                  <Td className="text-end">
                    <div className="inline-flex items-center gap-1.5">
                      {s !== "approved" && (
                        <Button size="sm" variant="outline" className="h-8 border-emerald-500/30 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/10" onClick={() => setStatusFor(d.id, "approved")}>
                          <CheckCircle2 className="h-3.5 w-3.5 me-1" /> {t("adminApprove")}
                        </Button>
                      )}
                      {s !== "suspended" ? (
                        <Button size="sm" variant="outline" className="h-8 border-rose-500/30 text-rose-700 dark:text-rose-400 hover:bg-rose-500/10" onClick={() => setStatusFor(d.id, "suspended")}>
                          <Ban className="h-3.5 w-3.5 me-1" /> {t("adminSuspend")}
                        </Button>
                      ) : (
                        <Button size="sm" variant="outline" className="h-8" onClick={() => setStatusFor(d.id, "approved")}>
                          <RotateCcw className="h-3.5 w-3.5 me-1" /> {t("adminReactivate")}
                        </Button>
                      )}
                    </div>
                  </Td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---------- Appointments table ---------- */
function AppointmentsTable({ appts }: { appts: Appointment[] }) {
  const { t } = useApp();
  const updateAppointment = useUpdateAppointment();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<"all" | ApptStatus>("all");
  const [toCancel, setToCancel] = useState<Appointment | null>(null);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return appts.filter((a) => {
      if (status !== "all" && a.status !== status) return false;
      if (!needle) return true;
      return [a.patientName, a.doctorName, a.clinic, a.reason].filter(Boolean).some((x) => x!.toLowerCase().includes(needle));
    });
  }, [appts, q, status]);

  const cancelAppt = async (id: string) => {
    try {
      await updateAppointment.mutateAsync({ id: Number(id), data: { status: "canceled" } });
      toast.success(t("adminCancelToast"), { description: t("adminCancelToastDesc") });
      setToCancel(null);
    } catch {
      toast.error("Annulation impossible");
    }
  };

  return (
    <div className="rounded-2xl border border-border/60 bg-card overflow-hidden">
      <div className="p-4 sm:p-5 border-b border-border/60 flex flex-col md:flex-row md:items-center gap-3">
        <div className="relative flex-1">
          <Search className="h-4 w-4 absolute start-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("adminSearchAppts")} className="ps-9 h-10" />
        </div>
        <div className="flex items-center gap-1 p-1 rounded-lg bg-secondary/50 flex-wrap">
          {(["all", "confirmed", "pending", "completed", "canceled"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatus(s)}
              className={cn(
                "px-3 py-1.5 rounded-md text-xs font-medium transition-colors",
                status === s ? "bg-background text-foreground shadow-card" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {s === "all" ? t("adminFilterAll") : t(`adminAppt${s.charAt(0).toUpperCase() + s.slice(1)}`)}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/40 text-muted-foreground">
            <tr>
              <Th>{t("adminColPatient")}</Th>
              <Th>{t("adminColDoctor")}</Th>
              <Th className="hidden md:table-cell">{t("adminColClinic")}</Th>
              <Th className="hidden lg:table-cell">{t("adminColDate")}</Th>
              <Th>{t("adminColTime")}</Th>
              <Th>{t("adminColStatus")}</Th>
              <Th className="text-end">{t("adminColActions")}</Th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {filtered.length === 0 && (
              <tr><td colSpan={7} className="px-5 py-10 text-center text-muted-foreground">{t("adminNoAppts")}</td></tr>
            )}
            {filtered.map((a) => {
              const canCancel = a.status !== "canceled" && a.status !== "completed";
              return (
                <tr key={a.id} className="hover:bg-muted/30 transition-colors">
                  <Td className="font-medium text-foreground">{a.patientName}</Td>
                  <Td className="text-muted-foreground">{a.doctorName ?? "—"}</Td>
                  <Td className="hidden md:table-cell text-muted-foreground">{a.clinic ?? "—"}</Td>
                  <Td className="hidden lg:table-cell text-muted-foreground">{a.date ?? "—"}</Td>
                  <Td className="text-muted-foreground">{a.time}</Td>
                  <Td><ApptStatusBadge s={a.status} t={t} /></Td>
                  <Td className="text-end">
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={!canCancel}
                      className={cn("h-8", canCancel && "border-rose-500/30 text-rose-700 dark:text-rose-400 hover:bg-rose-500/10")}
                      onClick={() => setToCancel(a)}
                    >
                      <XCircle className="h-3.5 w-3.5 me-1" /> {t("adminCancelAppt")}
                    </Button>
                  </Td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {toCancel && <CancelModal appt={toCancel} onClose={() => setToCancel(null)} onConfirm={() => cancelAppt(toCancel.id)} />}
    </div>
  );
}

function CancelModal({ appt, onClose, onConfirm }: { appt: Appointment; onClose: () => void; onConfirm: () => void }) {
  const { t } = useApp();
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/40 backdrop-blur-sm" onClick={onClose}>
      <div className="w-full max-w-md rounded-2xl border border-border bg-card shadow-elevated p-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start gap-4">
          <div className="h-11 w-11 rounded-xl bg-rose-500/10 text-rose-600 flex items-center justify-center shrink-0">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <h3 className="text-base font-semibold">{t("adminCancelTitle")}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{t("adminCancelDesc")}</p>
            <div className="mt-4 rounded-xl border border-border/60 bg-muted/30 p-3 text-sm">
              <p className="font-medium">{appt.patientName} <span className="text-muted-foreground font-normal">· {appt.doctorName}</span></p>
              <p className="text-xs text-muted-foreground mt-0.5">{appt.clinic} · {appt.date} · {appt.time}</p>
            </div>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-end gap-2">
          <Button variant="outline" onClick={onClose}>{t("adminCancelKeep")}</Button>
          <Button onClick={onConfirm} className="bg-rose-600 hover:bg-rose-700 text-white">
            <XCircle className="h-4 w-4 me-1.5" /> {t("adminCancelConfirm")}
          </Button>
        </div>
      </div>
    </div>
  );
}

/* ---------- table cells ---------- */
function Th({ children, className }: { children: React.ReactNode; className?: string }) {
  return <th className={cn("text-start font-medium px-5 py-3 text-xs uppercase tracking-wider", className)}>{children}</th>;
}
function Td({ children, className }: { children: React.ReactNode; className?: string }) {
  return <td className={cn("px-5 py-3 align-middle", className)}>{children}</td>;
}