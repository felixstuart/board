"use client";
import { useState } from "react";

const TOTAL_STEPS = 5;

const STEP_NAMES = [
  "What you'll need",
  "School info",
  "Domain & login",
  "Branding",
  "Confirm",
];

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

/** Ruled index of the five steps — the same marginalia motif as the landing page. */
function StepIndex({ step }: { step: number }) {
  return (
    <nav aria-label="Setup steps">
      <p className="font-marginalia text-[0.6875rem] uppercase tracking-[0.24em] text-ditto">
        § Setup
      </p>
      <ol className="mt-6 border-t border-chalk/25">
        {STEP_NAMES.map((name, i) => {
          const n = i + 1;
          const isCurrent = n === step;
          const isDone = n < step;
          return (
            <li
              key={name}
              aria-current={isCurrent ? "step" : undefined}
              className="flex items-baseline gap-3 border-b border-chalk/15 py-3"
            >
              <span
                className={`font-marginalia text-[0.6875rem] tabular-nums ${
                  isCurrent ? "text-ditto" : "text-chalk/40"
                }`}
              >
                {String(n).padStart(2, "0")}
              </span>
              <span
                className={`font-plex text-[0.9rem] ${
                  isCurrent
                    ? "font-medium text-chalk"
                    : isDone
                      ? "text-chalk/45 line-through decoration-chalk/30"
                      : "text-chalk/45"
                }`}
              >
                {name}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function ProgressBar({ step }: { step: number }) {
  const pct = Math.round((step / TOTAL_STEPS) * 100);
  return (
    <div className="mb-10 w-full">
      <div className="mb-2 flex justify-between font-marginalia text-[0.6875rem] uppercase tracking-[0.18em] text-chalk/55">
        <span>
          Step {String(step).padStart(2, "0")} / {TOTAL_STEPS}
        </span>
        <span className="tabular-nums">{pct}%</span>
      </div>
      <div className="h-[3px] w-full bg-chalk/15">
        <div
          className="h-full origin-left bg-ditto transition-transform duration-500 ease-out"
          style={{ transform: `scaleX(${pct / 100})` }}
        />
      </div>
    </div>
  );
}

function StepWrapper({ title, subtitle, children, onBack, onNext, nextLabel = "Continue", nextDisabled = false, onSubmit, submitting = false }: {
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
      <h2 className="font-display text-[1.75rem] font-black leading-[1.05] tracking-[-0.03em] text-chalk sm:text-[2.1rem]">
        {title}
      </h2>
      {subtitle && (
        <p className="measure mt-3 font-plex text-[1rem] leading-[1.55] text-chalk/70">
          {subtitle}
        </p>
      )}
      <div className="mt-8 space-y-6">{children}</div>
      <div className="mt-10 flex items-center justify-between border-t border-chalk/20 pt-6">
        {onBack ? (
          <button
            onClick={onBack}
            className="border-b-2 border-chalk/25 pb-0.5 font-marginalia text-[0.6875rem] uppercase tracking-[0.18em] text-chalk/70 transition-colors hover:border-ditto hover:text-ditto"
          >
            Back
          </button>
        ) : (
          <span />
        )}
        <button
          onClick={onSubmit ?? onNext}
          disabled={nextDisabled || submitting}
          className="bg-chalk px-7 py-3.5 font-marginalia text-[0.6875rem] uppercase tracking-[0.18em] text-manila transition-colors hover:bg-ditto disabled:cursor-not-allowed disabled:bg-chalk/25 disabled:text-chalk/50"
        >
          {submitting ? "Creating…" : nextLabel}
        </button>
      </div>
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block font-marginalia text-[0.6875rem] uppercase tracking-[0.18em] text-chalk/65">
        {label}
      </label>
      <div className="mt-2.5">{children}</div>
      {hint && (
        <p className="mt-2 font-plex text-[0.85rem] leading-[1.5] text-chalk/55">
          {hint}
        </p>
      )}
    </div>
  );
}

const inputCls =
  "w-full border border-chalk/30 bg-manila px-4 py-3 font-plex text-[0.95rem] text-chalk placeholder:text-chalk/35 transition-colors focus:border-ditto focus:outline-none focus:ring-1 focus:ring-ditto";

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
    <div className="mx-auto grid w-full max-w-[1100px] grid-cols-12 gap-x-6 gap-y-12">
      {/* Marginalia column */}
      <div className="col-span-12 lg:col-span-4">
        <div className="lg:sticky lg:top-14">
          <StepIndex step={step} />
        </div>
      </div>

      {/* The form panel, dropped off the shared baseline. */}
      <div className="col-span-12 lg:col-span-7 lg:col-start-6">
        <div className="border border-chalk/30 bg-manila-deep/60 p-7 shadow-[6px_6px_0_0_rgba(34,48,42,0.14)] sm:p-10">
          <ProgressBar step={step} />

          {step === 1 && (
            <StepWrapper
              title="Five minutes, one admin account."
              subtitle="Setting up a school on Board means telling it which email domain belongs to you and what colour to paint itself. Here is everything you'll be asked for."
              onNext={next}
              nextLabel="Start"
            >
              <ul className="border-t border-chalk/25">
                {[
                  "The school's name, and the domain on its email addresses",
                  "How staff and students sign in — password, Google, or both",
                  "One brand colour, which Board applies across your tenant",
                  "A calendar feed URL, if the school publishes one",
                  "The ADMIN_SECRET from your environment",
                ].map((line, i) => (
                  <li
                    key={line}
                    className="flex items-baseline gap-4 border-b border-chalk/15 py-3.5"
                  >
                    <span className="font-marginalia text-[0.6875rem] tabular-nums text-chalk/40">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-plex text-[0.95rem] leading-[1.5] text-chalk/85">
                      {line}
                    </span>
                  </li>
                ))}
              </ul>
            </StepWrapper>
          )}

          {step === 2 && (
            <StepWrapper
              title="School info"
              subtitle="The name here is what students see at the top of their feed."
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
              <Field label="URL slug" hint="Generated from the name. This becomes the school's subdomain.">
                <input
                  className={`${inputCls} bg-chalk/5 text-chalk/50`}
                  value={orgName}
                  readOnly
                />
              </Field>
              <Field label="Logo URL — optional">
                <input className={inputCls} placeholder="https://..." value={logoUrl} onChange={(e) => setLogoUrl(e.target.value)} />
              </Field>
            </StepWrapper>
          )}

          {step === 3 && (
            <StepWrapper
              title="Domain & login"
              subtitle="Anyone with an address on this domain lands in your school. Anyone without one does not."
              onBack={back}
              onNext={next}
              nextDisabled={!emailDomain || loginSchemes.length === 0}
            >
              <Field label="Email domain for auto-enrollment">
                <div className="flex items-stretch border border-chalk/30 bg-manila transition-colors focus-within:border-ditto focus-within:ring-1 focus-within:ring-ditto">
                  <span className="flex items-center border-r border-chalk/25 bg-chalk/5 px-4 font-marginalia text-[0.85rem] text-chalk/55">
                    @
                  </span>
                  <input
                    className="flex-1 bg-transparent px-4 py-3 font-plex text-[0.95rem] text-chalk placeholder:text-chalk/35 focus:outline-none"
                    placeholder="crossland.edu"
                    value={emailDomain}
                    onChange={(e) => setEmailDomain(e.target.value.toLowerCase())}
                  />
                </div>
              </Field>
              <Field label="Login methods">
                <div className="border-t border-chalk/25">
                  {LOGIN_SCHEMES.map((s) => {
                    const checked = loginSchemes.includes(s.value);
                    return (
                      <label
                        key={s.value}
                        className="flex cursor-pointer items-center gap-3 border-b border-chalk/15 py-3.5 transition-colors hover:text-ditto"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleScheme(s.value)}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`flex h-4 w-4 flex-shrink-0 items-center justify-center border ${
                            checked
                              ? "border-ditto bg-ditto"
                              : "border-chalk/40 bg-transparent"
                          }`}
                        >
                          {checked && <span className="h-1.5 w-1.5 bg-manila" />}
                        </span>
                        <span className="font-plex text-[0.95rem] text-chalk">
                          {s.label}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </Field>
            </StepWrapper>
          )}

          {step === 4 && (
            <StepWrapper
              title="Branding"
              subtitle="One colour, used for buttons, links and hashtags everywhere inside your school. The paper stays the same."
              onBack={back}
              onNext={next}
            >
              <Field label="Brand colour">
                <div className="flex flex-wrap gap-2">
                  {TAILWIND_COLORS.map((color) => (
                    <button
                      key={color}
                      type="button"
                      aria-label={color}
                      aria-pressed={brandColor === color}
                      onClick={() => setBrandColor(color)}
                      className={`h-8 w-8 border-2 transition-colors ${
                        brandColor === color ? "border-chalk" : "border-chalk/15"
                      }`}
                      style={{ backgroundColor: COLOR_HEX[color]?.["500"] }}
                    />
                  ))}
                </div>
              </Field>
              <Field label="Shade">
                <div className="flex gap-2">
                  {TAILWIND_BRIGHTNESSES.map((b) => (
                    <button
                      key={b}
                      type="button"
                      aria-pressed={brandBrightness === b}
                      onClick={() => setBrandBrightness(b)}
                      className={`border px-3 py-1.5 font-marginalia text-[0.6875rem] tabular-nums transition-colors ${
                        brandBrightness === b
                          ? "border-chalk bg-chalk text-manila"
                          : "border-chalk/25 text-chalk/55 hover:border-chalk/50"
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </Field>

              {/* Live specimen of the tenant's own colour on Board's paper. */}
              <div className="border border-chalk/25 bg-manila p-5">
                <p className="font-marginalia text-[0.6875rem] uppercase tracking-[0.18em] text-chalk/55">
                  Specimen — {brandColor}-{brandBrightness}
                </p>
                <p className="mt-4 font-plex text-[0.95rem] leading-[1.55] text-chalk">
                  Practice is moved to 4:30 tomorrow. Details in{" "}
                  <span style={{ color: previewColor }}>#athletics</span>.
                </p>
                <button
                  type="button"
                  className="mt-4 px-5 py-2.5 font-marginalia text-[0.6875rem] uppercase tracking-[0.18em] text-white"
                  style={{ backgroundColor: previewColor }}
                >
                  Post
                </button>
              </div>
            </StepWrapper>
          )}

          {step === 5 && (
            <StepWrapper
              title="Check it over"
              subtitle="Creating the organization provisions it in Auth0 and writes the tenant row. You can change the colour later; the domain is harder to move."
              onBack={back}
              nextLabel="Create organization"
              onSubmit={handleSubmit}
              submitting={submitting}
            >
              <Field
                label="Calendar feed — optional"
                hint="RSS or iCal. Upcoming events appear in the right-hand column of the app."
              >
                <input
                  className={inputCls}
                  placeholder="https://calendar.google.com/calendar/ical/..."
                  value={calendarFeedUrl}
                  onChange={(e) => setCalendarFeedUrl(e.target.value)}
                />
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

              <dl className="border-t-2 border-chalk">
                {[
                  ["School", displayName || "—"],
                  ["Domain", emailDomain ? `@${emailDomain}` : "—"],
                  ["Colour", `${brandColor}-${brandBrightness}`],
                  [
                    "Login",
                    loginSchemes
                      .map((s) => (s === "google-oauth2" ? "Google" : "Email/Password"))
                      .join(", ") || "—",
                  ],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-baseline justify-between gap-4 border-b border-chalk/20 py-3"
                  >
                    <dt className="font-marginalia text-[0.6875rem] uppercase tracking-[0.18em] text-chalk/55">
                      {label}
                    </dt>
                    <dd className="text-right font-plex text-[0.95rem] text-chalk">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>

              {error && (
                <div className="border-l-2 border-grade bg-grade/5 px-4 py-3">
                  <p className="font-marginalia text-[0.6875rem] uppercase tracking-[0.18em] text-grade">
                    Setup failed
                  </p>
                  <p className="mt-1.5 font-plex text-[0.9rem] text-chalk">
                    {error}
                  </p>
                </div>
              )}
            </StepWrapper>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .animate-fade-in { animation: fadeIn 0.25s ease both; }
        @media (prefers-reduced-motion: reduce) { .animate-fade-in { animation-duration: 1ms; } }
      `}</style>
    </div>
  );
}
