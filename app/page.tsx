import Link from "next/link";
import InboxStrike from "@/components/landing/InboxStrike";
import ScrollRule from "@/components/landing/ScrollRule";

const INDEX = [
  {
    title: "One school, one database boundary",
    body: "Posts, replies, profiles and the follow graph are all scoped to your school's organization at the query layer — not by a filter in the interface that a clever URL can walk around.",
  },
  {
    title: "The login is the school email",
    body: "Auth0 reads the domain on the address a teacher already types every morning and drops them into the right school. No invite codes, no second password, no ticket to the district help desk.",
  },
  {
    title: "A timeline somebody chose",
    body: "Students follow the teachers, coaches and clubs they actually need. Posts arrive newest first. Nothing is boosted, buried or reordered because it did well with other people.",
  },
  {
    title: "Pictures go in the post, not the attachment",
    body: "Drag an image into the compose box and it uploads straight to S3 on a pre-signed URL. The mural photo appears in the feed at full size instead of bouncing off a 10 MB mail limit.",
  },
  {
    title: "Hashtags keep the thread in one place",
    body: "#earlydismissal collects every early-dismissal post from every teacher onto one page. That is the entire feature. It quietly replaces about forty messages a term.",
  },
];

const RUNS_ON = [
  "Next.js 14, App Router",
  "PostgreSQL through Prisma",
  "Auth0 Organizations",
  "S3 pre-signed uploads",
  "Per-tenant brand colour",
];

