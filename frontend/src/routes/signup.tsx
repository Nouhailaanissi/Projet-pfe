import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  User as UserIcon,
  Stethoscope,
  ArrowRight,
  ArrowLeft,
  Check,
  Mail,
  Phone,
  Lock,
  Calendar,
  IdCard,
  MapPin,
  HeartPulse,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useApp, type Role, type Lang } from "@/lib/app-context";
import { registerWithApi } from "@/lib/auth";
import { ApiError } from "@/lib/api";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/signup")({
  validateSearch: (s: Record<string, unknown>): { role?: Role } => ({
    role: s.role === "doctor" ? "doctor" : s.role === "patient" ? "patient" : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Create your account — MediSmart" },
      { name: "description", content: "Sign up to MediSmart in 4 simple steps." },
    ],
  }),
  component: SignupPage,
});

// ---- local i18n (keeps app-context untouched) ----
const L: Record<Lang, Record<string, string>> = {
  fr: {
    title: "Créer un compte",
    sub: "Rejoignez MediSmart en 4 étapes simples.",
    step: "Étape",
    of: "sur",
    s1: "Rôle", s2: "Informations", s3: "Profil", s4: "Récapitulatif",
    pickRole: "Choisissez votre profil",
    pickRoleSub: "Sélectionnez le type de compte à créer.",
    patient: "Patient",
    patientDesc: "Gérez vos rendez-vous et votre santé.",
    doctor: "Médecin",
    doctorDesc: "Accédez à votre tableau clinique.",
    generalInfo: "Informations générales",
    generalInfoSub: "Renseignez vos coordonnées personnelles.",
    firstName: "Prénom", lastName: "Nom", email: "Email", phone: "Téléphone",
    password: "Mot de passe", confirm: "Confirmation du mot de passe",
    profileSpecific: "Spécificités du profil",
    profileSpecificSub: "Quelques détails pour personnaliser votre expérience.",
    dob: "Date de naissance",
    specialty: "Spécialité",
    licenseNumber: "Numéro de licence / d'inscription",
    licensePh: "ex. 123456-FR",
    clinicAddress: "Adresse du cabinet",
    clinicAddressPh: "12 rue de la Santé, Paris",
    pickSpecialty: "Sélectionnez votre spécialité",
    summary: "Récapitulatif", summarySub: "Vérifiez vos informations avant validation.",
    role: "Rôle", fullName: "Nom complet",
    previous: "Précédent", next: "Suivant", create: "Créer mon compte",
    passwordMismatch: "Les mots de passe ne correspondent pas.",
    accountCreated: "Compte créé avec succès !",
    accountCreatedSub: "Bienvenue sur MediSmart.",
    requiredRole: "Veuillez choisir un rôle.",
    fillAll: "Veuillez remplir tous les champs.",
    invalidEmail: "Email invalide.",
    weakPassword: "Le mot de passe doit faire au moins 6 caractères.",
    haveAccount: "Vous avez déjà un compte ?",
    signInHere: "Se connecter",
  },
  en: {
    title: "Create your account",
    sub: "Join MediSmart in 4 simple steps.",
    step: "Step", of: "of",
    s1: "Role", s2: "Information", s3: "Profile", s4: "Summary",
    pickRole: "Choose your profile",
    pickRoleSub: "Select the type of account to create.",
    patient: "Patient", patientDesc: "Manage your appointments and health.",
    doctor: "Doctor", doctorDesc: "Access your clinical dashboard.",
    generalInfo: "General information",
    generalInfoSub: "Enter your personal contact details.",
    firstName: "First name", lastName: "Last name", email: "Email", phone: "Phone",
    password: "Password", confirm: "Confirm password",
    profileSpecific: "Profile specifics",
    profileSpecificSub: "A few details to personalize your experience.",
    dob: "Date of birth",
    specialty: "Specialty",
    licenseNumber: "License / Registration number",
    licensePh: "e.g. 123456-MD",
    clinicAddress: "Clinic address",
    clinicAddressPh: "221B Baker Street, London",
    pickSpecialty: "Select your specialty",
    summary: "Summary", summarySub: "Review your information before validation.",
    role: "Role", fullName: "Full name",
    previous: "Previous", next: "Next", create: "Create my account",
    passwordMismatch: "Passwords do not match.",
    accountCreated: "Account created successfully!",
    accountCreatedSub: "Welcome to MediSmart.",
    requiredRole: "Please choose a role.",
    fillAll: "Please fill in all fields.",
    invalidEmail: "Invalid email.",
    weakPassword: "Password must be at least 6 characters.",
    haveAccount: "Already have an account?",
    signInHere: "Sign in",
  },
  ar: {
    title: "إنشاء حساب",
    sub: "انضم إلى MediSmart في 4 خطوات بسيطة.",
    step: "خطوة", of: "من",
    s1: "الدور", s2: "المعلومات", s3: "الملف", s4: "الملخص",
    pickRole: "اختر ملفك الشخصي",
    pickRoleSub: "حدد نوع الحساب الذي تريد إنشاءه.",
    patient: "مريض", patientDesc: "إدارة مواعيدك وصحتك.",
    doctor: "طبيب", doctorDesc: "الوصول إلى لوحة التحكم السريرية.",
    generalInfo: "المعلومات العامة",
    generalInfoSub: "أدخل بيانات الاتصال الشخصية.",
    firstName: "الاسم", lastName: "اللقب", email: "البريد الإلكتروني", phone: "الهاتف",
    password: "كلمة المرور", confirm: "تأكيد كلمة المرور",
    profileSpecific: "تفاصيل الملف",
    profileSpecificSub: "بعض التفاصيل لتخصيص تجربتك.",
    dob: "تاريخ الميلاد",
    specialty: "التخصص",
    licenseNumber: "رقم الترخيص / التسجيل",
    licensePh: "مثال: 123456",
    clinicAddress: "عنوان العيادة",
    clinicAddressPh: "12 شارع الصحة، الرباط",
    pickSpecialty: "اختر تخصصك",
    summary: "الملخص", summarySub: "راجع معلوماتك قبل التأكيد.",
    role: "الدور", fullName: "الاسم الكامل",
    previous: "السابق", next: "التالي", create: "إنشاء حسابي",
    passwordMismatch: "كلمتا المرور غير متطابقتين.",
    accountCreated: "تم إنشاء الحساب بنجاح!",
    accountCreatedSub: "مرحبًا بك في MediSmart.",
    requiredRole: "يرجى اختيار دور.",
    fillAll: "يرجى ملء جميع الحقول.",
    invalidEmail: "بريد إلكتروني غير صالح.",
    weakPassword: "يجب أن تتكون كلمة المرور من 6 أحرف على الأقل.",
    haveAccount: "لديك حساب بالفعل؟",
    signInHere: "تسجيل الدخول",
  },
};

