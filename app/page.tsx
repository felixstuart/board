import Link from "next/link";
import CtaLink from "@/components/landing/CtaLink";
import InboxStrike from "@/components/landing/InboxStrike";
import ScrollRule from "@/components/landing/ScrollRule";
import HeroFeed from "@/components/landing/HeroFeed";
import SchoolCards from "@/components/landing/SchoolCards";
import LandingEditor from "@/components/landing/LandingEditor";

export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-manila font-plex text-chalk antialiased selection:bg-ditto selection:text-manila">
      {/* ── Masthead ─────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 border-b border-chalk/20 bg-manila/95 backdrop-blur-[2px]">
        <ScrollRule />
        <div className="mx-auto flex w-full max-w-[1240px] items-center justify-between px-6 py-4 md:px-10">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="h-3.5 w-3.5 bg-ditto" />
            <span className="font-display text-lg font-black uppercase tracking-[-0.02em] text-chalk">
              Board
            </span>
          </Link>
          <nav className="flex items-center gap-6 font-marginalia text-[0.6875rem] uppercase tracking-[0.18em]">
            <CtaLink
              href="/api/auth/login"
              className="text-chalk/65 transition-colors hover:text-ditto"
            >
              Log in
            </CtaLink>
            <CtaLink
              href="/onboard"
              demoLabel="Try the demo"
              className="bg-ditto px-4 py-2 text-manila"
            >
              Set up a school
            </CtaLink>
          </nav>
        </div>
      </header>

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative border-b border-chalk/20">
        <div className="mx-auto w-full max-w-[1240px] px-6 md:px-10">
          <div className="grid grid-cols-12 items-start gap-x-6">
            <div className="col-span-12 pb-14 pt-20 md:pt-28 lg:col-span-7 lg:pb-32">
              <h1 className="mt-8 font-display text-[clamp(3.25rem,10.5vw,9.5rem)] font-black leading-[0.85] tracking-[-0.045em] text-chalk">
                Stop
                <br />
                sending
                <br />
                <span className="text-ditto">all-school</span>
                <br />
                emails.
              </h1>
              <p className="measure mt-10 font-plex text-[1.15rem] leading-[1.55] text-chalk/85">
                Board handles everything from club announcements to game
                cancellations. Finally, no one needs to wake up to 1,000 emails.
              </p>
              <div className="mt-11 flex flex-wrap items-center gap-x-8 gap-y-4">
                <CtaLink
                  href="/onboard"
                  demoLabel="Try the live demo"
                  className="bg-ditto px-7 py-4 font-marginalia text-[0.75rem] uppercase tracking-[0.18em] text-manila"
                >
                  Set up your school
                </CtaLink>
                <CtaLink
                  href="/api/auth/login"
                  className="border-b-2 border-chalk/30 pb-1 font-marginalia text-[0.75rem] uppercase tracking-[0.18em] text-chalk transition-colors hover:border-ditto hover:text-ditto"
                >
                  Log in with school email
                </CtaLink>
              </div>
            </div>
            <div className="col-span-12 min-w-0 pb-16 lg:col-span-5 lg:pb-0 lg:pt-28">
              <HeroFeed />
            </div>
          </div>
        </div>
      </section>

      {/* ── The strikethrough ────────────────────────────────────── */}
      <section
        id="inbox"
        className="scroll-mt-20 border-b border-chalk/20 py-24 md:py-32"
      >
        <div className="mx-auto w-full max-w-[1240px] px-6 md:px-10">
          <div className="grid grid-cols-12 gap-x-6">
            <h2 className="col-span-12 font-display text-[clamp(2rem,4.6vw,3.4rem)] font-black leading-[0.95] tracking-[-0.035em] text-chalk lg:col-span-9">
              Email is <span className="text-ditto">dead.</span>
            </h2>
            <p className="measure col-span-12 mt-8 font-plex text-[1.15rem] leading-[1.55] text-chalk/85 lg:col-span-7">
              Boring, that is. Who wants to hear about the upcoming bake sale
              after hearing they have a new password reset? Board takes the fun
              stuff so inboxes stay &ldquo;focused&rdquo;. Sorry, email.
            </p>
          </div>
          <div className="mt-16">
            <InboxStrike />
          </div>
        </div>
      </section>

      {/* ── Every school, its own feed ────────────────────────────── */}
      <section
        id="schools"
        className="relative scroll-mt-20 overflow-hidden bg-chalk py-28 md:py-36"
      >
        {/* A single letterform, cropped by the left edge of the canvas. */}
        <span
          aria-hidden="true"
          className="outline-word pointer-events-none absolute -left-[0.19em] top-1/2 hidden -translate-y-1/2 select-none font-display text-[clamp(18rem,42vw,36rem)] font-black leading-none tracking-[-0.05em] md:block"
        >
          B
        </span>

        <div className="relative mx-auto w-full max-w-[1240px] px-6 md:px-10">
          <div className="grid grid-cols-12 gap-x-6">
            <h2 className="col-span-12 font-display text-[clamp(2rem,4.6vw,3.4rem)] font-black leading-[0.95] tracking-[-0.035em] text-manila lg:col-span-9">
              Your school. <span className="whitespace-nowrap bg-ditto px-[0.15em] text-manila [box-decoration-break:clone]">Only yours.</span>
            </h2>
            <p className="measure col-span-12 mt-8 font-plex text-[1.15rem] leading-[1.55] text-manila/80 lg:col-span-7">
              Placeholder: one or two sentences on hashtags, photos, and every
              school seeing only its own posts.
            </p>
          </div>
          <div className="mt-16">
            <SchoolCards />
          </div>
        </div>
      </section>

      {/* ── Close ────────────────────────────────────────────────────── */}
      <section className="py-28 md:py-40">
        <div className="mx-auto w-full max-w-[1240px] px-6 md:px-10">
          <div className="grid grid-cols-12 gap-x-6">
            <div className="col-span-12 lg:col-span-9 lg:col-start-3">
              <h2 className="font-display text-[clamp(2.6rem,8vw,7rem)] font-black leading-[0.88] tracking-[-0.045em] text-chalk">
                Get your school
                <br />
                on the{" "}
                <span className="inline-flex items-baseline gap-[0.12em] whitespace-nowrap uppercase tracking-[-0.02em]">
                  <span aria-hidden="true" className="inline-block h-[0.55em] w-[0.55em] bg-ditto" />
                  Board.
                </span>
              </h2>
              <p className="measure mt-9 font-plex text-[1.1rem] leading-[1.6] text-chalk/80">
               This is the easy part. Grab your school&rsquo;s color, email, and name, and you&rsquo;ll be up and running in minutes. No need to wait for IT. 
              </p>
              <div className="mt-11 flex flex-wrap items-center gap-x-8 gap-y-4">
                <CtaLink
                  href="/onboard"
                  demoLabel="Try the live demo"
                  className="bg-ditto px-8 py-4 font-marginalia text-[0.75rem] uppercase tracking-[0.18em] text-manila"
                >
                  Set up your school
                </CtaLink>
                <CtaLink
                  href="/api/auth/login"
                  className="border-b-2 border-chalk/30 pb-1 font-marginalia text-[0.75rem] uppercase tracking-[0.18em] text-chalk transition-colors hover:border-ditto hover:text-ditto"
                >
                  Log in
                </CtaLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────────── */}
      <footer className="border-t-2 border-chalk">
        <div className="mx-auto flex w-full max-w-[1240px] flex-wrap items-center justify-between gap-y-4 px-6 py-8 md:px-10">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="h-3.5 w-3.5 bg-ditto" />
            <span className="font-display text-lg font-black uppercase tracking-[-0.02em] text-chalk">
              Board
            </span>
          </Link>
          <nav className="flex items-center gap-6 font-marginalia text-[0.6875rem] uppercase tracking-[0.18em] text-chalk/60">
            <CtaLink
              href="/onboard"
              demoLabel="Try the demo"
              className="transition-colors hover:text-ditto"
            >
              Set up
            </CtaLink>
            <CtaLink
              href="/api/auth/login"
              className="transition-colors hover:text-ditto"
            >
              Log in
            </CtaLink>
            <span className="tabular-nums">MMXXVI</span>
          </nav>
        </div>
      </footer>
      {process.env.NODE_ENV === "development" && <LandingEditor />}
    </main>
  );
}
