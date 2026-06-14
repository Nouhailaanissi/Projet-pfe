import { Link } from "@tanstack/react-router";
import { Stethoscope, ShieldCheck } from "lucide-react";
import { useApp } from "@/lib/app-context";

export function SiteFooter() {
  const { t } = useApp();
  return (
    <footer className="border-t border-border/60 bg-secondary/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-gradient-primary flex items-center justify-center">
              <Stethoscope className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg">Medi<span className="text-primary">Smart</span></span>
          </div>
          <p className="text-sm text-muted-foreground mt-3 max-w-sm">{t("ftTagline")}</p>
          <div className="mt-4 inline-flex items-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-accent" />
            {t("ftHipaa")}
          </div>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">{t("ftProduct")}</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/services" className="hover:text-primary">{t("services")}</Link></li>
            <li><Link to="/portal" search={{ role: "patient" }} className="hover:text-primary">{t("ftPortal")}</Link></li>
            <li><Link to="/dashboard" className="hover:text-primary">{t("ftDocDash")}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">{t("ftCompany")}</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-primary">{t("about")}</Link></li>
            <li><a href="#" className="hover:text-primary">{t("ftPrivacy")}</a></li>
            <li><a href="#" className="hover:text-primary">{t("ftContact")}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60 py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} MediSmart · {t("ftDemo")}
      </div>
    </footer>
  );
}
