import { createFileRoute, Link } from "@tanstack/react-router";
import { Brain, MapPin, CalendarCheck, LayoutDashboard, ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { useApp } from "@/lib/app-context";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — MediSmart" },
      { name: "description", content: "AI symptom analysis, local doctor finder, secure booking, and a doctor dashboard." },
      { property: "og:title", content: "MediSmart Services" },
      { property: "og:description", content: "Everything you need for modern, AI-augmented care." },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const { t } = useApp();
  const SERVICES = [
    { icon: Brain, title: t("sv1Title"), desc: t("sv1Desc"), cta: t("sv1Cta"), to: "/symptom-checker", tone: "primary" as const },
    { icon: MapPin, title: t("sv2Title"), desc: t("sv2Desc"), cta: t("sv2Cta"), to: "/doctors", tone: "accent" as const },
    { icon: CalendarCheck, title: t("sv3Title"), desc: t("sv3Desc"), cta: t("sv3Cta"), to: "/book", tone: "primary" as const },
    { icon: LayoutDashboard, title: t("sv4Title"), desc: t("sv4Desc"), cta: t("sv4Cta"), to: "/dashboard", tone: "accent" as const },
  ] as const;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-12 w-full">
        <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">{t("svKicker")}</p>
        <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight max-w-3xl">{t("svTitle")}</h1>
        <p className="mt-5 text-lg text-muted-foreground max-w-2xl">{t("svSub")}</p>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 w-full grid sm:grid-cols-2 gap-5">
        {SERVICES.map((s) => {
          const tone = s.tone === "primary"
            ? "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground"
            : "bg-accent/15 text-accent-foreground group-hover:bg-accent group-hover:text-accent-foreground";
          return (
            <Link
              key={s.title}
              to={s.to}
              className="group relative p-7 rounded-2xl border border-border bg-card shadow-card hover:shadow-elevated hover:-translate-y-0.5 hover:border-primary/30 transition-all overflow-hidden block"
            >
              <div className={`h-12 w-12 rounded-xl flex items-center justify-center mb-5 transition-colors ${tone}`}>
                <s.icon className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-2 text-muted-foreground leading-relaxed">{s.desc}</p>
              <span className="mt-5 inline-flex items-center text-sm font-semibold text-primary group-hover:text-primary-deep transition-colors">
                {s.cta} <ArrowRight className="h-4 w-4 ms-1 rtl:rotate-180 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          );
        })}
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 w-full">
        <div className="rounded-3xl bg-gradient-primary p-8 md:p-12 text-primary-foreground flex flex-wrap items-center justify-between gap-6 shadow-elevated">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold">{t("svClinicianQ")}</h3>
            <p className="mt-2 text-primary-foreground/85">{t("svClinicianD")}</p>
          </div>
          <Link to="/dashboard">
            <Button size="lg" className="bg-accent hover:bg-accent-bright text-accent-foreground hover:shadow-glow transition-all">
              {t("svOpenDash")}
            </Button>
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
