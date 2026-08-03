import Link from "next/link";

export default function OnboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-manila font-plex text-chalk antialiased selection:bg-ditto selection:text-manila">
      <header className="border-b border-chalk/20">
        <div className="mx-auto flex w-full max-w-[1100px] items-center justify-between px-6 py-4 md:px-10">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="h-3.5 w-3.5 bg-ditto" />
            <span className="font-display text-lg font-black uppercase tracking-[-0.02em] text-chalk">
              Board
            </span>
          </Link>
          <span className="font-marginalia text-[0.6875rem] uppercase tracking-[0.2em] text-chalk/55">
            School setup
          </span>
        </div>
      </header>
      <div className="flex-1 px-6 py-14 md:px-10 md:py-20">{children}</div>
    </div>
  );
}
