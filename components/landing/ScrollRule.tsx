"use client";

import { useEffect, useState } from "react";

/**
 * The second (and last) motion idea: the hairline under the masthead draws
 * itself in as you read, like a margin rule being ruled. No bounce, no fade.
 */
export default function ScrollRule() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? window.scrollY / scrollable : 0);
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-ditto"
      style={{
        transform: `scaleX(${progress})`,
        transition: "transform 90ms linear",
      }}
    />
  );
}
