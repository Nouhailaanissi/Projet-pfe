import { useState } from "react";
import { Moon, Sunrise, Save, Sparkles, BedDouble } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useApp } from "@/lib/app-context";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type Lang = "en" | "fr" | "ar";

const L: Record<string, Record<Lang, string>> = {
  title: { en: "Sleep Tracker", fr: "Suivi du sommeil", ar: "تتبع النوم" },
  subtitle: {
    en: "Log your nightly rest and get gentle, AI-powered guidance.",
    fr: "Enregistrez votre repos nocturne et recevez des conseils IA.",
    ar: "سجّل نومك واحصل على نصائح ذكية لتحسين راحتك.",
  },
  bedtime: { en: "Bedtime", fr: "Heure du coucher", ar: "وقت النوم" },
  wake: { en: "Wake-up time", fr: "Heure du réveil", ar: "وقت الاستيقاظ" },
  save: { en: "Save sleep", fr: "Enregistrer", ar: "حفظ" },
  slept: { en: "You slept for", fr: "Vous avez dormi", ar: "لقد نمت" },
  hours: { en: "hours", fr: "heures", ar: "ساعة" },
  minutes: { en: "minutes", fr: "minutes", ar: "دقيقة" },
  and: { en: "and", fr: "et", ar: "و" },
  insufficient: { en: "Insufficient sleep", fr: "Sommeil insuffisant", ar: "نوم غير كافٍ" },
  ideal: { en: "Ideal sleep", fr: "Sommeil idéal", ar: "نوم مثالي" },
  over: { en: "Over-sleeping", fr: "Sommeil excessif", ar: "نوم مفرط" },
  tipLow: {
    en: "Try to avoid caffeine 6 hours before bed and dim the lights an hour before sleep to improve quality.",
    fr: "Évitez la caféine 6 heures avant le coucher et tamisez les lumières une heure avant de dormir.",
    ar: "حاول تجنّب الكافيين قبل النوم بـ 6 ساعات وخفّف الإضاءة قبل النوم بساعة لتحسين جودته.",
  },
  tipIdeal: {
    en: "Great job! Maintaining this rhythm strengthens your immune system and focus.",
    fr: "Excellent ! Ce rythme renforce votre système immunitaire et votre concentration.",
    ar: "عمل رائع! الحفاظ على هذا الإيقاع يعزز مناعتك وتركيزك.",
  },
  tipOver: {
    en: "Long sleep can leave you groggy. Try a consistent wake-up time and 15 min of morning light.",
    fr: "Trop dormir peut fatiguer. Gardez une heure de réveil régulière et 15 min de lumière matinale.",
    ar: "النوم الطويل قد يسبّب الخمول. حافظ على وقت استيقاظ ثابت وتعرّض لضوء الصباح 15 دقيقة.",
  },
  aiTip: { en: "AI Tip", fr: "Conseil IA", ar: "نصيحة الذكاء" },
  history: { en: "Last 7 days", fr: "7 derniers jours", ar: "آخر 7 أيام" },
  hShort: { en: "h", fr: "h", ar: "س" },
};

const DAYS: Record<Lang, string[]> = {
  en: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  fr: ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"],
  ar: ["إث", "ثل", "أر", "خم", "جم", "سب", "أح"],
};

type Status = "low" | "ideal" | "over";

function statusFor(hours: number): Status {
  if (hours < 6) return "low";
  if (hours <= 9) return "ideal";
  return "over";
}

function diffMinutes(bed: string, wake: string): number {
  const [bh, bm] = bed.split(":").map(Number);
  const [wh, wm] = wake.split(":").map(Number);
  let mins = wh * 60 + wm - (bh * 60 + bm);
  if (mins <= 0) mins += 24 * 60;
  return mins;
}

