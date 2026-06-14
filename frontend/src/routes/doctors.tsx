import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, MapPin, Stethoscope } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { DoctorCard } from "@/components/DoctorCard";
import { Button } from "@/components/ui/button";
import { useApp } from "@/lib/app-context";
import { useDoctors } from "@/lib/hooks/use-api";

export const Route = createFileRoute("/doctors")({
  head: () => ({
    meta: [
      { title: "Find a Doctor — MediSmart" },
      { name: "description", content: "Browse verified specialists near you. Filter by specialty, rating, distance and availability." },
      { property: "og:title", content: "Find a Doctor — MediSmart" },
      { property: "og:description", content: "Discover top-rated specialists in your area." },
    ],
  }),
  component: DoctorsPage,
});

const SPECIALTIES = ["All", "Cardiologist", "General Physician", "Pulmonologist", "Neurologist"] as const;
const SPEC_KEYS: Record<(typeof SPECIALTIES)[number], string> = {
  "All": "dfSpecAll",
  "Cardiologist": "dfSpecCardio",
  "General Physician": "dfSpecGP",
  "Pulmonologist": "dfSpecPulm",
  "Neurologist": "dfSpecNeuro",
};
const SORTS = ["Top rated", "Nearest", "Soonest available"] as const;
const SORT_KEYS: Record<(typeof SORTS)[number], string> = {
  "Top rated": "dfSortTop",
  "Nearest": "dfSortNear",
  "Soonest available": "dfSortSoon",
};

function DoctorsPage() {
  const { t, dir } = useApp();
  const { data: doctors = [], isLoading } = useDoctors(true);
  const [q, setQ] = useState("");
  const [spec, setSpec] = useState<(typeof SPECIALTIES)[number]>("All");
  const [maxKm, setMaxKm] = useState(10);
  const [sort, setSort] = useState<(typeof SORTS)[number]>("Top rated");

  const results = useMemo(() => {
    let r = doctors.filter((d) =>
      (spec === "All" || d.specialty === spec) &&
      d.distanceKm <= maxKm &&
      (q.trim() === "" || [d.name, d.specialty].some((v) => v.toLowerCase().includes(q.toLowerCase())))
    );
    if (sort === "Top rated") r = [...r].sort((a, b) => b.rating - a.rating);
    if (sort === "Nearest") r = [...r].sort((a, b) => a.distanceKm - b.distanceKm);
    if (sort === "Soonest available") r = [...r].sort((a, b) => a.available.localeCompare(b.available));
    return r;
  }, [doctors, q, spec, maxKm, sort]);

  return (
    <div className="min-h-screen flex flex-col bg-background" dir={dir}>
      <SiteHeader />

      <section className="bg-gradient-hero border-b border-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
          <span className="inline-flex items-center gap-2 bg-card border border-border px-3 py-1.5 rounded-full text-xs font-medium text-primary shadow-card">
            <MapPin className="h-3.5 w-3.5" /> {t("dfBadge")}
          </span>
          <h1 className="mt-5 text-3xl md:text-5xl font-bold tracking-tight">
            {t("dfTitle1")} <span className="bg-gradient-primary bg-clip-text text-transparent">{t("dfTitle2")}</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl">{t("dfSub")}</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-10 grid lg:grid-cols-4 gap-6">
        <aside className="lg:col-span-1 bg-card border border-border rounded-2xl shadow-card p-5 h-fit lg:sticky lg:top-20 space-y-5">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <SlidersHorizontal className="h-4 w-4 text-primary" /> {t("dfFilters")}
          </div>

          <div>
            <label className="text-xs font-medium text-muted-foreground">{t("dfSearch")}</label>
            <div className="mt-1.5 relative">
              <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t("dfSearchPh")}
                className="w-full h-10 ps-9 pe-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-muted-foreground">{t("dfSpecialty")}</label>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {SPECIALTIES.map((s) => (
                <button
                  key={s}
                  onClick={() => setSpec(s)}
                  className={`px-2.5 py-1 text-xs rounded-full border transition ${
                    spec === s ? "bg-primary text-primary-foreground border-primary" : "border-border hover:border-primary hover:text-primary"
                  }`}
                >
                  {t(SPEC_KEYS[s])}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-muted-foreground flex justify-between">
              <span>{t("dfMaxDistance")}</span><span className="text-foreground">{maxKm} km</span>
            </label>
            <input
              type="range" min={1} max={10} step={1} value={maxKm}
              onChange={(e) => setMaxKm(Number(e.target.value))}
              className="w-full mt-2 accent-primary"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-muted-foreground">{t("dfSortBy")}</label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as any)}
              className="mt-1.5 w-full h-10 px-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {SORTS.map((s) => <option key={s} value={s}>{t(SORT_KEYS[s])}</option>)}
            </select>
          </div>

          <Button
            variant="outline"
            onClick={() => { setQ(""); setSpec("All"); setMaxKm(10); setSort("Top rated"); }}
            className="w-full"
          >
            {t("dfReset")}
          </Button>
        </aside>

        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-4 text-sm text-muted-foreground">
            <span><span className="font-semibold text-foreground">{results.length}</span> {t("dfFound")}</span>
            <Link to="/symptom-checker" className="text-primary hover:underline inline-flex items-center gap-1">
              <Stethoscope className="h-4 w-4" /> {t("dfAskAi")}
            </Link>
          </div>
          {isLoading ? (
            <div className="p-12 text-center bg-card border border-border rounded-2xl text-muted-foreground">
              {t("svLoading")}
            </div>
          ) : results.length === 0 ? (
            <div className="p-12 text-center bg-card border border-border rounded-2xl text-muted-foreground">
              {t("dfNone")}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {results.map((d) => <DoctorCard key={d.id} doctor={d} />)}
            </div>
          )}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
