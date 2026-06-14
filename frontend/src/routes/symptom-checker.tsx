import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { Sparkles, Send, Loader2, Stethoscope, AlertCircle, ShieldCheck, Activity } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { DoctorCard } from "@/components/DoctorCard";
import { Button } from "@/components/ui/button";
import { useApp } from "@/lib/app-context";
import { useDoctors } from "@/lib/hooks/use-api";

export const Route = createFileRoute("/symptom-checker")({
  head: () => ({
    meta: [
      { title: "AI Symptom Analysis — MediSmart" },
      { name: "description", content: "Chat with MediSmart's AI assistant. Describe symptoms and get matched with verified specialists." },
      { property: "og:title", content: "MediSmart AI Symptom Analysis" },
      { property: "og:description", content: "Plain-language symptom triage powered by AI." },
    ],
  }),
  component: SymptomCheckerPage,
});

type Msg = { role: "user" | "ai"; text: string };
const QUICK_KEYS = ["scQuick1", "scQuick2", "scQuick3", "scQuick4", "scQuick5"];

function SymptomCheckerPage() {
  const { t, dir } = useApp();
  const { data: doctors = [] } = useDoctors(true);
  const [messages, setMessages] = useState<Msg[]>([{ role: "ai", text: t("scGreeting") }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading]);
  useEffect(() => {
    setMessages((m) => (m.length === 1 && m[0].role === "ai" ? [{ role: "ai", text: t("scGreeting") }] : m));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t]);

  const submit = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    setMessages((m) => [...m, { role: "user", text: trimmed }]);
    setInput("");
    setLoading(true);
    setTimeout(() => {
      setMessages((m) => [...m, { role: "ai", text: t("scReply") }]);
      setShowResults(true);
      setLoading(false);
    }, 1600);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background" dir={dir}>
      <SiteHeader />

      <section className="bg-gradient-hero border-b border-border/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16">
          <span className="inline-flex items-center gap-2 bg-card border border-border px-3 py-1.5 rounded-full text-xs font-medium text-primary shadow-card">
            <Sparkles className="h-3.5 w-3.5" /> {t("scBadge")}
          </span>
          <h1 className="mt-5 text-3xl md:text-5xl font-bold tracking-tight">
            {t("scTitle1")}{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">{t("scTitle2")}</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl">{t("scSub")}</p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-accent" /> {t("scHipaa")}</span>
            <span className="inline-flex items-center gap-2"><Activity className="h-4 w-4 text-accent" /> {t("scRealtime")}</span>
            <span className="inline-flex items-center gap-2"><Stethoscope className="h-4 w-4 text-accent" /> {t("scVerified")}</span>
          </div>
        </div>
      </section>

      <section className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-10 grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 flex flex-col bg-card border border-border rounded-3xl shadow-card overflow-hidden">
          <div className="px-5 py-4 border-b bg-gradient-primary text-primary-foreground flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-white/20 flex items-center justify-center">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold">{t("scAssistant")}</p>
              <p className="text-xs text-primary-foreground/80">{t("scOnline")}</p>
            </div>
          </div>

          <div className="flex-1 min-h-[360px] max-h-[520px] overflow-y-auto px-5 py-5 space-y-4 bg-gradient-soft">
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-3 ${m.role === "user" ? "justify-end" : ""}`}>
                {m.role === "ai" && (
                  <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0">
                    <Stethoscope className="h-4 w-4" />
                  </div>
                )}
                <div className={`max-w-md p-3.5 rounded-2xl text-sm shadow-card ${
                  m.role === "ai"
                    ? "bg-card rounded-tl-sm text-foreground"
                    : "bg-primary text-primary-foreground rounded-tr-sm"
                }`}>
                  {m.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex gap-3">
                <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0">
                  <Stethoscope className="h-4 w-4" />
                </div>
                <div className="bg-card rounded-2xl rounded-tl-sm p-3.5 shadow-card flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin text-primary" />
                  <span className="text-sm text-muted-foreground">{t("scAnalyzing")}</span>
                </div>
              </div>
            )}

            {showResults && !loading && (
              <div className="flex gap-3">
                <div className="h-8 w-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center shrink-0">
                  <AlertCircle className="h-4 w-4" />
                </div>
                <div className="bg-warning/10 border border-warning/30 rounded-2xl p-3 text-xs text-foreground max-w-md">
                  {t("scDisclaimer")}
                </div>
              </div>
            )}

            {messages.length === 1 && !loading && (
              <div className="pt-2">
                <p className="text-xs font-medium text-muted-foreground mb-2">{t("scCommon")}</p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_KEYS.map((k) => (
                    <button
                      key={k}
                      onClick={() => submit(t(k))}
                      className="px-3 py-1.5 text-sm rounded-full bg-card border border-border hover:border-primary hover:text-primary transition"
                    >
                      {t(k)}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); submit(input); }}
            className="border-t bg-card p-3 flex gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t("scPlaceholder")}
              className="flex-1 px-4 py-2.5 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              disabled={loading}
            />
            <Button type="submit" size="icon" className="bg-primary hover:bg-primary-deep h-10 w-10" disabled={loading || !input.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>

        <aside className="lg:col-span-2 space-y-4">
          <div className="p-5 rounded-2xl border border-border bg-card shadow-card">
            <h3 className="font-semibold flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" /> {t("scRecommended")}
            </h3>
            <p className="text-xs text-muted-foreground mt-1">
              {showResults ? t("scTopMatches") : t("scStartChat")}
            </p>
          </div>
          {(showResults ? doctors.slice(0, 3) : []).map((d) => (
            <DoctorCard key={d.id} doctor={d} />
          ))}
        </aside>
      </section>

      <SiteFooter />
    </div>
  );
}
