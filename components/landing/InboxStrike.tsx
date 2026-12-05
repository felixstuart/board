"use client";

import { useEffect, useRef, useState } from "react";

// A generic webmail inbox from one school morning. When it scrolls into view a
// pointer ticks every message, clicks the trash can, the inbox empties, and the
// single Board post that replaces all of them appears beside it.
const MESSAGES = [
  {
    from: "Mr. Strickland",
    subject: "Re: Re: FWD: Bus 14 running late Tuesday",
    preview: "See below. Please share with your homeroom.",
    time: "7:41 AM",
    unread: true,
  },
  {
    from: "Grace",
    subject: "[ALL STAFF] Picture day forms — SECOND REMINDER",
    preview: "Forms are due in the front office by Friday.",
    time: "7:38 AM",
    unread: true,
  },
  {
    from: "Cameron Frye",
    subject: "Does anyone even read these???",
    preview: "",
    time: "7:10 AM",
    unread: true,
  },
  {
    from: "Main Office",
    subject: "[ALL STAFF] Ignore my last email",
    preview: "Turns out we will be able to use the gym after all!",
    time: "6:58 AM",
    unread: false,
  },
  {
    from: "Principal Mullins",
    subject: "Half day Friday — please confirm you have read this",
    preview: "Reply to this message to confirm.",
    time: "6:45 AM",
    unread: true,
  },
  {
    from: "Greg Heffley",
    subject: "Re: Re: Re: Come to Comic Book Club today!",
    preview: "GUYS WE HAVE DONUTS!!!!",
    time: "Yesterday",
    unread: false,
  },
  {
    from: "Mr. Hand",
    subject: "[all_students] FWD: Email Culture Form",
    preview: "A message from James:",
    time: "Yesterday",
    unread: false,
  },
  {
    from: "Yearbook",
    subject: "[ALL STAFF] Yearbook deadline moved (again)",
    preview: "New date is in the attached PDF.",
    time: "Yesterday",
    unread: false,
  },
];

// Timeline, in ms from the moment the inbox is on screen.
const START = 400;
const PER_CHECK = 230;
const TO_TRASH = 380;
const CLICK = 140;
const COLLAPSE = 520;

type Point = { x: number; y: number };

