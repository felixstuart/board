import { prisma } from "@/utils";

interface CalendarEvent {
  title: string;
  date: Date | null;
  description?: string;
}

async function fetchEvents(feedUrl: string): Promise<CalendarEvent[]> {
  try {
    const res = await fetch(feedUrl, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const text = await res.text();

    // Try RSS/Atom first
    const rssItems = parseRSS(text);
    if (rssItems.length > 0) return rssItems;

    // Fallback to iCal
    return parseICal(text);
  } catch {
    return [];
  }
}

function parseRSS(xml: string): CalendarEvent[] {
  const items: CalendarEvent[] = [];
  const itemRegex = /<item[^>]*>([\s\S]*?)<\/item>/gi;
  let match;
  while ((match = itemRegex.exec(xml)) !== null) {
    const block = match[1];
    const title = extractTag(block, "title");
    const pubDate = extractTag(block, "pubDate");
    const description = extractTag(block, "description");
    if (title) {
      items.push({
        title: stripCDATA(title),
        date: pubDate ? new Date(pubDate) : null,
        description: description ? stripCDATA(description) : undefined,
      });
    }
  }
  return items;
}

function parseICal(text: string): CalendarEvent[] {
  const events: CalendarEvent[] = [];
  const eventBlocks = text.split("BEGIN:VEVENT");
  for (let i = 1; i < eventBlocks.length; i++) {
    const block = eventBlocks[i];
    const summary = extractICalProp(block, "SUMMARY");
    const dtstart = extractICalProp(block, "DTSTART");
    if (summary) {
      events.push({
        title: summary,
        date: dtstart ? parseICalDate(dtstart) : null,
      });
    }
  }
  return events;
}

function extractTag(xml: string, tag: string): string | null {
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i");
  const m = re.exec(xml);
  return m ? m[1].trim() : null;
}

function stripCDATA(s: string): string {
  return s.replace(/^<!\[CDATA\[/, "").replace(/\]\]>$/, "").trim();
}

function extractICalProp(block: string, prop: string): string | null {
  const re = new RegExp(`^${prop}[;:][^\r\n]*`, "m");
  const m = re.exec(block);
  if (!m) return null;
  return m[0].replace(/^[^:]+:/, "").trim();
}

function parseICalDate(s: string): Date | null {
  // e.g. 20260324T090000Z or 20260324
  const clean = s.replace(/[TZ]/g, "");
  if (clean.length >= 8) {
    const y = parseInt(clean.slice(0, 4));
    const mo = parseInt(clean.slice(4, 6)) - 1;
    const d = parseInt(clean.slice(6, 8));
    return new Date(y, mo, d);
  }
  return null;
}

const cardClass = "border border-chalk/25 bg-manila-deep/50 p-5 space-y-4";
const headerClass =
  "font-marginalia text-[0.6875rem] uppercase tracking-[0.2em] text-chalk/75 border-b border-chalk/20 pb-3";
const emptyClass = "font-plex text-[0.9rem] text-chalk/70";

export default async function RSSCalendar({ orgId }: { orgId?: string }) {
  if (!orgId) return null;

  const org = await prisma.organization.findFirst({
    where: { auth0Id: orgId },
    select: { calendarFeedUrl: true, brandColor: true, brandBrightness: true },
  });

  const accentText = `text-${org?.brandColor ?? "indigo"}-${org?.brandBrightness ?? "500"}`;

  if (!org?.calendarFeedUrl) {
    return (
      <div className={cardClass}>
        <h2 className={headerClass}>Upcoming</h2>
        <p className={emptyClass}>No calendar feed configured.</p>
      </div>
    );
  }

  const now = new Date();
  const allEvents = await fetchEvents(org.calendarFeedUrl);
  const upcoming = allEvents
    .filter((e) => !e.date || e.date >= now)
    .sort((a, b) => {
      if (!a.date) return 1;
      if (!b.date) return -1;
      return a.date.getTime() - b.date.getTime();
    })
    .slice(0, 5);

  if (upcoming.length === 0) {
    return (
      <div className={cardClass}>
        <h2 className={headerClass}>Upcoming</h2>
        <p className={emptyClass}>Nothing on the calendar.</p>
      </div>
    );
  }

  return (
    <div className={cardClass}>
      <h2 className={headerClass}>Upcoming</h2>
      <ul>
        {upcoming.map((event, i) => (
          <li
            key={i}
            className="flex items-start gap-4 border-b border-chalk/15 py-3 last:border-b-0 last:pb-0"
          >
            {event.date && (
              <div className="min-w-[2.5rem] flex-shrink-0 text-center">
                <div className="font-marginalia text-[0.625rem] uppercase tracking-[0.14em] text-chalk/70">
                  {event.date.toLocaleDateString("en-US", { month: "short" })}
                </div>
                <div
                  className={`font-display text-xl font-black leading-tight tabular-nums ${accentText}`}
                >
                  {event.date.getDate()}
                </div>
              </div>
            )}
            <p className="pt-0.5 font-plex text-[0.9rem] leading-snug text-chalk/85">
              {event.title}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
