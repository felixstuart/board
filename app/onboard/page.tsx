"use client";
import { useState } from "react";

const TOTAL_STEPS = 5;

const TAILWIND_COLORS = [
  "red", "orange", "amber", "green", "teal", "sky", "blue", "indigo", "violet", "purple", "pink",
];
const TAILWIND_BRIGHTNESSES = ["300", "400", "500", "600", "700"];
const COLOR_HEX: Record<string, Record<string, string>> = {
  red: { "300": "#fca5a5", "400": "#f87171", "500": "#ef4444", "600": "#dc2626", "700": "#b91c1c" },
  orange: { "300": "#fdba74", "400": "#fb923c", "500": "#f97316", "600": "#ea580c", "700": "#c2410c" },
  amber: { "300": "#fcd34d", "400": "#fbbf24", "500": "#f59e0b", "600": "#d97706", "700": "#b45309" },
  green: { "300": "#86efac", "400": "#4ade80", "500": "#22c55e", "600": "#16a34a", "700": "#15803d" },
  teal: { "300": "#5eead4", "400": "#2dd4bf", "500": "#14b8a6", "600": "#0d9488", "700": "#0f766e" },
  sky: { "300": "#7dd3fc", "400": "#38bdf8", "500": "#0ea5e9", "600": "#0284c7", "700": "#0369a1" },
  blue: { "300": "#93c5fd", "400": "#60a5fa", "500": "#3b82f6", "600": "#2563eb", "700": "#1d4ed8" },
  indigo: { "300": "#a5b4fc", "400": "#818cf8", "500": "#6366f1", "600": "#4f46e5", "700": "#4338ca" },
  violet: { "300": "#c4b5fd", "400": "#a78bfa", "500": "#8b5cf6", "600": "#7c3aed", "700": "#6d28d9" },
  purple: { "300": "#d8b4fe", "400": "#c084fc", "500": "#a855f7", "600": "#9333ea", "700": "#7e22ce" },
  pink: { "300": "#f9a8d4", "400": "#f472b6", "500": "#ec4899", "600": "#db2777", "700": "#be185d" },
};
const LOGIN_SCHEMES = [
  { label: "Email / Password", value: "Username-Password-Authentication" },
  { label: "Google", value: "google-oauth2" },
];

function ProgressBar({ step }: { step: number }) {
  const pct = Math.round(((step) / TOTAL_STEPS) * 100);
  return (
    <div className="w-full mb-8">
      <div className="flex justify-between text-xs text-slate-400 mb-2">
        <span>Step {step} of {TOTAL_STEPS}</span>
        <span>{pct}%</span>
      </div>
      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-indigo-500 to-blue-400 rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function StepWrapper({ title, subtitle, children, onBack, onNext, nextLabel = "Continue →", nextDisabled = false, onSubmit, submitting = false }: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  onBack?: () => void;
  onNext?: () => void;
  nextLabel?: string;
  nextDisabled?: boolean;
  onSubmit?: () => void;
  submitting?: boolean;
}) {
  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold text-slate-700 mb-1">{title}</h2>
      {subtitle && <p className="text-slate-400 text-sm mb-6">{subtitle}</p>}
      <div className="space-y-4">{children}</div>
      <div className="flex justify-between mt-8">
        {onBack ? (
          <button onClick={onBack} className="text-slate-400 text-sm hover:text-slate-600 transition-colors">
            ← Back
          </button>
        ) : <span />}
        <button
          onClick={onSubmit ?? onNext}
          disabled={nextDisabled || submitting}
          className="px-6 py-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-blue-400 text-white font-semibold text-sm shadow hover:shadow-md transition-all disabled:opacity-40"
        >
          {submitting ? "Creating…" : nextLabel}
        </button>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-600 mb-1">{label}</label>
      {children}
    </div>
  );
}

const inputCls = "w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300 transition";