function Checkbox({ checked }: { checked: boolean }) {
  return (
    <span
      className={`flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-[3px] border transition-colors duration-150 ${
        checked ? "border-ditto bg-ditto" : "border-chalk/40 bg-white"
      }`}
    >
      <svg
        viewBox="0 0 16 16"
        className={`h-3 w-3 text-white transition-opacity duration-150 ${checked ? "opacity-100" : "opacity-0"}`}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
        aria-hidden="true"
      >
        <path
          d="M3.5 8.5l3 3 6-7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function Icon({ d, className = "" }: { d: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      className={className || "h-[18px] w-[18px]"}
      aria-hidden="true"
    >
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const ICONS = {
  refresh:
    "M16.02 9.35h4.99V4.36M3 19.64v-4.99h4.99m-4.99 0 3.18 3.18a8.25 8.25 0 0 0 13.8-3.7M4.03 9.86a8.25 8.25 0 0 1 13.8-3.7l3.18 3.18",
  trash:
    "m14.74 9-.35 9m-4.78 0L9.26 9m9.97-3.21c.34.05.68.11 1.02.17m-1.02-.17L18.16 19.67A2.25 2.25 0 0 1 15.92 21.75H8.08a2.25 2.25 0 0 1-2.24-2.08L4.77 5.79m14.46 0a48.1 48.1 0 0 0-3.48-.4m-12 .56c.34-.06.68-.11 1.02-.17m0 0a48.1 48.1 0 0 1 3.48-.4m7.5 0v-.92c0-1.18-.91-2.16-2.09-2.2a51.96 51.96 0 0 0-3.32 0c-1.18.04-2.09 1.02-2.09 2.2v.92m7.5 0a48.67 48.67 0 0 0-7.5 0",
  archive:
    "m20.25 7.5-.63 10.63a2.25 2.25 0 0 1-2.24 2.12H6.62a2.25 2.25 0 0 1-2.24-2.12L3.75 7.5M10 11.25h4M3.38 7.5h17.25c.62 0 1.12-.5 1.12-1.13v-1.5c0-.62-.5-1.12-1.12-1.12H3.38c-.63 0-1.13.5-1.13 1.13v1.5c0 .62.5 1.12 1.13 1.12Z",
  more: "M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Zm0 6a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Zm0 6a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z",
  star: "M11.48 3.5a.56.56 0 0 1 1.04 0l2.13 5.11a.56.56 0 0 0 .48.35l5.52.44c.5.04.7.66.32.99l-4.2 3.6a.56.56 0 0 0-.18.56l1.28 5.39a.56.56 0 0 1-.84.61l-4.73-2.89a.56.56 0 0 0-.59 0l-4.72 2.89a.56.56 0 0 1-.84-.61l1.28-5.39a.56.56 0 0 0-.18-.56l-4.2-3.6a.56.56 0 0 1 .32-.99l5.52-.44a.56.56 0 0 0 .48-.35L11.48 3.5Z",
};

export default function InboxStrike() {
  const [checked, setChecked] = useState(0);
  const [trashPressed, setTrashPressed] = useState(false);
  const [deleted, setDeleted] = useState(false);
  const [resolved, setResolved] = useState(false);
  const [cursor, setCursor] = useState<Point | null>(null);
  const [pressing, setPressing] = useState(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const boxRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const trashRef = useRef<HTMLSpanElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  // Height of the full inbox, held after the rows are deleted so nothing jumps.
  const [listHeight, setListHeight] = useState<number | null>(null);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    // Centre of an element, relative to the inbox panel.
    const pointAt = (el: Element | null): Point | null => {
      const panel = panelRef.current;
      if (!el || !panel) return null;
      const a = el.getBoundingClientRect();
      const b = panel.getBoundingClientRect();
      return {
        x: a.left - b.left + a.width / 2,
        y: a.top - b.top + a.height / 2,
      };
    };

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, fn: () => void) => timers.push(setTimeout(fn, ms));
    const click = (ms: number) => {
      at(ms, () => setPressing(true));
      at(ms + CLICK / 2, () => setPressing(false));
    };

    const run = () => {
      if (reduced) {
        setListHeight(listRef.current?.offsetHeight ?? null);
        setChecked(MESSAGES.length);
        setDeleted(true);
        setResolved(true);
        return;
      }
      // Tick each message: move to its checkbox, press, check it.
      MESSAGES.forEach((_, i) => {
        const t = START + i * PER_CHECK;
        at(t, () => setCursor(pointAt(boxRefs.current[i])));
        click(t + PER_CHECK / 2);
        at(t + PER_CHECK / 2 + CLICK / 2, () => setChecked(i + 1));
      });
      // Then over to the trash can.
      const toTrash = START + MESSAGES.length * PER_CHECK;
      at(toTrash, () => setCursor(pointAt(trashRef.current)));
      click(toTrash + TO_TRASH);
      at(toTrash + TO_TRASH, () => setTrashPressed(true));
      at(toTrash + TO_TRASH + CLICK, () => {
        setListHeight(listRef.current?.offsetHeight ?? null);
        setTrashPressed(false);
        setDeleted(true);
      });
      at(toTrash + TO_TRASH + CLICK + COLLAPSE, () => {
        setCursor(null);
        setResolved(true);
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  const allChecked = checked === MESSAGES.length && !deleted;

  return (
    <div ref={rootRef} className="grid grid-cols-12 gap-x-6 gap-y-14">
      {/* The inbox — wider column, deliberately unbalanced against the post. */}
      <div className="col-span-12 lg:col-span-7">
        <div
          ref={panelRef}
          className="relative overflow-hidden rounded-lg border border-chalk/20 bg-white/80 shadow-[0_1px_2px_rgba(34,48,42,0.08)]"
        >
          {/* Toolbar */}
          <div className="flex items-center gap-4 border-b border-chalk/15 px-4 py-2.5 text-chalk/60">
            <Checkbox checked={allChecked} />
            <Icon d={ICONS.refresh} />
            <span
              ref={trashRef}
              className={`-m-1.5 rounded-full p-1.5 transition-colors duration-100 ${
                trashPressed
                  ? "bg-grade/15 text-grade"
                  : checked > 0 && !deleted
                    ? "text-chalk"
                    : ""
              }`}
            >
              <Icon d={ICONS.trash} />
            </span>
            <Icon d={ICONS.archive} />
            <Icon d={ICONS.more} />
            <span className="ml-auto font-plex text-[0.75rem] tabular-nums text-chalk/55">
              {deleted ? "0 of 0" : `1–${MESSAGES.length} of 1,024`}
            </span>
          </div>

          {/* Messages. Each row sits in a grid track that collapses to 0 on delete. */}
          <div
            ref={listRef}
            className="relative"
            style={listHeight ? { minHeight: listHeight } : undefined}
          >
            <ul>
              {MESSAGES.map((m, i) => {
                const isChecked = i < checked;
                return (
                  <li
                    key={m.subject}
                    className="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
                    style={{
                      gridTemplateRows: deleted ? "0fr" : "1fr",
                      opacity: deleted ? 0 : 1,
                      transitionDelay: deleted ? `${i * 35}ms` : "0ms",
                    }}
                  >
                    <div className="overflow-hidden">
                      <div
                        className={`flex items-center gap-3 border-b border-chalk/10 px-4 py-2.5 font-plex text-[0.85rem] transition-colors duration-150 ${
                          isChecked
                            ? "bg-ditto/[0.08]"
                            : m.unread
                              ? "bg-white"
                              : "bg-transparent"
                        }`}
                      >
                        <span
                          ref={(el) => {
                            boxRefs.current[i] = el;
                          }}
                        >
                          <Checkbox checked={isChecked} />
                        </span>
                        <Icon
                          d={ICONS.star}
                          className="hidden h-4 w-4 flex-shrink-0 text-chalk/30 sm:block"
                        />
                        <span
                          className={`w-24 flex-shrink-0 truncate sm:w-32 ${m.unread ? "font-semibold text-chalk" : "text-chalk/75"}`}
                        >
                          {m.from}
                        </span>
                        <span className="min-w-0 flex-1 truncate">
                          <span
                            className={
                              m.unread
                                ? "font-semibold text-chalk"
                                : "text-chalk/75"
                            }
                          >
                            {m.subject}
                          </span>
                          {m.preview.trim() && (
                            <span className="hidden text-chalk/50 sm:inline">
                              {" "}
                              — {m.preview.trim()}
                            </span>
                          )}
                        </span>
                        <span
                          className={`flex-shrink-0 text-[0.75rem] tabular-nums ${m.unread ? "font-semibold text-chalk" : "text-chalk/55"}`}
                        >
                          {m.time}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            {/* Empty inbox, shown once every row has collapsed. */}
            <div
              className={`absolute inset-0 flex flex-col items-center justify-center gap-2 text-chalk/55 transition-opacity duration-500 ${
                resolved ? "opacity-100" : "opacity-0"
              }`}
              aria-hidden={!resolved}
            >
              <Icon d={ICONS.archive} className="h-8 w-8" />
              <p className="font-plex text-[0.9rem]">Nothing in your inbox.</p>
            </div>
          </div>

          {/* Pointer that does the clicking. */}
          {cursor && (
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 h-6 w-6 drop-shadow-[0_1px_1px_rgba(0,0,0,0.35)] transition-transform ease-out"
              style={{
                transform: `translate(${cursor.x - 4}px, ${cursor.y - 3}px) scale(${pressing ? 0.85 : 1})`,
                transitionDuration: pressing ? "60ms" : "180ms",
              }}
            >
              <path
                d="M5 3l14 7.5-6.2 1.6L10 18.5z"
                fill="#22302A"
                stroke="#fff"
                strokeWidth={1.4}
                strokeLinejoin="round"
              />
            </svg>
          )}
        </div>
      </div>

      {/* The replacement. Narrower column, dropped down off the shared
          baseline so the two halves never line up. */}
      <div className="col-span-12 lg:col-span-5 lg:pt-24">
        <div
          data-resolved={resolved}
          className="resolve-card mt-7 border border-chalk/25 bg-manila-deep/60 p-6 sm:p-7"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center bg-ditto font-display text-sm font-bold text-manila">
              CH
            </span>
            <div className="leading-tight">
              <p className="font-display text-[0.95rem] font-bold text-chalk">
                Cady Heron
              </p>
              <p className="font-marginalia text-[0.6875rem] uppercase tracking-[0.16em] text-chalk/55">
                @cadyheron · Student
              </p>
            </div>
          </div>
          <p className="measure mt-5 font-plex text-[1.05rem] leading-[1.55] text-chalk">
            Opening night for the Spring Musical is tomorrow! Be there 6:30pm!
          </p>
          <div className="mt-6 flex items-center gap-4 border-t border-chalk/15 pt-4">
            <span className="font-marginalia text-[0.6875rem] uppercase tracking-[0.14em] text-ditto">
              #announcements
            </span>
            <span className="font-marginalia text-[0.6875rem] tabular-nums text-chalk/50">
              41 read · 3m
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
