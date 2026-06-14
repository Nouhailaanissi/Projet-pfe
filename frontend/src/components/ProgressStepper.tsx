import { useMemo } from "react";
import { UserPlus, Sparkles, CalendarCheck, MailCheck, Check, Mail } from "lucide-react";
import { useApp } from "@/lib/app-context";

const ICONS = [UserPlus, Sparkles, CalendarCheck, MailCheck];

export function ProgressStepper({
  hasAccount = true,
  hasAppointment = false,
  emailSent = false,
}: {
  hasAccount?: boolean;
  hasAppointment?: boolean;
  emailSent?: boolean;
}) {
  const { t, user } = useApp();

  const current = useMemo(() => {
    if (!hasAccount) return 0;
    if (!hasAppointment) return 1;
    if (!emailSent) return 2;
    return 4;
  }, [hasAccount, hasAppointment, emailSent]);

  const steps = [
    { key: "pdStep1", icon: ICONS[0] },
    { key: "pdStep2", icon: ICONS[1] },
    { key: "pdStep3", icon: ICONS[2] },
    { key: "pdStep4", icon: ICONS[3] },
  ];

  const allDone = current >= steps.length;

  return (
    <section className="rounded-2xl border border-border bg-card p-5 md:p-6 shadow-card">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
        <div>
          <h2 className="text-lg md:text-xl font-bold tracking-tight">{t("pdJourney")}</h2>
          <p className="text-xs text-muted-foreground mt-0.5">{t("pdJourneySub")}</p>
        </div>
      </div>

      <ol className="relative flex flex-col md:flex-row md:items-start gap-4 md:gap-0">
        {steps.map((s, i) => {
          const Icon = s.icon;
          const isDone = i < current;
          const isCurrent = i === current;
          const status = isDone ? "done" : isCurrent ? "current" : "pending";

          const circle =
            status === "done"
              ? "bg-emerald-500 text-white ring-emerald-500/30 shadow-[0_0_0_4px_rgba(16,185,129,0.15)]"
              : status === "current"
              ? "bg-blue-500 text-white ring-blue-500/30 shadow-[0_0_0_4px_rgba(59,130,246,0.2)] animate-pulse"
              : "bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400 ring-transparent";

          const label =
            status === "done"
              ? "text-emerald-600 dark:text-emerald-400"
              : status === "current"
              ? "text-blue-600 dark:text-blue-400"
              : "text-muted-foreground";

          const connector =
            i < current
              ? "bg-emerald-500"
              : "bg-slate-200 dark:bg-slate-700";

          return (
            <li key={s.key} className="flex md:flex-1 md:flex-col items-center gap-3 md:gap-2 relative">
              <div className="flex md:flex-col items-center md:w-full">
                <div className={`relative h-11 w-11 rounded-full flex items-center justify-center ring-4 transition-all ${circle}`}>
                  {isDone ? <Check className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                </div>
                {i < steps.length - 1 && (
                  <div className={`hidden md:block absolute top-[22px] start-[calc(50%+22px)] end-0 h-0.5 ${connector} transition-colors`} />
                )}
              </div>
              <div className="flex-1 md:text-center min-w-0">
                <p className={`text-sm font-semibold truncate ${label}`}>{t(s.key)}</p>
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground mt-0.5">
                  {status === "done" ? t("pdStepDone") : status === "current" ? t("pdStepCurrent") : t("pdStepPending")}
                </p>
              </div>
            </li>
          );
        })}
      </ol>

      {allDone && (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4"
        >
          <span className="h-9 w-9 rounded-lg flex items-center justify-center bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 shrink-0">
            <Mail className="h-5 w-5" />
          </span>
          <p className="text-sm text-emerald-700 dark:text-emerald-300 leading-relaxed">
            {t("pdEmailSent")}
            {user?.email ? ` (${user.email})` : ""}
          </p>
        </div>
      )}
    </section>
  );
}
