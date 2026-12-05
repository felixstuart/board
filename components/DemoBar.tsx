import { DEMO_MODE } from "@/lib/session";

const ROLES = [
  { role: "student", label: "Student" },
  { role: "teacher", label: "Teacher" },
  { role: "admin", label: "Admin" },
] as const;

// Floating bar shown only on demo deployments: explains the sandbox and lets
// the visitor switch between the seeded student, teacher and admin.
export default function DemoBar({ role }: { role?: string }) {
  if (!DEMO_MODE) return null;
  return (
    <div className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap border border-chalk/20 bg-manila/95 px-4 py-2.5 font-marginalia text-[0.6875rem] uppercase tracking-[0.16em] text-chalk shadow-lg backdrop-blur">
      <span className="h-2 w-2 bg-ditto" />
      <span title="Only you can see this copy of the school. It is deleted after 24 hours.">
        Your private demo school
      </span>
      <span className="text-chalk/30">/</span>
      <span className="text-chalk/70">View as</span>
      {ROLES.map(({ role: r, label }) => (
        <form key={r} action="/api/demo/persona" method="post">
          <input type="hidden" name="role" value={r} />
          <button
            type="submit"
            aria-pressed={role === r}
            className={
              role === r
                ? "bg-ditto px-2 py-1 text-manila"
                : "px-2 py-1 transition-colors hover:text-ditto"
            }
          >
            {label}
          </button>
        </form>
      ))}
      <span className="text-chalk/30">/</span>
      {/* A plain <a>: a prefetched <Link> would run the logout route. */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- logout is an API route; a prefetched <Link> would run it */}
      <a href="/api/auth/logout" className="text-chalk/70 transition-colors hover:text-ditto">
        Leave
      </a>
    </div>
  );
}
