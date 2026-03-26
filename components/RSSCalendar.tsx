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

const cardClass =
  "rounded-xl border border-slate-200 dark:border-slate-600 p-4 space-y-3";
const headerClass =
  "text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide";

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
        <h2 className={headerClass}>Upcoming Events</h2>
        <p className="text-sm text-slate-400 dark:text-slate-500">
          No calendar configured.
        </p>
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
        <h2 className={headerClass}>Upcoming Events</h2>
        <p className="text-sm text-slate-400 dark:text-slate-500">
          No upcoming events.
        </p>
      </div>
    );
  }

  return (
    <div className={cardClass}>
      <h2 className={headerClass}>Upcoming Events</h2>
      <ul className="space-y-2">
        {upcoming.map((event, i) => (
          <li key={i} className="flex items-start gap-3">
            {event.date && (
              <div className="flex-shrink-0 text-center min-w-[2.5rem]">
                <div className="text-xs text-slate-400 dark:text-slate-500 uppercase">
                  {event.date.toLocaleDateString("en-US", { month: "short" })}
                </div>
                <div className={`text-lg font-bold leading-tight ${accentText}`}>
                  {event.date.getDate()}
                </div>
              </div>
            )}
            <div className="pt-0.5">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200 leading-snug">
                {event.title}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
