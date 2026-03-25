"use client";
import { useState } from "react";

const TAILWIND_COLORS = [
  "red", "orange", "amber", "yellow", "lime", "green",
  "teal", "cyan", "sky", "blue", "indigo", "violet", "purple", "pink",
];
const TAILWIND_BRIGHTNESSES = ["300", "400", "500", "600", "700"];

const COLOR_HEX: Record<string, Record<string, string>> = {
  red: { "300": "#fca5a5", "400": "#f87171", "500": "#ef4444", "600": "#dc2626", "700": "#b91c1c" },
  orange: { "300": "#fdba74", "400": "#fb923c", "500": "#f97316", "600": "#ea580c", "700": "#c2410c" },
  amber: { "300": "#fcd34d", "400": "#fbbf24", "500": "#f59e0b", "600": "#d97706", "700": "#b45309" },
  yellow: { "300": "#fde047", "400": "#facc15", "500": "#eab308", "600": "#ca8a04", "700": "#a16207" },
  lime: { "300": "#bef264", "400": "#a3e635", "500": "#84cc16", "600": "#65a30d", "700": "#4d7c0f" },
  green: { "300": "#86efac", "400": "#4ade80", "500": "#22c55e", "600": "#16a34a", "700": "#15803d" },
  teal: { "300": "#5eead4", "400": "#2dd4bf", "500": "#14b8a6", "600": "#0d9488", "700": "#0f766e" },
  cyan: { "300": "#67e8f9", "400": "#22d3ee", "500": "#06b6d4", "600": "#0891b2", "700": "#0e7490" },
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

export default function ManagementPage() {
  const [orgName, setOrgName] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [emailDomain, setEmailDomain] = useState("");
  const [brandColor, setBrandColor] = useState("indigo");
  const [brandBrightness, setBrandBrightness] = useState("500");
  const [logoUrl, setLogoUrl] = useState("");
  const [loginSchemes, setLoginSchemes] = useState<string[]>([
    "Username-Password-Authentication",
  ]);
  const [adminSecret, setAdminSecret] = useState("");
  const [status, setStatus] = useState<
    | { type: "idle" }
    | { type: "loading" }
    | { type: "success"; auth0OrgId: string; prismaId: string }
    | { type: "error"; message: string }
  >({ type: "idle" });

  const previewColor =
    COLOR_HEX[brandColor]?.[brandBrightness] ?? "#6366f1";

  const toggleScheme = (value: string) => {
    setLoginSchemes((prev) =>
      prev.includes(value) ? prev.filter((s) => s !== value) : [...prev, value]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: "loading" });
    try {
      const res = await fetch("/api/admin/onboard", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-secret": adminSecret,
        },
        body: JSON.stringify({
          orgName,
          displayName,
          emailDomain,
          brandColor,
          brandBrightness,
          logoUrl: logoUrl || undefined,
          loginSchemes,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Unknown error");
      setStatus({
        type: "success",
        auth0OrgId: data.auth0OrgId,
        prismaId: data.prismaId,
      });
    } catch (err: any) {
      setStatus({ type: "error", message: err.message });
    }
  };

  return (
    <main className="max-w-xl mx-auto p-8 space-y-6">
      <h1 className="text-2xl font-bold text-slate-700 dark:text-slate-100">
        Onboard New Organization
      </h1>

      {status.type === "success" && (
        <div className="rounded-md bg-green-50 border border-green-200 p-4 space-y-1 text-sm">
          <p className="font-semibold text-green-700">Organization created!</p>
          <p className="text-green-600">Auth0 ID: <code>{status.auth0OrgId}</code></p>
          <p className="text-green-600">Prisma ID: <code>{status.prismaId}</code></p>
          <p className="text-green-600 mt-2">
            Users with @{emailDomain} emails will be auto-joined on first login.
          </p>
        </div>
      )}

      {status.type === "error" && (
        <div className="rounded-md bg-red-50 border border-red-200 p-4 text-sm text-red-700">
          {status.message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Org slug */}
        <div>
          <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">
            Org name (slug)
          </label>
          <input
            required
            placeholder="crossland-high"
            value={orgName}
            onChange={(e) => setOrgName(e.target.value.toLowerCase().replace(/\s+/g, "-"))}
            className="w-full border border-slate-300 dark:border-slate-600 rounded-md px-3 py-2 text-sm bg-white dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>

        {/* Display name */}
        <div>
          <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">
            Display name
          </label>
          <input
            required
            placeholder="Crossland High School"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="w-full border border-slate-300 dark:border-slate-600 rounded-md px-3 py-2 text-sm bg-white dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>

        {/* Email domain */}
        <div>
          <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">
            Email domain (for auto-join)
          </label>
          <div className="flex items-center border border-slate-300 dark:border-slate-600 rounded-md overflow-hidden bg-white dark:bg-slate-800">
            <span className="px-3 text-slate-400 text-sm border-r border-slate-300 dark:border-slate-600 py-2">@</span>
            <input
              required
              placeholder="crossland.edu"
              value={emailDomain}
              onChange={(e) => setEmailDomain(e.target.value.toLowerCase())}
              className="flex-1 px-3 py-2 text-sm bg-transparent dark:text-white focus:outline-none"
            />
          </div>
        </div>

        {/* Logo URL */}
        <div>
          <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">
            Logo URL (optional)
          </label>
          <input
            placeholder="https://..."
            value={logoUrl}
            onChange={(e) => setLogoUrl(e.target.value)}
            className="w-full border border-slate-300 dark:border-slate-600 rounded-md px-3 py-2 text-sm bg-white dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>

        {/* Brand color picker */}
        <div>
          <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">
            Brand color
          </label>
          <div className="flex flex-wrap gap-2 mb-3">
            {TAILWIND_COLORS.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => setBrandColor(color)}
                className={`w-7 h-7 rounded-full border-2 transition-transform ${
                  brandColor === color
                    ? "border-slate-800 dark:border-white scale-110"
                    : "border-transparent"
                }`}
                style={{ backgroundColor: COLOR_HEX[color]?.["500"] }}
                title={color}
              />
            ))}
          </div>
          <div className="flex gap-2">
            {TAILWIND_BRIGHTNESSES.map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBrandBrightness(b)}
                className={`px-2 py-0.5 rounded text-xs font-mono border transition-colors ${
                  brandBrightness === b
                    ? "border-slate-700 bg-slate-100 dark:bg-slate-700 dark:border-slate-400 font-bold"
                    : "border-slate-300 dark:border-slate-600 text-slate-500"
                }`}
              >
                {b}
              </button>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-full border border-slate-200"
              style={{ backgroundColor: previewColor }}
            />
            <span className="text-sm text-slate-500">
              {brandColor}-{brandBrightness}
            </span>
          </div>
        </div>

        {/* Login schemes */}
        <div>
          <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">
            Login methods
          </label>
          <div className="space-y-2">
            {LOGIN_SCHEMES.map((scheme) => (
              <label key={scheme.value} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={loginSchemes.includes(scheme.value)}
                  onChange={() => toggleScheme(scheme.value)}
                  className="w-4 h-4 rounded"
                />
                <span className="text-sm text-slate-700 dark:text-slate-200">
                  {scheme.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Admin secret */}
        <div>
          <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">
            Admin secret
          </label>
          <input
            required
            type="password"
            placeholder="ADMIN_SECRET"
            value={adminSecret}
            onChange={(e) => setAdminSecret(e.target.value)}
            className="w-full border border-slate-300 dark:border-slate-600 rounded-md px-3 py-2 text-sm bg-white dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>

        <button
          type="submit"
          disabled={status.type === "loading"}
          className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-medium py-2 rounded-md text-sm disabled:opacity-50 transition-colors"
        >
          {status.type === "loading" ? "Creating…" : "Create Organization"}
        </button>
      </form>
    </main>
  );
}
