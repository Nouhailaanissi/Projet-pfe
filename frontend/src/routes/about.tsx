import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { Heart, Globe2, Shield, Users, Sparkles, Target, Stethoscope, Linkedin, Twitter, ArrowRight, Quote } from "lucide-react";
import { useApp } from "@/lib/app-context";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — MediSmart" },
      { name: "description", content: "MediSmart's mission: accessible, AI-powered healthcare for everyone." },
      { property: "og:title", content: "About MediSmart" },
      { property: "og:description", content: "Our mission to make quality healthcare accessible." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { t } = useApp();
  const VALUES = [
    { icon: Heart, title: t("abV1"), desc: t("abV1D") },
    { icon: Shield, title: t("abV2"), desc: t("abV2D") },
    { icon: Globe2, title: t("abV3"), desc: t("abV3D") },
    { icon: Users, title: t("abV4"), desc: t("abV4D") },
  ];

  const TEAM = [
    { name: "Dr. Amelia Hart", role: "Co-Founder & Chief Medical Officer", bio: "Board-certified cardiologist with 15+ years bridging clinical care and digital health.", color: "#0d7a7a", initials: "AH" },
    { name: "Jonas Lindqvist", role: "Co-Founder & CEO", bio: "Former health-tech operator. Obsessed with removing friction from patient journeys.", color: "#10b981", initials: "JL" },
    { name: "Priya Raman", role: "Co-Founder & CTO", bio: "Builds the privacy-first AI infrastructure that powers MediSmart's triage.", color: "#0ea5e9", initials: "PR" },
    { name: "Marco Bellini", role: "Head of Design", bio: "Designs calm, trustworthy interfaces for people on the worst day of their week.", color: "#8b5cf6", initials: "MB" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader />

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-hero border-b border-border/60">
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-accent/15 blur-3xl" aria-hidden />
        <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-primary/15 blur-3xl" aria-hidden />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-20 md:py-28 text-center">
          <span className="inline-flex items-center gap-2 bg-card border border-border px-3 py-1.5 rounded-full text-xs font-medium text-primary shadow-card">
            <Sparkles className="h-3.5 w-3.5" /> {t("abKicker")}
          </span>
          <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.05]">
            Healthcare without{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">the friction.</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            {t("abDesc")}
          </p>
          <div className="mt-10 flex flex-wrap gap-3 justify-center">
            <Link to="/symptom-checker">
              <Button size="lg" className="bg-primary hover:bg-primary-deep text-primary-foreground shadow-card">
                <Sparkles className="h-4 w-4 me-2" /> Try MediSmart AI
              </Button>
            </Link>
            <Link to="/services">
              <Button size="lg" variant="outline" className="border-primary/30 text-primary hover:bg-primary/10">
                Explore services <ArrowRight className="h-4 w-4 ms-1.5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 w-full grid lg:grid-cols-5 gap-10 items-start">
        <div className="lg:col-span-2">
          <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">Our Mission</p>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">Care that meets people where they live.</h2>
        </div>
        <div className="lg:col-span-3 space-y-5 text-muted-foreground leading-relaxed">
          <div className="p-6 rounded-2xl border border-border bg-card shadow-card">
            <div className="flex items-start gap-4">
              <div className="h-11 w-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Target className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">What we're building</h3>
                <p className="mt-1.5 text-sm">A trusted, AI-augmented layer between symptoms and specialists — so the time between "something feels off" and "I'm being cared for" collapses from weeks to minutes.</p>
              </div>
            </div>
          </div>
          <div className="p-6 rounded-2xl border border-border bg-card shadow-card">
            <div className="flex items-start gap-4">
              <div className="h-11 w-11 rounded-xl bg-accent/15 text-accent-foreground flex items-center justify-center shrink-0">
                <Stethoscope className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Why it matters</h3>
                <p className="mt-1.5 text-sm">Clinicians spend more time hunting through forms than listening. Patients give up before they're seen. MediSmart removes the noise so both sides can focus on care.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-gradient-soft border-y border-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 w-full">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">Our Values</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">{t("abStandFor")}</h2>
            <p className="mt-4 text-muted-foreground">Four principles that shape every product decision we make.</p>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map((v, i) => (
              <div key={v.title} className="group relative p-7 rounded-2xl border border-border bg-card shadow-card hover:shadow-elevated hover:-translate-y-1 transition-all">
                <span className="absolute top-4 end-5 text-5xl font-bold text-primary/10 leading-none">0{i + 1}</span>
                <div className="h-12 w-12 rounded-xl bg-gradient-primary text-primary-foreground flex items-center justify-center mb-5 shadow-card group-hover:shadow-glow transition-shadow">
                  <v.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-lg">{v.title}</h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 w-full">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">Founders & Team</p>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">The people behind MediSmart</h2>
          <p className="mt-4 text-muted-foreground">A team of clinicians, engineers, and designers united by one belief: care should be effortless to access.</p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TEAM.map((m) => (
            <div key={m.name} className="group p-6 rounded-2xl border border-border bg-card shadow-card hover:shadow-elevated transition-all text-center">
              <div className="mx-auto h-20 w-20 rounded-full flex items-center justify-center text-primary-foreground text-2xl font-semibold shadow-card group-hover:scale-105 transition-transform" style={{ backgroundColor: m.color }}>
                {m.initials}
              </div>
              <h3 className="mt-5 font-semibold text-foreground">{m.name}</h3>
              <p className="text-xs text-primary font-medium mt-0.5">{m.role}</p>
              <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{m.bio}</p>
              <div className="mt-4 flex justify-center gap-2">
                <a href="#" aria-label={`${m.name} on LinkedIn`} className="h-8 w-8 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition">
                  <Linkedin className="h-3.5 w-3.5" />
                </a>
                <a href="#" aria-label={`${m.name} on Twitter`} className="h-8 w-8 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition">
                  <Twitter className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 max-w-3xl mx-auto p-8 rounded-3xl border border-border bg-gradient-soft shadow-card relative">
          <Quote className="absolute top-5 start-5 h-8 w-8 text-primary/20" />
          <p className="text-lg md:text-xl font-medium text-foreground text-center leading-relaxed ps-6">
            "We started MediSmart because we watched too many people give up on care before they were ever seen. Technology should remove that distance — not add to it."
          </p>
          <p className="mt-4 text-center text-sm text-muted-foreground">— Dr. Amelia Hart, Co-Founder</p>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-24 w-full">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-primary p-10 md:p-14 text-primary-foreground shadow-elevated">
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/30 blur-3xl" aria-hidden />
          <div className="relative flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-xl">
              <h3 className="text-2xl md:text-3xl font-bold">{t("abCtaQ")}</h3>
              <p className="mt-2 text-primary-foreground/85">{t("abCtaD")}</p>
            </div>
            <Link to="/symptom-checker">
              <Button size="lg" className="bg-accent hover:bg-accent-bright text-accent-foreground hover:shadow-glow transition-all">
                {t("abCtaBtn")} <ArrowRight className="h-4 w-4 ms-1.5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
