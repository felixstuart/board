"use client";
import { useEffect, useState } from "react";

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
  "w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300 transition dark:bg-slate-700 dark:border-slate-600 dark:text-white";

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
      <main className="max-w-xl mx-auto p-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-slate-100 rounded-xl w-48" />
          <div className="h-12 bg-slate-100 rounded-xl" />
          <div className="h-12 bg-slate-100 rounded-xl" />
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-xl mx-auto p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-700 dark:text-slate-100">Organization Settings</h1>
        <p className="text-sm text-slate-400 mt-1">Update your school's profile and appearance.</p>
      </div>

      {status === "success" && (
        <div className="rounded-xl bg-green-50 border border-green-100 p-4 text-sm text-green-700 font-medium">
          Settings saved successfully.
        </div>
      )}
      {status === "error" && (
        <div className="rounded-xl bg-red-50 border border-red-100 p-4 text-sm text-red-600">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Display name</label>
          <input className={inputCls} value={displayName} onChange={(e) => setDisplayName(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Email domain</label>
          <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-white dark:bg-slate-700 dark:border-slate-600 focus-within:ring-2 focus-within:ring-indigo-300">
            <span className="px-3 text-slate-400 text-sm border-r border-slate-200 dark:border-slate-600 py-2.5 bg-slate-50 dark:bg-slate-600">@</span>
            <input className="flex-1 px-3 py-2.5 text-sm bg-transparent focus:outline-none dark:text-white" value={emailDomain} onChange={(e) => setEmailDomain(e.target.value.toLowerCase())} />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Logo URL</label>
          <input className={inputCls} placeholder="https://..." value={logoUrl} onChange={(e) => setLogoUrl(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">Brand color</label>
          <div className="flex flex-wrap gap-2 mb-3">
            {TAILWIND_COLORS.map((color) => (
              <button key={color} type="button" onClick={() => setBrandColor(color)}
                className={`w-7 h-7 rounded-full border-2 transition-transform ${brandColor === color ? "border-slate-700 scale-110" : "border-transparent"}`}
                style={{ backgroundColor: COLOR_HEX[color]?.["500"] }} />
            ))}
          </div>
          <div className="flex gap-2 mb-3">
            {TAILWIND_BRIGHTNESSES.map((b) => (
              <button key={b} type="button" onClick={() => setBrandBrightness(b)}
                className={`px-2 py-0.5 rounded text-xs font-mono border transition-colors ${brandBrightness === b ? "border-slate-600 bg-slate-100 font-bold" : "border-slate-200 text-slate-400"}`}>
                {b}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full shadow-sm" style={{ backgroundColor: previewColor }} />
            <span className="text-sm text-slate-400">{brandColor}-{brandBrightness}</span>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">School calendar RSS/iCal URL</label>
          <input className={inputCls} placeholder="https://calendar.google.com/calendar/ical/..." value={calendarFeedUrl} onChange={(e) => setCalendarFeedUrl(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Admin secret</label>
          <input type="password" className={inputCls} placeholder="ADMIN_SECRET" value={adminSecret} onChange={(e) => setAdminSecret(e.target.value)} />
        </div>
        <button type="submit" disabled={saving}
          className="w-full py-2.5 rounded-xl text-white text-sm font-semibold bg-gradient-to-r from-indigo-500 to-blue-400 shadow hover:shadow-md transition-all disabled:opacity-50">
          {saving ? "Saving…" : "Save settings"}
        </button>
      </form>
    </main>
  );
}
