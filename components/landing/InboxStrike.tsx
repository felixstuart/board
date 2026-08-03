"use client";

import { useEffect, useRef, useState } from "react";

// The signature move: eight subject lines from a real school week, struck out
// one at a time, collapsing into the single post that replaces all of them.
const SUBJECTS = [
  "Re: Re: FWD: Bus 14 running late Tuesday",
  "[ALL STAFF] Picture day forms — SECOND REMINDER",
  "Re: Re: Re: Gym closed for floor refinishing",
  "FWD: Spring musical ticket link (correct one)",
  "[ALL STAFF] Ignore my last email",
  "Half day Friday — please confirm you have read this",
  "Re: FWD: Re: Who has the projector cart",
  "[ALL STAFF] Yearbook deadline moved (again)",
];

const STAGGER_MS = 150;

export default function InboxStrike() {
  const [struck, setStruck] = useState(0);
  const [resolved, setResolved] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let timers: ReturnType<typeof setTimeout>[] = [];

    const run = () => {
      if (reduced) {
        setStruck(SUBJECTS.length);
        setResolved(true);
        return;
      }
      timers = SUBJECTS.map((_, i) =>
        setTimeout(() => setStruck(i + 1), 260 + i * STAGGER_MS)
      );
      timers.push(
        setTimeout(
          () => setResolved(true),
          260 + SUBJECTS.length * STAGGER_MS + 180
        )
      );
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div ref={rootRef} className="grid grid-cols-12 gap-x-6 gap-y-14">
      {/* The inbox — wider column, deliberately unbalanced against the post. */}
      <div className="col-span-12 lg:col-span-7">
        <p className="font-marginalia text-[0.6875rem] uppercase tracking-[0.22em] text-chalk/55">
          Monday, 7:41 a.m. — one teacher&rsquo;s inbox
        </p>
        <ul className="mt-7 border-t border-chalk/20">
          {SUBJECTS.map((subject, i) => {
            const isStruck = i < struck;
            return (
              <li
                key={subject}
                data-struck={isStruck}
                className="strike-row flex items-baseline gap-4 border-b border-chalk/15 py-[0.9rem]"
              >
                <span className="font-marginalia text-[0.6875rem] tabular-nums text-chalk/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="relative font-plex text-[0.95rem] leading-snug text-chalk sm:text-base">
                  {subject}
                  <span
                    aria-hidden="true"
                    data-struck={isStruck}
                    className="strike-rule absolute left-[-0.15em] right-[-0.15em] top-1/2 h-[2px] bg-grade"
                  />
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      {/* The replacement. Narrower column, dropped down off the shared
          baseline so the two halves never line up. */}
      <div className="col-span-12 lg:col-span-5 lg:pt-24">
        <p className="font-marginalia text-[0.6875rem] uppercase tracking-[0.22em] text-chalk/55">
          The same morning, on Board
        </p>
        <div
          data-resolved={resolved}
          className="resolve-card mt-7 border border-chalk/25 bg-manila-deep/60 p-6 sm:p-7"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center bg-ditto font-display text-sm font-bold text-manila">
              CD
            </span>
            <div className="leading-tight">
              <p className="font-display text-[0.95rem] font-bold text-chalk">
                Coach Davis
              </p>
              <p className="font-marginalia text-[0.6875rem] uppercase tracking-[0.16em] text-chalk/55">
                @cdavis · Faculty
              </p>
            </div>
          </div>
          <p className="measure mt-5 font-plex text-[1.05rem] leading-[1.55] text-chalk">
            Bus 14 is fifteen minutes out. Pickup moved to the north lot — walk
            down past the gym doors, not the front circle.
          </p>
          <div className="mt-6 flex items-center gap-4 border-t border-chalk/15 pt-4">
            <span className="font-marginalia text-[0.6875rem] uppercase tracking-[0.14em] text-ditto">
              #transportation
            </span>
            <span className="font-marginalia text-[0.6875rem] tabular-nums text-chalk/50">
              41 read · 3m
            </span>
          </div>
        </div>
        <p className="measure mt-7 font-plex text-[0.95rem] leading-[1.6] text-chalk/70">
          Eight messages, seven of them replies to replies, one of them an
          apology for the one before it. Board keeps the post and throws away
          the thread.
        </p>
      </div>
    </div>
  );
}