const SPECIALTIES_KEYS: Record<Lang, string[]> = {
  fr: ["Généraliste", "Cardiologue", "Pédiatre", "Dermatologue", "Neurologue", "Gynécologue", "Psychiatre", "Radiologue"],
  en: ["General practitioner", "Cardiologist", "Pediatrician", "Dermatologist", "Neurologist", "Gynecologist", "Psychiatrist", "Radiologist"],
  ar: ["طبيب عام", "طبيب قلب", "طبيب أطفال", "طبيب جلدية", "طبيب أعصاب", "طبيب نساء", "طبيب نفسي", "طبيب أشعة"],
};

type FormState = {
  role: Role | null;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirm: string;
  dob: string;
  specialty: string;
  licenseNumber: string;
  clinicAddress: string;
};

function SignupPage() {
  const { lang, login, dir } = useApp();
  const navigate = useNavigate();
  const tr = (k: string) => L[lang][k] ?? k;
  const { role: roleFromSearch } = Route.useSearch();

  const [step, setStep] = useState(roleFromSearch ? 1 : 0);
  const [form, setForm] = useState<FormState>({
    role: roleFromSearch ?? null, firstName: "", lastName: "", email: "", phone: "",
    password: "", confirm: "", dob: "", specialty: "", licenseNumber: "", clinicAddress: "",
  });

  useEffect(() => {
    if (roleFromSearch && form.role !== roleFromSearch) {
      setForm((f) => ({ ...f, role: roleFromSearch }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roleFromSearch]);

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const stepLabels = [tr("s1"), tr("s2"), tr("s3"), tr("s4")];

  const canNext = useMemo(() => {
    if (step === 0) return !!form.role;
    if (step === 1) {
      const emailOk = /^\S+@\S+\.\S+$/.test(form.email);
      return (
        form.firstName.trim() &&
        form.lastName.trim() &&
        emailOk &&
        form.phone.trim() &&
        form.password.length >= 6 &&
        form.password === form.confirm
      );
    }
    if (step === 2) {
      return form.role === "patient"
        ? !!form.dob
        : !!form.specialty && !!form.licenseNumber.trim() && !!form.clinicAddress.trim();
    }
    return true;
  }, [step, form]);

  const handleNext = () => {
    if (!canNext) {
      if (step === 0) toast.error(tr("requiredRole"));
      else if (step === 1) {
        if (!/^\S+@\S+\.\S+$/.test(form.email)) toast.error(tr("invalidEmail"));
        else if (form.password.length < 6) toast.error(tr("weakPassword"));
        else if (form.password !== form.confirm) toast.error(tr("passwordMismatch"));
        else toast.error(tr("fillAll"));
      } else toast.error(tr("fillAll"));
      return;
    }
    setStep((s) => Math.min(s + 1, 3));
  };

  const handleSubmit = async () => {
    try {
      const user = await registerWithApi({
        email: form.email,
        password: form.password,
        role: form.role as "patient" | "doctor",
        firstName: form.firstName,
        lastName: form.lastName,
        phone: form.phone,
        dateOfBirth: form.dob,
        specialty: form.specialty,
        clinic: form.clinicAddress,
      });
      toast.success(tr("accountCreated"), { description: tr("accountCreatedSub") });
      login(user);
      navigate({ to: form.role === "doctor" ? "/dashboard" : "/dashboard-patient" });
    } catch (err) {
      const message = err instanceof ApiError ? err.message : tr("fillAll");
      toast.error(message);
    }
  };

  return (
    <div dir={dir} className="min-h-screen flex flex-col bg-gradient-to-b from-sky-50 via-background to-background dark:from-slate-950 dark:via-background">
      <SiteHeader />

      <main className="flex-1 px-4 sm:px-6 py-10 md:py-14">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold">
              <HeartPulse className="h-3.5 w-3.5" /> MediSmart
            </span>
            <h1 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight">{tr("title")}</h1>
            <p className="mt-2 text-muted-foreground">{tr("sub")}</p>
          </div>

          {/* Stepper bar */}
          <div className="mb-8 rounded-2xl border border-border bg-card p-5 shadow-card">
            <ol className="flex items-start gap-2 md:gap-0">
              {stepLabels.map((label, i) => {
                const done = i < step;
                const current = i === step;
                return (
                  <li key={label} className="flex-1 flex items-center min-w-0">
                    <div className="flex flex-col items-center flex-1 min-w-0">
                      <div
                        className={cn(
                          "h-10 w-10 rounded-full flex items-center justify-center text-sm font-semibold ring-4 transition-all",
                          done && "bg-emerald-500 text-white ring-emerald-500/20",
                          current && "bg-blue-600 text-white ring-blue-500/20 shadow-lg shadow-blue-500/30",
                          !done && !current && "bg-slate-200 dark:bg-slate-700 text-slate-500 ring-transparent",
                        )}
                      >
                        {done ? <Check className="h-5 w-5" /> : i + 1}
                      </div>
                      <p
                        className={cn(
                          "mt-2 text-[11px] md:text-xs font-medium text-center truncate w-full px-1",
                          (done || current) ? "text-foreground" : "text-muted-foreground",
                        )}
                      >
                        {label}
                      </p>
                    </div>
                    {i < stepLabels.length - 1 && (
                      <div className="flex-1 h-0.5 mx-1 md:mx-2 -mt-6 rounded overflow-hidden bg-slate-200 dark:bg-slate-700">
                        <div
                          className={cn(
                            "h-full bg-emerald-500 transition-all duration-500",
                            done ? "w-full" : "w-0",
                          )}
                        />
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
            <p className="mt-4 text-center text-xs text-muted-foreground">
              {tr("step")} {step + 1} {tr("of")} 4
            </p>
          </div>

          {/* Step content */}
          <div className="rounded-2xl border border-border bg-card p-6 md:p-8 shadow-card min-h-[340px]">
            {step === 0 && (
              <StepWrap title={tr("pickRole")} sub={tr("pickRoleSub")}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <RoleCard
                    selected={form.role === "patient"}
                    onClick={() => set("role", "patient")}
                    icon={<UserIcon className="h-7 w-7" />}
                    title={tr("patient")}
                    desc={tr("patientDesc")}
                    accent="from-blue-500 to-cyan-500"
                  />
                  <RoleCard
                    selected={form.role === "doctor"}
                    onClick={() => set("role", "doctor")}
                    icon={<Stethoscope className="h-7 w-7" />}
                    title={tr("doctor")}
                    desc={tr("doctorDesc")}
                    accent="from-teal-500 to-emerald-500"
                  />
                </div>
              </StepWrap>
            )}

            {step === 1 && (
              <StepWrap title={tr("generalInfo")} sub={tr("generalInfoSub")}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label={tr("firstName")} value={form.firstName} onChange={(v) => set("firstName", v)} />
                  <Field label={tr("lastName")} value={form.lastName} onChange={(v) => set("lastName", v)} />
                  <Field label={tr("email")} type="email" icon={Mail} value={form.email} onChange={(v) => set("email", v)} />
                  <Field label={tr("phone")} type="tel" icon={Phone} value={form.phone} onChange={(v) => set("phone", v)} />
                  <Field label={tr("password")} type="password" icon={Lock} value={form.password} onChange={(v) => set("password", v)} />
                  <Field label={tr("confirm")} type="password" icon={Lock} value={form.confirm} onChange={(v) => set("confirm", v)} />
                </div>
              </StepWrap>
            )}

            {step === 2 && (
              <StepWrap title={tr("profileSpecific")} sub={tr("profileSpecificSub")}>
                {form.role === "patient" ? (
                  <div className="max-w-sm">
                    <label className="text-sm font-medium flex items-center gap-2 mb-2">
                      <Calendar className="h-4 w-4 text-blue-500" /> {tr("dob")}
                    </label>
                    <Input
                      type="date"
                      value={form.dob}
                      onChange={(e) => set("dob", e.target.value)}
                      className="h-11"
                    />
                  </div>
                ) : (
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2 max-w-sm">
                      <label className="text-sm font-medium flex items-center gap-2 mb-2">
                        <Stethoscope className="h-4 w-4 text-teal-600" /> {tr("specialty")}
                      </label>
                      <Select value={form.specialty} onValueChange={(v) => set("specialty", v)}>
                        <SelectTrigger className="h-11"><SelectValue placeholder={tr("pickSpecialty")} /></SelectTrigger>
                        <SelectContent>
                          {SPECIALTIES_KEYS[lang].map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <Field
                      label={tr("licenseNumber")}
                      icon={IdCard}
                      value={form.licenseNumber}
                      onChange={(v) => set("licenseNumber", v)}
                      placeholder={tr("licensePh")}
                    />
                    <Field
                      label={tr("clinicAddress")}
                      icon={MapPin}
                      value={form.clinicAddress}
                      onChange={(v) => set("clinicAddress", v)}
                      placeholder={tr("clinicAddressPh")}
                    />
                  </div>
                )}
              </StepWrap>
            )}

            {step === 3 && (
              <StepWrap title={tr("summary")} sub={tr("summarySub")}>
                <dl className="grid sm:grid-cols-2 gap-3 text-sm">
                  <SumRow label={tr("role")} value={form.role === "doctor" ? tr("doctor") : tr("patient")} />
                  <SumRow label={tr("fullName")} value={`${form.firstName} ${form.lastName}`} />
                  <SumRow label={tr("email")} value={form.email} />
                  <SumRow label={tr("phone")} value={form.phone} />
                  {form.role === "patient" ? (
                    <SumRow label={tr("dob")} value={form.dob} />
                  ) : (
                    <>
                      <SumRow label={tr("specialty")} value={form.specialty} />
                      <SumRow label={tr("licenseNumber")} value={form.licenseNumber} />
                      <SumRow label={tr("clinicAddress")} value={form.clinicAddress} />
                    </>
                  )}
                </dl>
              </StepWrap>
            )}
          </div>

          {/* Footer buttons */}
          <div className="mt-6 flex items-center justify-between gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => setStep((s) => Math.max(s - 1, 0))}
              disabled={step === 0}
              className="h-11 rounded-xl"
            >
              <ArrowLeft className="h-4 w-4 me-2 rtl:rotate-180" />
              {tr("previous")}
            </Button>

            {step < 3 ? (
              <Button
                type="button"
                onClick={handleNext}
                disabled={!canNext}
                className="h-11 rounded-xl bg-blue-600 hover:bg-blue-700 text-white"
              >
                {tr("next")}
                <ArrowRight className="h-4 w-4 ms-2 rtl:rotate-180" />
              </Button>
            ) : (
              <Button
                type="button"
                onClick={handleSubmit}
                className="h-11 rounded-xl bg-gradient-to-r from-blue-600 to-teal-500 hover:opacity-90 text-white"
              >
                <Check className="h-4 w-4 me-2" />
                {tr("create")}
              </Button>
            )}
          </div>

          {/* Sign in link */}
          <p className="mt-6 text-center text-sm text-muted-foreground">
            {tr("haveAccount")}{" "}
            <Link
              to="/portal"
              search={{ role: form.role ?? "patient" }}
              className="font-semibold text-primary hover:underline"
            >
              {tr("signInHere")}
            </Link>
          </p>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

// ---------- bits ----------
function StepWrap({ title, sub, children }: { title: string; sub: string; children: React.ReactNode }) {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
      <h2 className="text-xl md:text-2xl font-bold tracking-tight">{title}</h2>
      <p className="text-sm text-muted-foreground mt-1 mb-6">{sub}</p>
      {children}
    </div>
  );
}

function RoleCard({
  selected, onClick, icon, title, desc, accent,
}: {
  selected: boolean; onClick: () => void; icon: React.ReactNode;
  title: string; desc: string; accent: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group text-start p-5 rounded-2xl border-2 transition-all relative overflow-hidden",
        selected
          ? "border-blue-600 bg-blue-50/60 dark:bg-blue-950/30 shadow-lg shadow-blue-500/10"
          : "border-border bg-card hover:border-blue-300 dark:hover:border-blue-700 hover:-translate-y-0.5",
      )}
    >
      <div className={cn("h-12 w-12 rounded-xl bg-gradient-to-br text-white flex items-center justify-center", accent)}>
        {icon}
      </div>
      <h3 className="mt-4 font-semibold text-base">{title}</h3>
      <p className="text-sm text-muted-foreground mt-1">{desc}</p>
      {selected && (
        <span className="absolute top-3 end-3 h-6 w-6 rounded-full bg-blue-600 text-white flex items-center justify-center">
          <Check className="h-3.5 w-3.5" />
        </span>
      )}
    </button>
  );
}

function Field({
  label, value, onChange, type = "text", icon: Icon, placeholder,
}: {
  label: string; value: string; onChange: (v: string) => void;
  type?: string; icon?: React.ComponentType<{ className?: string }>;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <div className="relative mt-1.5">
        {Icon && <Icon className="h-4 w-4 absolute start-3 top-1/2 -translate-y-1/2 text-muted-foreground" />}
        <Input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={cn("h-11", Icon && "ps-9")}
        />
      </div>
    </label>
  );
}

function SumRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-secondary/50 border border-border">
      <dt className="text-xs uppercase tracking-wider text-muted-foreground">{label}</dt>
      <dd className="text-sm font-semibold truncate">{value || "—"}</dd>
    </div>
  );
}
