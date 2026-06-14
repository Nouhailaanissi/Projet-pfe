import { useState } from "react";
import { Sparkles, Send, X, Loader2, Stethoscope, AlertCircle } from "lucide-react";
import { useDoctors } from "@/lib/hooks/use-api";
import { DoctorCard } from "./DoctorCard";
import { Button } from "@/components/ui/button";

type Stage = "idle" | "processing" | "results";

const QUICK_SYMPTOMS = ["Headache", "Chest pain", "Persistent cough", "Fever", "Back pain"];

export function SymptomChecker({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { data: doctors = [] } = useDoctors(true);
  const [input, setInput] = useState("");
  const [stage, setStage] = useState<Stage>("idle");
  const [submitted, setSubmitted] = useState("");

  if (!open) return null;

  const submit = (text: string) => {
    if (!text.trim()) return;
    setSubmitted(text);
    setStage("processing");
    setTimeout(() => setStage("results"), 1800);
  };

  const reset = () => {
    setStage("idle");
    setInput("");
    setSubmitted("");
  };

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" onClick={onClose} />
      <aside className="relative ml-auto h-full w-full max-w-xl bg-background shadow-elevated flex flex-col animate-in slide-in-from-right duration-300">
        {/* Header */}
        <header className="px-6 py-5 border-b bg-gradient-primary text-primary-foreground">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-white/20 flex items-center justify-center">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-semibold text-lg">AI Symptom Checker</h2>
                <p className="text-sm text-primary-foreground/80">Describe how you feel — we'll match you with a doctor</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg transition">
              <X className="h-5 w-5" />
            </button>
          </div>
        </header>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4 bg-gradient-soft">
          {/* AI greeting */}
          <div className="flex gap-3">
            <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0">
              <Stethoscope className="h-4 w-4" />
            </div>
            <div className="bg-card rounded-2xl rounded-tl-sm p-4 shadow-card max-w-md">
              <p className="text-sm text-foreground">
                Hi! I'm your AI health assistant. Tell me what symptoms you're experiencing and I'll recommend the right specialist nearby.
              </p>
            </div>
          </div>

          {submitted && (
            <div className="flex gap-3 justify-end">
              <div className="bg-primary text-primary-foreground rounded-2xl rounded-tr-sm p-4 shadow-card max-w-md">
                <p className="text-sm">{submitted}</p>
              </div>
            </div>
          )}

          {stage === "processing" && (
            <div className="flex gap-3">
              <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0">
                <Stethoscope className="h-4 w-4" />
              </div>
              <div className="bg-card rounded-2xl rounded-tl-sm p-4 shadow-card flex items-center gap-3">
                <Loader2 className="h-4 w-4 animate-spin text-primary" />
                <span className="text-sm text-muted-foreground">Analyzing symptoms…</span>
              </div>
            </div>
          )}

          {stage === "results" && (
            <>
              <div className="flex gap-3">
                <div className="h-8 w-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center shrink-0">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div className="bg-card rounded-2xl rounded-tl-sm p-4 shadow-card max-w-md">
                  <p className="text-sm text-foreground">
                    Based on your symptoms, I recommend consulting one of these specialists:
                  </p>
                  <div className="mt-2 flex items-start gap-2 p-2 rounded-lg bg-warning/10 text-xs text-foreground">
                    <AlertCircle className="h-3.5 w-3.5 text-warning shrink-0 mt-0.5" />
                    <span>This is informational guidance, not a diagnosis.</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground px-1">
                  Recommended Doctors
                </p>
                {doctors.slice(0, 3).map((d) => (
                  <DoctorCard key={d.id} doctor={d} />
                ))}
              </div>

              <button
                onClick={reset}
                className="text-sm text-primary hover:underline mx-auto block"
              >
                ← Start a new search
              </button>
            </>
          )}

          {stage === "idle" && (
            <div className="pt-2">
              <p className="text-xs font-medium text-muted-foreground mb-2 px-1">Common symptoms:</p>
              <div className="flex flex-wrap gap-2">
                {QUICK_SYMPTOMS.map((s) => (
                  <button
                    key={s}
                    onClick={() => submit(s)}
                    className="px-3 py-1.5 text-sm rounded-full bg-card border border-border hover:border-primary hover:text-primary transition"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <footer className="border-t bg-card p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit(input);
              setInput("");
            }}
            className="flex gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe your symptoms…"
              className="flex-1 px-4 py-2.5 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              disabled={stage === "processing"}
            />
            <Button type="submit" size="icon" className="bg-primary hover:bg-primary/90 h-10 w-10" disabled={stage === "processing"}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </footer>
      </aside>
    </div>
  );
}