export default function OnboardPage() {
  const [step, setStep] = useState(1);
  const [orgName, setOrgName] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [emailDomain, setEmailDomain] = useState("");
  const [loginSchemes, setLoginSchemes] = useState<string[]>(["Username-Password-Authentication"]);
  const [brandColor, setBrandColor] = useState("indigo");
  const [brandBrightness, setBrandBrightness] = useState("500");
  const [calendarFeedUrl, setCalendarFeedUrl] = useState("");
  const [adminSecret, setAdminSecret] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const next = () => setStep((s) => Math.min(s + 1, TOTAL_STEPS));
  const back = () => setStep((s) => Math.max(s - 1, 1));

  const toggleScheme = (v: string) =>
    setLoginSchemes((prev) => prev.includes(v) ? prev.filter((s) => s !== v) : [...prev, v]);

  const previewColor = COLOR_HEX[brandColor]?.[brandBrightness] ?? "#6366f1";

  const handleSubmit = async () => {
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/admin/onboard", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-admin-secret": adminSecret },
        body: JSON.stringify({ orgName, displayName, emailDomain, brandColor, brandBrightness, logoUrl: logoUrl || undefined, loginSchemes, calendarFeedUrl }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong");
      window.location.href = "/api/auth/login?returnTo=/app";
    } catch (e: any) {
      setError(e.message);
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-md">
      <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/60 p-8">
        <ProgressBar step={step} />

        {step === 1 && (
          <StepWrapper
            title="Welcome to Board"
            subtitle="Let's get your school set up. This takes about 5 minutes."
            onNext={next}
            nextLabel="Let's go →"
          >
            <div className="bg-indigo-50 rounded-xl p-4 text-sm text-indigo-700 space-y-2">
              <p className="font-semibold">What we'll set up:</p>
              <ul className="space-y-1 text-indigo-600">
                <li>✓ Your school's profile and branding</li>
                <li>✓ Email domain for auto-enrollment</li>
                <li>✓ Login methods for students and staff</li>
                <li>✓ School calendar integration</li>
              </ul>
            </div>
          </StepWrapper>
        )}

        {step === 2 && (
          <StepWrapper
            title="School info"
            subtitle="Tell us about your school."
            onBack={back}
            onNext={next}
            nextDisabled={!orgName || !displayName}
          >
            <Field label="School name">
              <input
                className={inputCls}
                placeholder="Crossland High School"
                value={displayName}
                onChange={(e) => {
                  setDisplayName(e.target.value);
                  setOrgName(e.target.value.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "").replace(/^-+|-+$/g, ""));
                }}
              />
            </Field>
            <Field label="URL slug (auto-generated)">
              <input className={`${inputCls} bg-slate-50 text-slate-400`} value={orgName} readOnly />
            </Field>
            <Field label="Logo URL (optional)">
              <input className={inputCls} placeholder="https://..." value={logoUrl} onChange={(e) => setLogoUrl(e.target.value)} />
            </Field>
          </StepWrapper>
        )}

        {step === 3 && (
          <StepWrapper
            title="Domain & login"
            subtitle="Control who can join and how they sign in."
            onBack={back}
            onNext={next}
            nextDisabled={!emailDomain || loginSchemes.length === 0}
          >
            <Field label="Email domain for auto-enrollment">
              <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-white focus-within:ring-2 focus-within:ring-indigo-300">
                <span className="px-3 text-slate-400 text-sm border-r border-slate-200 py-2.5 bg-slate-50">@</span>
                <input
                  className="flex-1 px-3 py-2.5 text-sm focus:outline-none"
                  placeholder="crossland.edu"
                  value={emailDomain}
                  onChange={(e) => setEmailDomain(e.target.value.toLowerCase())}
                />
              </div>
            </Field>
            <Field label="Login methods">
              <div className="space-y-2 mt-1">
                {LOGIN_SCHEMES.map((s) => (
                  <label key={s.value} className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 cursor-pointer hover:bg-slate-50 transition-colors">
                    <input type="checkbox" checked={loginSchemes.includes(s.value)} onChange={() => toggleScheme(s.value)} className="w-4 h-4 rounded text-indigo-500" />
                    <span className="text-sm text-slate-700 font-medium">{s.label}</span>
                  </label>
                ))}
              </div>
            </Field>
          </StepWrapper>
        )}

        {step === 4 && (
          <StepWrapper
            title="Branding"
            subtitle="Pick your school's colors."
            onBack={back}
            onNext={next}
          >
            <Field label="Brand color">
              <div className="flex flex-wrap gap-2 mt-1 mb-3">
                {TAILWIND_COLORS.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setBrandColor(color)}
                    className={`w-7 h-7 rounded-full border-2 transition-transform ${brandColor === color ? "border-slate-700 scale-110" : "border-transparent"}`}
                    style={{ backgroundColor: COLOR_HEX[color]?.["500"] }}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                {TAILWIND_BRIGHTNESSES.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBrandBrightness(b)}
                    className={`px-2 py-0.5 rounded text-xs font-mono border transition-colors ${brandBrightness === b ? "border-slate-600 bg-slate-100 font-bold" : "border-slate-200 text-slate-400"}`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </Field>
            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
              <div className="w-8 h-8 rounded-full shadow" style={{ backgroundColor: previewColor }} />
              <div>
                <p className="text-sm font-medium text-slate-700">Preview</p>
                <button className="mt-1 px-4 py-1.5 rounded-full text-white text-xs font-semibold shadow-sm" style={{ backgroundColor: previewColor }}>
                  Sample button
                </button>
              </div>
            </div>
          </StepWrapper>
        )}

        {step === 5 && (
          <StepWrapper
            title="Almost done"
            subtitle="Add your calendar and confirm setup."
            onBack={back}
            nextLabel="Create organization →"
            onSubmit={handleSubmit}
            submitting={submitting}
          >
            <Field label="School calendar RSS/iCal URL (optional)">
              <input
                className={inputCls}
                placeholder="https://calendar.google.com/calendar/ical/..."
                value={calendarFeedUrl}
                onChange={(e) => setCalendarFeedUrl(e.target.value)}
              />
              <p className="text-xs text-slate-400 mt-1">Upcoming events will appear in the app's right sidebar.</p>
            </Field>
            <Field label="Admin secret">
              <input
                type="password"
                className={inputCls}
                placeholder="Your ADMIN_SECRET"
                value={adminSecret}
                onChange={(e) => setAdminSecret(e.target.value)}
              />
            </Field>
            {error && (
              <div className="rounded-xl bg-red-50 border border-red-100 p-3 text-sm text-red-600">
                {error}
              </div>
            )}
            <div className="bg-slate-50 rounded-xl p-4 text-xs text-slate-500 space-y-1">
              <p><span className="font-semibold">School:</span> {displayName}</p>
              <p><span className="font-semibold">Domain:</span> @{emailDomain}</p>
              <p><span className="font-semibold">Color:</span> {brandColor}-{brandBrightness}</p>
              <p><span className="font-semibold">Login:</span> {loginSchemes.map(s => s === "google-oauth2" ? "Google" : "Email/Password").join(", ")}</p>
            </div>
          </StepWrapper>
        )}
      </div>
      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .animate-fade-in { animation: fadeIn 0.25s ease both; }
      `}</style>
    </div>
  );
}
