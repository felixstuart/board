"use client";

// Dates and greetings depend on the reader's time zone, which the server
// doesn't know. Render a UTC version first so server and browser HTML match,
// then switch to the reader's local time once the page is running.

import { useEffect, useState } from "react";

const DATE: Intl.DateTimeFormatOptions = { month: "short", day: "numeric", year: "numeric" };

export function LocalDate({ value }: { value: Date | string }) {
  const date = new Date(value);
  const [text, setText] = useState(() => date.toLocaleDateString("en-US", { ...DATE, timeZone: "UTC" }));
  useEffect(() => {
    setText(date.toLocaleDateString("en-US", DATE));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- reformat only when the timestamp changes
  }, [date.getTime()]);
  return <time dateTime={date.toISOString()}>{text}</time>;
}

function partOfDay(hours: number) {
  return hours < 12 ? "Morning" : hours <= 18 ? "Afternoon" : "Evening";
}

/** "Morning", "Afternoon" or "Evening" in the reader's time zone. */
export function LocalGreeting() {
  const [text, setText] = useState(() => partOfDay(new Date().getUTCHours()));
  useEffect(() => setText(partOfDay(new Date().getHours())), []);
  return <>{text}</>;
}
