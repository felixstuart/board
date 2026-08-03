import { useEffect, useState, useRef } from "react";

export default function LastRefreshed({
  refreshTrigger,
}: {
  refreshTrigger: boolean;
}) {
  const [lastRefreshed, setLastRefreshed] = useState("just now");
  const timestampRef = useRef(new Date());

  // Update the timestamp when `refreshTrigger` changes
  useEffect(() => {
    if (refreshTrigger) {
      timestampRef.current = new Date(); // Update the timestamp
      setLastRefreshed("just now"); // Reset the display text
    }
  }, [refreshTrigger]);

  // Update the "time ago" display every second
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const secondsAgo = Math.floor(
        (now.getTime() - timestampRef.current.getTime()) / 1000
      );

      let displayTime;
      if (secondsAgo < 60) {
        displayTime = "just now";
      } else if (secondsAgo < 3600) {
        const minutesAgo = Math.floor(secondsAgo / 60);
        displayTime = `${minutesAgo} minute${minutesAgo !== 1 ? "s" : ""} ago`;
      } else {
        const hoursAgo = Math.floor(secondsAgo / 3600);
        displayTime = `${hoursAgo} hour${hoursAgo !== 1 ? "s" : ""} ago`;
      }

      setLastRefreshed(displayTime);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="font-marginalia text-[0.6875rem] uppercase tracking-[0.14em] text-chalk/50">
      <h1>Last refreshed {lastRefreshed}</h1>
    </div>
  );
}
