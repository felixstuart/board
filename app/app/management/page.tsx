"use client";
import { useEffect, useState } from "react";
import PageHeading from "@/components/PageHeading";

const IS_DEMO = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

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

const inputCls =
  "w-full border border-chalk/30 bg-manila px-4 py-3 font-plex text-[0.95rem] text-chalk placeholder:text-chalk/60 transition-colors focus:border-ditto focus:outline-none focus:ring-1 focus:ring-ditto";
const labelCls =
  "block font-marginalia text-[0.6875rem] uppercase tracking-[0.18em] text-chalk/80 mb-2.5";

export default function SettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const [displayName, setDisplayName] = useState("");
  const [emailDomain, setEmailDomain] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [brandColor, setBrandColor] = useState("indigo");
  const [brandBrightness, setBrandBrightness] = useState("500");
  const [calendarFeedUrl, setCalendarFeedUrl] = useState("");
  const [adminSecret, setAdminSecret] = useState("");

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((r) => r.json())
      .then((data) => {
        if (data.org) {
          setDisplayName(data.org.name ?? "");
          setEmailDomain(data.org.emailDomain ?? "");
          setLogoUrl(data.org.logoUrl ?? "");
          setBrandColor(data.org.brandColor ?? "indigo");
          setBrandBrightness(data.org.brandBrightness ?? "500");
          setCalendarFeedUrl(data.org.calendarFeedUrl ?? "");
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const previewColor = COLOR_HEX[brandColor]?.[brandBrightness] ?? "#6366f1";

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatus("idle");
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json", "x-admin-secret": adminSecret },
        body: JSON.stringify({ displayName, emailDomain, logoUrl, brandColor, brandBrightness, calendarFeedUrl }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Save failed");
      setStatus("success");
    } catch (err: any) {
      setErrorMsg(err.message);
      setStatus("error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <main className="px-6 py-10">
        <div className="max-w-xl animate-pulse space-y-4">
          <div className="h-8 w-48 bg-chalk/10" />
          <div className="h-12 bg-chalk/10" />
          <div className="h-12 bg-chalk/10" />
        </div>
      </main>
    );
  }

  return (
    <main>
      <PageHeading
        title="Organization Settings"
        subtitle="Update your school's profile and appearance."
      />

      <div className="max-w-xl px-6 py-8">
        {status === "success" && (
          <div className="mb-6 border-l-2 border-ditto bg-ditto/5 px-4 py-3">
            <p className="font-marginalia text-[0.6875rem] uppercase tracking-[0.18em] text-ditto">
              Saved
            </p>
          </div>
        )}
        {status === "error" && (
          <div className="mb-6 border-l-2 border-grade bg-grade/5 px-4 py-3">
            <p className="font-marginalia text-[0.6875rem] uppercase tracking-[0.18em] text-grade">
              Save failed
            </p>
            <p className="mt-1.5 font-plex text-[0.9rem] text-chalk">{errorMsg}</p>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-7">
          <div>
            <label className={labelCls}>Display name</label>
            <input className={inputCls} value={displayName} onChange={(e) => setDisplayName(e.target.value)} />
          </div>
          <div>
            <label className={labelCls}>Email domain</label>
            <div className="flex items-stretch border border-chalk/30 bg-manila transition-colors focus-within:border-ditto focus-within:ring-1 focus-within:ring-ditto">
              <span className="flex items-center border-r border-chalk/25 bg-chalk/5 px-4 font-marginalia text-[0.85rem] text-chalk/70">@</span>
              <input className="flex-1 bg-transparent px-4 py-3 font-plex text-[0.95rem] text-chalk focus:outline-none" value={emailDomain} onChange={(e) => setEmailDomain(e.target.value.toLowerCase())} />
            </div>
          </div>
          <div>
            <label className={labelCls}>Logo URL</label>
            <input className={inputCls} placeholder="https://..." value={logoUrl} onChange={(e) => setLogoUrl(e.target.value)} />
          </div>
          <div>
            <label className={labelCls}>Brand colour</label>
            <div className="mb-4 flex flex-wrap gap-2">
              {TAILWIND_COLORS.map((color) => (
                <button key={color} type="button" aria-label={color} aria-pressed={brandColor === color} onClick={() => setBrandColor(color)}
                  className={`h-8 w-8 border-2 transition-colors ${brandColor === color ? "border-chalk" : "border-chalk/15"}`}
                  style={{ backgroundColor: COLOR_HEX[color]?.["500"] }} />
              ))}
            </div>
            <div className="mb-5 flex gap-2">
              {TAILWIND_BRIGHTNESSES.map((b) => (
                <button key={b} type="button" aria-pressed={brandBrightness === b} onClick={() => setBrandBrightness(b)}
                  className={`border px-3 py-1.5 font-marginalia text-[0.6875rem] tabular-nums transition-colors ${brandBrightness === b ? "border-chalk bg-chalk text-manila" : "border-chalk/25 text-chalk/70 hover:border-chalk/50"}`}>
                  {b}
                </button>
              ))}
            </div>
            <div className="border border-chalk/25 bg-manila p-5">
              <p className="font-marginalia text-[0.6875rem] uppercase tracking-[0.18em] text-chalk/70">
                Specimen — {brandColor}-{brandBrightness}
              </p>
              <p className="mt-4 font-plex text-[0.95rem] leading-[1.55] text-chalk">
                Practice is moved to 4:30 tomorrow. Details in{" "}
                <span style={{ color: previewColor }}>#athletics</span>.
              </p>
              <button type="button" className="mt-4 px-5 py-2.5 font-marginalia text-[0.6875rem] uppercase tracking-[0.18em] text-white" style={{ backgroundColor: previewColor }}>
                Post
              </button>
            </div>
          </div>
          <div>
            <label className={labelCls}>School calendar RSS / iCal URL</label>
            <input className={inputCls} placeholder="https://calendar.google.com/calendar/ical/..." value={calendarFeedUrl} onChange={(e) => setCalendarFeedUrl(e.target.value)} />
          </div>
          {/* The demo never checks the secret, so don't ask for one. */}
          {!IS_DEMO && (
            <div>
              <label className={labelCls}>Admin secret</label>
              <input type="password" className={inputCls} placeholder="ADMIN_SECRET" value={adminSecret} onChange={(e) => setAdminSecret(e.target.value)} />
            </div>
          )}
          <button type="submit" disabled={saving}
            className="w-full bg-chalk py-3.5 font-marginalia text-[0.6875rem] uppercase tracking-[0.18em] text-manila transition-colors hover:bg-ditto disabled:bg-chalk/25 disabled:text-chalk/70">
            {saving ? "Saving…" : "Save settings"}
          </button>
        </form>
      </div>
    </main>
  );
}
