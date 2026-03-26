import Link from "next/link";

export default function NoOrgPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 text-center space-y-4">
      <h1 className="text-3xl font-bold text-slate-700 dark:text-slate-100">
        Your school isn&apos;t on Board yet
      </h1>
      <p className="text-slate-500 dark:text-slate-400 max-w-sm">
        We couldn&apos;t find an organization matching your email domain. If you
        think this is a mistake, contact your school administrator.
      </p>
      <Link
        href="/api/auth/logout"
        className="mt-4 px-4 py-2 rounded-full bg-indigo-500 text-white text-sm hover:bg-indigo-600 transition-colors"
      >
        Sign out
      </Link>
    </main>
  );
}
