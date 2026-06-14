import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import {
  Sparkles, ArrowRight, Calendar, ShieldCheck, Clock, Heart, Brain, Activity, Stethoscope, CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SymptomChecker } from "@/components/SymptomChecker";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { DoctorCard } from "@/components/DoctorCard";
import { useApp } from "@/lib/app-context";
import { useDoctors } from "@/lib/hooks/use-api";
import heroImg from "@/assets/hero-doctor-ai.jpg";
import clinicImg from "@/assets/clinic-interior.jpg";
import doctorsTeamImg from "@/assets/doctors-team.jpg";

export function PatientPortal() {
  const { t } = useApp();
  const { data: doctors = [] } = useDoctors(true);
  const [open, setOpen] = useState(false);

  const handleBook = () => {
    toast.success(t("ppOpeningBook"), { description: t("ppOpeningBookD") });
    setTimeout(() => setOpen(true), 600);
  };

  const handleAI = () => {
    toast(t("ppConnectingAi"), { icon: <Sparkles className="h-4 w-4 text-accent" /> });
    setTimeout(() => setOpen(true), 400);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SiteHeader />

      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-accent/15 blur-3xl" aria-hidden />
        <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-primary/15 blur-3xl" aria-hidden />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 bg-card border border-border px-3 py-1.5 rounded-full text-xs font-medium text-primary shadow-card">
              <Sparkles className="h-3.5 w-3.5" />
              {t("ppHeroBadge")}
            </span>
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.05]">
              {t("ppHeroTitle1")}{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">{t("ppHeroTitle2")}</span>
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-xl">{t("ppHeroDesc")}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" onClick={handleAI} className="bg-primary hover:bg-primary-deep text-primary-foreground shadow-card transition-all hover:shadow-elevated">
                <Sparkles className="h-4 w-4 me-2" />
                {t("ppTalkAi")}
                <ArrowRight className="h-4 w-4 ms-2 rtl:rotate-180" />
              </Button>
              <Button size="lg" variant="outline" onClick={handleBook} className="border-accent/40 text-accent-foreground bg-accent/10 hover:bg-accent hover:text-accent-foreground hover:shadow-glow transition-all">
                <Calendar className="h-4 w-4 me-2" />
                {t("ppBookAppointment")}
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
              {[
                { icon: ShieldCheck, label: t("ppHipaa") },
                { icon: Clock, label: t("pp24") },
                { icon: CheckCircle2, label: t("ppVerified") },
              ].map((b) => (
                <div key={b.label} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <b.icon className="h-4 w-4 text-accent" />
                  {b.label}
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-accent opacity-20 blur-2xl rounded-[2rem]" aria-hidden />
            <div className="relative rounded-3xl overflow-hidden border border-border bg-card shadow-elevated">
              <img src={heroImg} alt="Doctor interacting with an AI medical assistant" width={1024} height={1024} className="w-full h-auto" />
            </div>

            <div className="absolute -left-3 sm:-left-6 top-8 bg-card border border-border rounded-2xl p-3 shadow-card hidden sm:flex items-center gap-3 animate-in fade-in slide-in-from-left-4 duration-700">
              <div className="h-10 w-10 rounded-xl bg-accent/15 text-accent-foreground flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{t("ppAiMatch")}</p>
                <p className="text-sm font-semibold text-foreground">Cardiology · 98%</p>
              </div>
            </div>
            <div className="absolute -right-3 sm:-right-6 bottom-8 bg-card border border-border rounded-2xl p-3 shadow-card hidden sm:flex items-center gap-3 animate-in fade-in slide-in-from-right-4 duration-700">
              <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <Calendar className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{t("ppNextSlot")}</p>
                <p className="text-sm font-semibold text-foreground">{t("today")} · 3:30 PM</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-20 w-full">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">{t("ppWhat")}</p>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">{t("ppCareTitle")}</h2>
        </div>
        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {[
            { icon: Heart, title: t("ppCardiac"), desc: t("ppCardiacD") },
            { icon: Brain, title: t("ppNeuro"), desc: t("ppNeuroD") },
            { icon: Activity, title: t("ppGeneral"), desc: t("ppGeneralD") },
          ].map((f) => (
            <div key={f.title} className="group p-6 rounded-2xl border border-border bg-card shadow-card hover:shadow-elevated hover:border-primary/30 transition-all">
              <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-lg">{f.title}</h3>
              <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 md:pb-20 w-full">
        <div className="relative rounded-3xl overflow-hidden border border-border shadow-elevated">
          <img src={clinicImg} alt="Modern clinic interior" loading="lazy" width={1280} height={800} className="w-full h-[280px] md:h-[420px] object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-deep/80 via-primary/40 to-transparent" />
          <div className="absolute inset-0 flex items-center">
            <div className="px-6 sm:px-12 max-w-xl text-primary-foreground">
              <h3 className="text-2xl md:text-4xl font-bold tracking-tight">{t("ppModern")}</h3>
              <p className="mt-3 text-primary-foreground/85">{t("ppModernD")}</p>
              <Button onClick={handleBook} className="mt-5 bg-accent hover:bg-accent-bright text-accent-foreground transition-all hover:shadow-glow">
                {t("ppBookVisit")} <ArrowRight className="h-4 w-4 ms-1.5 rtl:rotate-180" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 w-full">
        <div className="flex items-end justify-between mb-8 flex-wrap gap-3">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{t("ppTopRated")}</h2>
            <p className="text-muted-foreground mt-2">{t("ppTopRatedD")}</p>
          </div>
          <Button variant="ghost" onClick={() => toast(t("ppShowingAll"))} className="text-primary hover:bg-primary/10">
            {t("viewAll")} <ArrowRight className="h-4 w-4 ms-1 rtl:rotate-180" />
          </Button>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {doctors.map((d) => (
            <DoctorCard key={d.id} doctor={d} />
          ))}
        </div>
      </section>

      <section className="bg-gradient-soft border-t border-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid lg:grid-cols-2 gap-10 items-center">
          <div className="rounded-3xl overflow-hidden border border-border shadow-card order-2 lg:order-1">
            <img src={doctorsTeamImg} alt="Team of doctors" loading="lazy" width={1024} height={1024} className="w-full h-auto" />
          </div>
          <div className="order-1 lg:order-2">
            <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">{t("ppOurNetwork")}</p>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">{t("ppNetworkTitle")}</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">{t("ppNetworkD")}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button onClick={handleAI} className="bg-primary hover:bg-primary-deep text-primary-foreground">
                <Stethoscope className="h-4 w-4 me-2" /> {t("ppStartCheck")}
              </Button>
              <Link to="/about">
                <Button variant="ghost" className="text-primary hover:bg-primary/10">{t("learnMore")}</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
      <SymptomChecker open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
