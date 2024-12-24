"use client";
import { DynamicStyle } from "@/dynamicstyleservice";
import * as Progress from "@radix-ui/react-progress";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function ProgressBar({
  progress,
  theme,
}: {
  progress: number;
  theme: DynamicStyle;
}) {
  const pathname = usePathname();

  if(pathname.indexOf("invite") > -1) {
    progress = 90;
  }
  return (
    <Progress.Root
      className="relative overflow-hidden bg-slate-200 rounded-full w-full h-7"
      style={{
        // Fix overflow clipping in Safari
        // https://gist.github.com/domske/b66047671c780a238b51c51ffde8d3a0
        transform: "translateZ(0)",
      }}
      value={progress}
    >
      <Progress.Indicator
        className={`w-full h-full transition-transform duration-700 ease-in-out ${theme.background}`}
        style={{ transform: `translateX(-${100 - progress}%)` }}
      />
    </Progress.Root>
  );
}