export function SleepTracker() {
  const { lang } = useApp();
  const tr = (k: string) => L[k]?.[lang as Lang] ?? L[k]?.en ?? k;

  const [bed, setBed] = useState("23:00");
  const [wake, setWake] = useState("07:00");
  const [savedMinutes, setSavedMinutes] = useState<number | null>(null);
  const [history, setHistory] = useState<number[]>([7, 6.5, 8, 5.5, 7.5, 9, 8]);

  // Mon=0 .. Sun=6 (matches DAYS arrays which start on Monday)
  const todayIdx = (new Date().getDay() + 6) % 7;

  const handleSave = () => {
    const mins = diffMinutes(bed, wake);
    const h = +(mins / 60).toFixed(1);
    setSavedMinutes(mins);
    setHistory((prev) => prev.map((v, i) => (i === todayIdx ? h : v)));
  };

  const hrs = savedMinutes != null ? Math.floor(savedMinutes / 60) : 0;
  const mns = savedMinutes != null ? savedMinutes % 60 : 0;
  const totalHours = savedMinutes != null ? savedMinutes / 60 : 0;
  const st: Status | null = savedMinutes != null ? statusFor(totalHours) : null;

  const statusStyles: Record<Status, { label: string; pill: string; tip: string }> = {
    low: {
      label: tr("insufficient"),
      pill: "bg-orange-500/20 text-orange-200 ring-1 ring-orange-400/40",
      tip: tr("tipLow"),
    },
    ideal: {
      label: tr("ideal"),
      pill: "bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/40",
      tip: tr("tipIdeal"),
    },
    over: {
      label: tr("over"),
      pill: "bg-sky-500/20 text-sky-200 ring-1 ring-sky-400/40",
      tip: tr("tipOver"),
    },
  };

  

  return (
    <section className="relative overflow-hidden rounded-2xl shadow-elevated text-slate-100 ring-1 ring-indigo-400/20">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0b1437] via-[#142055] to-[#3b2a7a]" />
      <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-indigo-400/20 blur-3xl" />
      <div className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-purple-500/20 blur-3xl" />
      {/* stars */}
      <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:22px_22px]" />

      <div className="relative p-6 md:p-8">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20 backdrop-blur">
            <Moon className="h-5 w-5" />
          </span>
          <div>
            <p className="text-[11px] uppercase tracking-widest font-semibold text-indigo-200/90">
              MediSmart · Night Mode
            </p>
            <h2 className="text-xl md:text-2xl font-bold">{tr("title")}</h2>
          </div>
        </div>
        <p className="mt-2 text-sm text-indigo-100/80 max-w-xl">{tr("subtitle")}</p>

        {/* Input form */}
        <div className="mt-6 grid sm:grid-cols-[1fr_1fr_auto] gap-3">
          <label className="flex items-center gap-3 rounded-xl bg-white/5 ring-1 ring-white/10 px-4 h-14 backdrop-blur focus-within:ring-indigo-300/60">
            <Moon className="h-4 w-4 text-indigo-300 shrink-0" />
            <div className="flex-1 min-w-0">
              <span className="block text-[10px] uppercase tracking-wider text-indigo-200/80">
                {tr("bedtime")}
              </span>
              <input
                type="time"
                value={bed}
                onChange={(e) => setBed(e.target.value)}
                className="w-full bg-transparent outline-none text-base font-semibold text-white [color-scheme:dark]"
              />
            </div>
          </label>

          <label className="flex items-center gap-3 rounded-xl bg-white/5 ring-1 ring-white/10 px-4 h-14 backdrop-blur focus-within:ring-indigo-300/60">
            <Sunrise className="h-4 w-4 text-amber-300 shrink-0" />
            <div className="flex-1 min-w-0">
              <span className="block text-[10px] uppercase tracking-wider text-indigo-200/80">
                {tr("wake")}
              </span>
              <input
                type="time"
                value={wake}
                onChange={(e) => setWake(e.target.value)}
                className="w-full bg-transparent outline-none text-base font-semibold text-white [color-scheme:dark]"
              />
            </div>
          </label>

          <Button
            onClick={handleSave}
            className="h-14 px-6 rounded-xl bg-white text-indigo-700 hover:bg-indigo-50 font-semibold shadow-card"
          >
            <Save className="h-4 w-4 me-2" /> {tr("save")}
          </Button>
        </div>

        {/* Result */}
        {st && (
          <div className="mt-6 grid md:grid-cols-2 gap-4">
            <div className="rounded-xl bg-white/5 ring-1 ring-white/10 backdrop-blur p-5">
              <div className="flex items-center gap-2 text-indigo-100/80 text-xs uppercase tracking-wider font-semibold">
                <BedDouble className="h-4 w-4" /> {tr("title")}
              </div>
              <p className="mt-2 text-lg">
                {tr("slept")}{" "}
                <span className="font-bold text-white">{hrs} {tr("hours")}</span>
                {mns > 0 && <> {tr("and")} <span className="font-bold text-white">{mns} {tr("minutes")}</span></>}
              </p>
              <span className={`mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium ${statusStyles[st].pill}`}>
                ● {statusStyles[st].label}
              </span>
            </div>

            <div className="rounded-xl bg-gradient-to-br from-indigo-400/15 to-purple-400/10 ring-1 ring-indigo-300/30 p-5">
              <div className="flex items-center gap-2 text-indigo-100 text-xs uppercase tracking-wider font-semibold">
                <Sparkles className="h-4 w-4" /> {tr("aiTip")}
              </div>
              <p className="mt-2 text-sm text-indigo-50/95 leading-relaxed">{statusStyles[st].tip}</p>
            </div>
          </div>
        )}

        {/* History chart */}
        <div className="mt-6 rounded-xl bg-white/5 ring-1 ring-white/10 backdrop-blur p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-indigo-100">{tr("history")}</h3>
            <span className="text-xs text-indigo-200/70">7d</span>
          </div>
          <div className="mt-4 h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={history.map((h, i) => ({
                  day: DAYS[lang as Lang][i],
                  hours: h,
                  status: statusFor(h),
                  isToday: i === todayIdx,
                }))}
                margin={{ top: 16, right: 8, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="sleepLow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#fb923c" />
                    <stop offset="100%" stopColor="#ef4444" />
                  </linearGradient>
                  <linearGradient id="sleepIdeal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4ade80" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                  <linearGradient id="sleepOver" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7dd3fc" />
                    <stop offset="100%" stopColor="#0ea5e9" />
                  </linearGradient>
                  <filter id="sleepGlow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
                <XAxis
                  dataKey="day"
                  stroke="rgba(199,210,254,0.7)"
                  tick={{ fill: "rgba(199,210,254,0.8)", fontSize: 11 }}
                  tickLine={false}
                  axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
                />
                <YAxis
                  domain={[0, 12]}
                  ticks={[0, 3, 6, 9, 12]}
                  stroke="rgba(199,210,254,0.7)"
                  tick={{ fill: "rgba(199,210,254,0.8)", fontSize: 11 }}
                  tickFormatter={(v) => `${v}${tr("hShort")}`}
                  tickLine={false}
                  axisLine={false}
                  width={40}
                />
                <Tooltip
                  cursor={{ fill: "rgba(255,255,255,0.05)" }}
                  contentStyle={{
                    background: "rgba(20,32,85,0.95)",
                    border: "1px solid rgba(165,180,252,0.3)",
                    borderRadius: 12,
                    color: "#e0e7ff",
                    fontSize: 12,
                  }}
                  formatter={(value: number) => [`${value}${tr("hShort")}`, tr("title")]}
                />
                <Bar
                  dataKey="hours"
                  radius={[8, 8, 2, 2]}
                  maxBarSize={36}
                  style={{ filter: "url(#sleepGlow)" }}
                  isAnimationActive
                >
                  {history.map((h, i) => {
                    const s = statusFor(h);
                    const fill =
                      s === "low" ? "url(#sleepLow)"
                      : s === "ideal" ? "url(#sleepIdeal)"
                      : "url(#sleepOver)";
                    return (
                      <Cell
                        key={i}
                        fill={fill}
                        stroke={i === todayIdx ? "rgba(255,255,255,0.85)" : "none"}
                        strokeWidth={i === todayIdx ? 1.5 : 0}
                      />
                    );
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-[11px] text-indigo-100/80">
            <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-gradient-to-b from-emerald-400 to-emerald-600" /> 7–9h</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-gradient-to-b from-orange-400 to-red-500" /> &lt;6h</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-gradient-to-b from-sky-300 to-sky-500" /> &gt;9h</span>
          </div>
        </div>
      </div>
    </section>
  );
}
