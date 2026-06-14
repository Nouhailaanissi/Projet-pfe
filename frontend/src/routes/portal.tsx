import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { Mail, Lock, ArrowRight, ShieldCheck, Sparkles, Stethoscope, HeartPulse, UserPlus } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useApp, type Role } from "@/lib/app-context";
import { loginWithApi } from "@/lib/auth";
import { ApiError } from "@/lib/api";
import patientImg from "@/assets/patient-tablet.jpg";
import doctorsTeamImg from "@/assets/doctors-team.jpg";

export const Route = createFileRoute("/portal")({
  validateSearch: (s: Record<string, unknown>): { role: Role } => ({
    role: s.role === "doctor" ? "doctor" : "patient",
  }),
  head: () => ({
    meta: [
      { title: "Sign in — MediSmart" },
      { name: "description", content: "Sign in to MediSmart." },
    ],
  }),
  component: PortalPage,
});

function PortalPage() {
  const { role } = Route.useSearch();
  const { login, t, dir } = useApp();
  const navigate = useNavigate();
  const isDoctor = role === "doctor";

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = new FormData(e.target as HTMLFormElement);
    const email = (form.get("email") as string) || "";
    const password = (form.get("password") as string) || "";

    try {
      const expectedRole = email.toLowerCase().startsWith("admin@")
        ? "admin"
        : isDoctor
          ? "doctor"
          : "patient";
      const user = await loginWithApi(email, password, expectedRole);
      toast.success(t("welcomeBackToast"), {
        description: isDoctor ? t("welcomeBackToastDr") : t("welcomeBackToastPa"),
      });
      login(user);
      navigate({
        to: user.role === "admin" ? "/admin" : user.role === "doctor" ? "/dashboard" : "/dashboard-patient",
      });
    } catch (err) {
      const message = err instanceof ApiError ? err.message : "Connexion impossible";
      toast.error(message);
    }
  };

  return (
    <div dir={dir} className="min-h-screen flex flex-col bg-background">
      <SiteHeader />

      <section className="flex-1 grid lg:grid-cols-2">
        <div className="flex items-center justify-center px-4 sm:px-8 py-16">
          <div className="w-full max-w-md">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold">
              {isDoctor ? <Stethoscope className="h-3.5 w-3.5" /> : <HeartPulse className="h-3.5 w-3.5" />}
              {isDoctor ? t("clinicianSignIn") : t("patientSignIn")}
            </span>

            <h1 className="mt-5 text-3xl md:text-4xl font-bold tracking-tight">
              {isDoctor ? t("welcomeBackDoctor") : t("welcomeBack")}
            </h1>
            <p className="mt-2 text-muted-foreground">
              {isDoctor ? t("portalDoctorSub") : t("portalPatientSub")}
            </p>

            <form onSubmit={handleAuth} className="mt-8 space-y-4">
              <Field icon={Mail} name="email" type="email" label={t("email")} placeholder={isDoctor ? "doctor@clinic.com" : "you@email.com"} required />
              <Field icon={Lock} name="password" type="password" label={t("password")} placeholder="••••••••" required />

              <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary-deep text-primary-foreground transition-colors">
                {t("signIn")}
                <ArrowRight className="h-4 w-4 ms-2 rtl:rotate-180" />
              </Button>

              <div className="text-center">
                <span className="text-sm text-muted-foreground">{t("noAccount")} </span>
                <Link
                  to="/signup"
                  search={{ role }}
                  className="text-sm font-semibold text-primary hover:underline"
                >
                  {isDoctor ? t("signUpAsDoctor") : t("signUpAsPatient")}
                </Link>
              </div>

              <div className="flex items-center gap-2 text-xs text-muted-foreground justify-center">
                <ShieldCheck className="h-3.5 w-3.5 text-accent" />
                {t("secureTagline")}
              </div>
            </form>

            {/* Register link */}
            <div className="mt-6 p-4 rounded-xl border border-dashed border-primary/30 bg-primary/5 text-center">
              <p className="text-sm text-muted-foreground">
                {isDoctor ? t("newDoctorQ") : t("newPatientQ")}
              </p>
              <Link
                to="/signup"
                search={{ role }}
                className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                <UserPlus className="h-4 w-4" />
                {isDoctor ? t("registerDoctor") : t("registerPatient")}
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>

        <div className="relative bg-gradient-hero hidden lg:flex items-center justify-center p-10 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,oklch(0.78_0.22_140_/_0.18),transparent_50%)]" />
          <div className="relative max-w-md">
            <div className="rounded-3xl overflow-hidden border border-border shadow-elevated">
              <img src={isDoctor ? doctorsTeamImg : patientImg} alt={isDoctor ? "Doctor" : "Patient"} loading="lazy" width={1024} height={1024} className="w-full h-auto" />
            </div>
            <div className="mt-6 p-5 rounded-2xl bg-card/90 backdrop-blur border border-border shadow-card">
              <div className="flex items-center gap-2 text-primary text-sm font-semibold">
                <Sparkles className="h-4 w-4" /> {t("smartSecureSimple")}
              </div>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {t("smartSecureSimpleSub")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

function Field({ icon: Icon, label, name, type = "text", placeholder, required }: { icon: any; label: string; name: string; type?: string; placeholder?: string; required?: boolean }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-foreground">{label}</span>
      <div className="mt-1.5 relative">
        <Icon className="h-4 w-4 absolute start-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <Input name={name} type={type} placeholder={placeholder} required={required} className="ps-9 h-11" />
      </div>
    </label>
  );
}