const WILL_NOT = [
  "No advertising",
  "No ranked or recommended feed",
  "No private messages between students",
  "No read receipts on people, only on posts",
  "No account for anyone outside the school",
];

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
            <a
              href="#inbox"
              className="hidden text-chalk/65 transition-colors hover:text-ditto sm:inline"
            >
              The problem
            </a>
            <a
              href="#index"
              className="hidden text-chalk/65 transition-colors hover:text-ditto sm:inline"
            >
              What it does
            </a>
            <Link
              href="/api/auth/login"
              className="text-chalk/65 transition-colors hover:text-ditto"
            >
              Log in
            </Link>
            <Link
              href="/onboard"
              className="bg-ditto px-4 py-2 text-manila transition-colors hover:bg-chalk"
            >
              Set up a school
            </Link>
          </nav>
        </div>
      </header>

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative border-b border-chalk/20">
        <div className="mx-auto w-full max-w-[1240px] px-6 md:px-10">
          <div className="grid grid-cols-12 items-start gap-x-6">
            <div className="col-span-12 pb-16 pt-20 md:pt-28 lg:col-span-7 lg:pb-32">
              <p className="font-marginalia text-[0.6875rem] uppercase tracking-[0.24em] text-ditto">
                § A multi-tenant social feed for schools
              </p>
              <h1 className="mt-8 font-display text-[clamp(3.25rem,10.5vw,9.5rem)] font-black leading-[0.85] tracking-[-0.045em] text-chalk">
                Stop
                <br />
                sending
                <br />
                <span className="text-ditto">all-staff</span>
                <br />
                email.
              </h1>
              <p className="measure mt-10 font-plex text-[1.15rem] leading-[1.55] text-chalk/85">
                Board gives a school one feed. A teacher posts the half-day
                notice once, four hundred students see it once, and nobody has
                to search an inbox for the bus schedule at 7:41 in the morning.
              </p>
              <div className="mt-11 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Link
                  href="/onboard"
                  className="bg-chalk px-7 py-4 font-marginalia text-[0.75rem] uppercase tracking-[0.18em] text-manila transition-colors hover:bg-ditto"
                >
                  Set up your school
                </Link>
                <Link
                  href="/api/auth/login"
                  className="border-b-2 border-chalk/30 pb-1 font-marginalia text-[0.75rem] uppercase tracking-[0.18em] text-chalk transition-colors hover:border-ditto hover:text-ditto"
                >
                  Log in with school email
                </Link>
              </div>
            </div>

            {/* Pinned notice — rotated off the grid and bled 3.5rem past the
                right edge of the viewport at every width. */}
            <div className="col-span-12 pb-20 lg:col-span-5 lg:pb-32 lg:pt-32">
              <div className="hero-pin border border-chalk/30 bg-manila-deep/70 shadow-[6px_6px_0_0_rgba(34,48,42,0.16)]">
                {/* Extra right padding so the 4rem bleed eats margin, not words. */}
                <div className="flex items-center justify-between border-b border-chalk/25 px-6 py-3 lg:pr-28">
                  <span className="font-marginalia text-[0.6875rem] uppercase tracking-[0.2em] text-chalk/60">
                    Pinned
                  </span>
                  <span className="font-marginalia text-[0.6875rem] uppercase tracking-[0.2em] text-chalk/60">
                    Westfield High
                  </span>
                </div>
                <div className="px-6 py-7 lg:pr-28">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center bg-ditto font-display text-sm font-bold text-manila">
                      MR
                    </span>
                    <div className="leading-tight">
                      <p className="font-display text-[0.95rem] font-bold text-chalk">
                        Ms. Rivera
                      </p>
                      <p className="font-marginalia text-[0.6875rem] uppercase tracking-[0.16em] text-chalk/55">
                        @mrivera · Faculty
                      </p>
                    </div>
                  </div>
                  <p className="mt-5 font-plex text-[1.05rem] leading-[1.55] text-chalk">
                    Period 4 essays are graded. The rubric is pinned in{" "}
                    <span className="whitespace-nowrap text-ditto">
                      #ap-lang
                    </span>
                    . Come argue
                    with me about the B+ during office hours, not over email.
                  </p>
                  <div className="mt-6 flex items-center gap-4 border-t border-chalk/15 pt-4">
                    <span className="font-marginalia text-[0.6875rem] uppercase tracking-[0.14em] text-ditto">
                      #ap-lang
                    </span>
                    <span className="font-marginalia text-[0.6875rem] tabular-nums text-chalk/50">
                      62 read · 9m
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── §01 The strikethrough ────────────────────────────────────── */}
      <section
        id="inbox"
        className="scroll-mt-20 border-b border-chalk/20 py-24 md:py-32"
      >
        <div className="mx-auto w-full max-w-[1240px] px-6 md:px-10">
          <div className="grid grid-cols-12 gap-x-6">
            <p className="col-span-12 font-marginalia text-[0.6875rem] uppercase tracking-[0.24em] text-ditto lg:col-span-2">
              § 01
            </p>
            <h2 className="col-span-12 font-display text-[clamp(2rem,4.6vw,3.4rem)] font-black leading-[0.95] tracking-[-0.035em] text-chalk lg:col-span-9">
              A school sends the same notice nine times and calls it
              communication.
            </h2>
          </div>
          <div className="mt-16">
            <InboxStrike />
          </div>
        </div>
      </section>

      {/* ── §02 The index ────────────────────────────────────────────── */}
      <section
        id="index"
        className="scroll-mt-20 border-b border-chalk/20 py-24 md:py-32"
      >
        <div className="mx-auto w-full max-w-[1240px] px-6 md:px-10">
          <div className="grid grid-cols-12 gap-x-6">
            <p className="col-span-12 font-marginalia text-[0.6875rem] uppercase tracking-[0.24em] text-ditto lg:col-span-2">
              § 02
            </p>
            <h2 className="col-span-12 font-display text-[clamp(2rem,4.6vw,3.4rem)] font-black leading-[0.95] tracking-[-0.035em] text-chalk lg:col-span-9">
              What it does, in order of how often it matters.
            </h2>
          </div>

          {/* An index, not a card row: hanging numerals, hard rules, and each
              row stepped further into the page than the one above it. */}
          <ol className="mt-16 border-t-2 border-chalk">
            {INDEX.map((item, i) => (
              <li
                key={item.title}
                className="border-b border-chalk/25 py-9"
                style={{ paddingLeft: `calc(${i} * 1.75rem)` }}
              >
                <div className="grid grid-cols-12 gap-x-6 gap-y-4">
                  <span className="col-span-12 font-marginalia text-[0.6875rem] tabular-nums uppercase tracking-[0.2em] text-chalk/45 lg:col-span-2">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="col-span-12 font-display text-[1.5rem] font-bold leading-[1.1] tracking-[-0.02em] text-chalk sm:text-[1.85rem] lg:col-span-4">
                    {item.title}
                  </h3>
                  <p className="measure col-span-12 font-plex text-[1.02rem] leading-[1.6] text-chalk/80 lg:col-span-6">
                    {item.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── §03 The chalkboard band ──────────────────────────────────── */}
      <section className="relative overflow-hidden bg-chalk py-28 md:py-36">
        {/* A single letterform, cropped by the left edge of the canvas —
            it sits in the gutter, never under the copy. */}
        <span
          aria-hidden="true"
          className="outline-word pointer-events-none absolute -left-[0.19em] top-1/2 hidden -translate-y-1/2 select-none font-display text-[clamp(18rem,42vw,36rem)] font-black leading-none tracking-[-0.05em] md:block"
        >
          B
        </span>

        <div className="relative mx-auto w-full max-w-[1240px] px-6 md:px-10">
          <div className="grid grid-cols-12 gap-x-6">
            <p className="col-span-12 font-marginalia text-[0.6875rem] uppercase tracking-[0.24em] text-ditto-tint lg:col-span-2">
              § 03
            </p>
            <div className="col-span-12 lg:col-span-8 lg:col-start-4">
              <h2 className="font-display text-[clamp(2.1rem,5.4vw,4.2rem)] font-black leading-[0.92] tracking-[-0.04em] text-manila">
                Westfield cannot read
                <br />
                Lincoln&rsquo;s posts.
              </h2>
              <p className="measure mt-9 font-plex text-[1.1rem] leading-[1.6] text-manila/80">
                Board is one deployment serving many schools. Every read is
                bounded by the organization on the session before it reaches
                Postgres, so two schools share the same servers and never share
                a single row. Admins get their own subdomain, their own brand
                colour, and no route into anyone else&rsquo;s building.
              </p>
              <div className="mt-11 flex flex-wrap gap-3">
                {[
                  "westfield.board",
                  "lincoln.board",
                  "st-marys.board",
                  "kingsway.board",
                ].map((tenant) => (
                  <span
                    key={tenant}
                    className="border border-ditto-tint/40 px-4 py-2 font-marginalia text-[0.6875rem] uppercase tracking-[0.16em] text-ditto-tint"
                  >
                    {tenant}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── §04 Colophon ─────────────────────────────────────────────── */}
      <section className="border-b border-chalk/20 py-24 md:py-32">
        <div className="mx-auto w-full max-w-[1240px] px-6 md:px-10">
          <div className="grid grid-cols-12 gap-x-6 gap-y-14">
            <p className="col-span-12 font-marginalia text-[0.6875rem] uppercase tracking-[0.24em] text-ditto lg:col-span-2">
              § 04
            </p>
            <div className="col-span-12 sm:col-span-6 lg:col-span-4">
              <h3 className="border-b-2 border-chalk pb-3 font-marginalia text-[0.6875rem] uppercase tracking-[0.2em] text-chalk">
                What it runs on
              </h3>
              <ul>
                {RUNS_ON.map((line) => (
                  <li
                    key={line}
                    className="border-b border-chalk/20 py-3.5 font-plex text-[1rem] text-chalk/85"
                  >
                    {line}
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-12 sm:col-span-6 lg:col-span-4 lg:col-start-9">
              <h3 className="border-b-2 border-chalk pb-3 font-marginalia text-[0.6875rem] uppercase tracking-[0.2em] text-chalk">
                What it will not do
              </h3>
              <ul>
                {WILL_NOT.map((line) => (
                  <li
                    key={line}
                    className="border-b border-chalk/20 py-3.5 font-plex text-[1rem] text-chalk/85"
                  >
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Close ────────────────────────────────────────────────────── */}
      <section className="py-28 md:py-40">
        <div className="mx-auto w-full max-w-[1240px] px-6 md:px-10">
          <div className="grid grid-cols-12 gap-x-6">
            <div className="col-span-12 lg:col-span-9 lg:col-start-3">
              <h2 className="font-display text-[clamp(2.6rem,8vw,7rem)] font-black leading-[0.88] tracking-[-0.045em] text-chalk">
                Put your school
                <br />
                on the board.
              </h2>
              <p className="measure mt-9 font-plex text-[1.1rem] leading-[1.6] text-chalk/80">
                Setup is a domain, a colour and one admin account. Give it
                fifteen minutes on a Tuesday and send one last all-staff email
                about it.
              </p>
              <div className="mt-11 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Link
                  href="/onboard"
                  className="bg-ditto px-8 py-4 font-marginalia text-[0.75rem] uppercase tracking-[0.18em] text-manila transition-colors hover:bg-chalk"
                >
                  Set up your school
                </Link>
                <Link
                  href="/api/auth/login"
                  className="border-b-2 border-chalk/30 pb-1 font-marginalia text-[0.75rem] uppercase tracking-[0.18em] text-chalk transition-colors hover:border-ditto hover:text-ditto"
                >
                  Log in
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────────── */}
      <footer className="border-t-2 border-chalk">
        <div className="mx-auto flex w-full max-w-[1240px] flex-wrap items-center justify-between gap-y-4 px-6 py-8 md:px-10">
          <div className="flex items-center gap-2.5">
            <span className="h-3 w-3 bg-ditto" />
            <span className="font-marginalia text-[0.6875rem] uppercase tracking-[0.2em] text-chalk/70">
              Board — one feed per school
            </span>
          </div>
          <nav className="flex items-center gap-6 font-marginalia text-[0.6875rem] uppercase tracking-[0.18em] text-chalk/60">
            <Link href="/onboard" className="transition-colors hover:text-ditto">
              Set up
            </Link>
            <Link
              href="/api/auth/login"
              className="transition-colors hover:text-ditto"
            >
              Log in
            </Link>
            <span className="tabular-nums">MMXXVI</span>
          </nav>
        </div>
      </footer>
    </main>
  );
}
