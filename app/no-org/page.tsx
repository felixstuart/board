import Link from "next/link";

export default function NoOrgPage() {
  return (
    <main className="flex min-h-screen flex-col justify-center bg-manila px-6 font-plex text-chalk antialiased md:px-10">
      <div className="mx-auto w-full max-w-[1100px]">
        <div className="grid grid-cols-12 gap-x-6">
          <p className="col-span-12 mb-6 font-marginalia text-[0.6875rem] uppercase tracking-[0.22em] text-ditto lg:col-span-2 lg:mb-0">
            § No school found
          </p>
          <div className="col-span-12 lg:col-span-8">
            <h1 className="font-display text-[clamp(2rem,5vw,3.6rem)] font-black leading-[0.95] tracking-[-0.04em] text-chalk">
              Your school isn&apos;t
              <br />
              on Board yet.
            </h1>
            <p className="measure mt-8 font-plex text-[1.05rem] leading-[1.6] text-chalk/80">
              Nothing on Board matches the domain on your email address. Board
              only admits people through a school that has already been set up,
              so there is no feed for you to land in yet. Your administrator can
              create one — or check the domain, if you think it should already
              be there.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- logout is an API route; a prefetched <Link> would run it */}
              <a
                href="/api/auth/logout"
                className="bg-chalk px-7 py-3.5 font-marginalia text-[0.6875rem] uppercase tracking-[0.18em] text-manila transition-colors hover:bg-ditto"
              >
                Sign out
              </a>
              <Link
                href="/onboard"
                className="border-b-2 border-chalk/30 pb-1 font-marginalia text-[0.6875rem] uppercase tracking-[0.18em] text-chalk transition-colors hover:border-ditto hover:text-ditto"
              >
                Set up a school
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
