import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Stethoscope, Menu, X, Sun, Moon, Globe, ChevronDown, User, LogOut, LayoutDashboard, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useApp } from "@/lib/app-context";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { user, logout, theme, toggleTheme, lang, setLang, t } = useApp();
  const navigate = useNavigate();

  const NAV = [
    { to: "/", label: t("home") },
    { to: "/services", label: t("services") },
    { to: "/about", label: t("about") },
  ] as const;

  const isAdmin = user?.role === "admin";

  const handleSignOut = () => {
    logout();
    navigate({ to: "/" });
  };

  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/85 backdrop-blur-xl">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Logo (LEFT) */}
        <Link to="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="h-9 w-9 rounded-xl bg-gradient-primary flex items-center justify-center shadow-card group-hover:shadow-glow transition-shadow">
            <Stethoscope className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg tracking-tight text-foreground">
            Medi<span className="text-primary">Smart</span>
          </span>
        </Link>

        {/* Center nav (CENTER) */}
        <nav className="hidden lg:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: true }}
              activeProps={{ className: "text-primary bg-primary/8" }}
              inactiveProps={{ className: "text-muted-foreground hover:text-foreground hover:bg-secondary" }}
              className="px-3.5 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              {n.label}
            </Link>
          ))}
          {isAdmin && (
            <Link
              to="/admin"
              activeProps={{ className: "text-primary bg-primary/8" }}
              inactiveProps={{ className: "text-muted-foreground hover:text-foreground hover:bg-secondary" }}
              className="px-3.5 py-2 rounded-lg text-sm font-medium transition-colors inline-flex items-center gap-1.5"
            >
              <ShieldCheck className="h-4 w-4" />
              {t("adminDashboard")}
            </Link>
          )}
        </nav>

        {/* Right cluster: auth + language + theme */}
        <div className="flex items-center gap-1.5">
          <div className="hidden md:flex items-center gap-2 me-1">
            {!user ? (
              <>
                <Link to="/portal" search={{ role: "patient" }}>
                  <Button size="sm" className="h-9 px-4 rounded-lg font-medium bg-primary hover:bg-primary-deep text-primary-foreground">
                    {t("patientLogin")}
                  </Button>
                </Link>
                <Link to="/portal" search={{ role: "doctor" }}>
                  <Button size="sm" variant="outline" className="h-9 px-4 rounded-lg font-medium border-primary/30 text-primary hover:bg-primary/10">
                    {t("doctorLogin")}
                  </Button>
                </Link>
              </>
            ) : (
              <ProfileMenu onSignOut={handleSignOut} />
            )}
          </div>
          <LanguageSwitcher value={lang} onChange={setLang} />
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-lg hover:bg-secondary transition-colors text-foreground"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden p-2 rounded-lg hover:bg-secondary transition"
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile */}
      {open && (
        <div className="md:hidden border-t border-border/60 bg-background">
          <div className="px-4 py-3 space-y-1">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: true }}
                activeProps={{ className: "text-primary bg-primary/8" }}
                inactiveProps={{ className: "text-foreground hover:bg-secondary" }}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium"
              >
                {n.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-border/60 space-y-2">
              {!user ? (
                <div className="flex gap-2">
                  <Link to="/portal" search={{ role: "patient" }} onClick={() => setOpen(false)} className="flex-1">
                    <Button size="sm" className="w-full h-9 rounded-lg bg-primary hover:bg-primary-deep text-primary-foreground">
                      {t("patientLogin")}
                    </Button>
                  </Link>
                  <Link to="/portal" search={{ role: "doctor" }} onClick={() => setOpen(false)} className="flex-1">
                    <Button size="sm" variant="outline" className="w-full h-9 rounded-lg border-primary/30 text-primary">
                      {t("doctorLogin")}
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="px-1"><ProfileMenu onSignOut={() => { setOpen(false); handleSignOut(); }} /></div>
              )}
              <button
                onClick={toggleTheme}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm hover:bg-secondary"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                {t("theme")}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

// ---------- Language Switcher ----------
function LanguageSwitcher({ value, onChange }: { value: "en" | "fr" | "ar"; onChange: (l: "en" | "fr" | "ar") => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);
  const labels = { en: "EN", fr: "FR", ar: "AR" };
  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1.5 h-9 px-2.5 rounded-lg hover:bg-secondary text-sm font-medium text-foreground transition-colors"
      >
        <Globe className="h-4 w-4" />
        <span className="hidden sm:inline">{labels[value]}</span>
        <ChevronDown className="h-3.5 w-3.5 opacity-60" />
      </button>
      {open && (
        <div className="absolute end-0 mt-1.5 min-w-[140px] rounded-xl border border-border bg-popover shadow-elevated p-1 z-50">
          {(["en", "fr", "ar"] as const).map((l) => (
            <button
              key={l}
              onClick={() => { onChange(l); setOpen(false); }}
              className={`w-full text-start px-3 py-2 rounded-lg text-sm transition-colors ${
                value === l ? "bg-primary/10 text-primary font-medium" : "hover:bg-secondary text-foreground"
              }`}
            >
              {l === "en" ? "English" : l === "fr" ? "Français" : "العربية"}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ---------- Profile menu ----------
function ProfileMenu({ onSignOut }: { onSignOut: () => void }) {
  const { user, t } = useApp();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);
  if (!user) return null;
  const initials = user.name.split(" ").map((s) => s[0]).slice(0, 2).join("").toUpperCase();
  const dashTo =
    user.role === "admin" ? "/admin" : user.role === "doctor" ? "/dashboard" : "/dashboard-patient";
  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 h-9 ps-1 pe-2.5 rounded-full hover:bg-secondary transition-colors"
      >
        <span className="h-7 w-7 rounded-full bg-gradient-primary text-primary-foreground text-xs font-semibold flex items-center justify-center">
          {initials}
        </span>
        <span className="text-sm font-medium text-foreground hidden sm:inline">{user.name.split(" ")[0]}</span>
        <ChevronDown className="h-3.5 w-3.5 opacity-60" />
      </button>
      {open && (
        <div className="absolute end-0 mt-1.5 min-w-[220px] rounded-xl border border-border bg-popover shadow-elevated p-1 z-50">
          <div className="px-3 py-2.5 border-b border-border/60">
            <p className="text-sm font-medium text-foreground truncate">{user.name}</p>
            <p className="text-xs text-muted-foreground truncate">{user.email}</p>
            <p className="mt-1 inline-block text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-primary/10 text-primary font-semibold">{user.role}</p>
          </div>
          <Link to={dashTo} onClick={() => setOpen(false)} className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm hover:bg-secondary text-foreground">
            <LayoutDashboard className="h-4 w-4" /> {t("dashboard")}
          </Link>
          <button onClick={() => setOpen(false)} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm hover:bg-secondary text-foreground">
            <User className="h-4 w-4" /> {t("profile")}
          </button>
          <button onClick={() => { setOpen(false); onSignOut(); }} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm hover:bg-destructive/10 text-destructive">
            <LogOut className="h-4 w-4" /> {t("signOut")}
          </button>
        </div>
      )}
    </div>
  );
}
