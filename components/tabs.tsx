"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import { type DynamicStyle } from "@/dynamicstyleservice";
import { usePathname } from "next/navigation";

export const Tabs = ({
  role,
  dynamicStyles,
}: {
  role: string;
  dynamicStyles: DynamicStyle;
}) => {
  const path = usePathname();

  const getTab = (p: string) => {
    const stripped = p.split("/app")[1] ?? "";
    if (stripped === "") return 0;
    if (stripped.startsWith("/explore")) return 1;
    if (stripped.startsWith("/search")) return 2;
    if (stripped.startsWith("/moderate")) return 3;
    if (stripped.startsWith("/management")) return 4;
    return null;
  };

  const [tab, setActive] = React.useState(() => getTab(path));

  useEffect(() => {
    setActive(getTab(path));
  }, [path]);

  const base =
    "flex flex-nowrap items-center gap-3 px-4 py-3 font-marginalia text-[0.75rem] uppercase tracking-[0.16em] transition-colors";
  const tabStyles = {
    inactive: `${base} text-chalk/65 hover:bg-chalk/5 hover:text-chalk`,
    // The organization's own brand colour marks the current section.
    active: `${base} text-white ${dynamicStyles.background}`,
  };

  const items = [
    { label: "Home", href: "/app", index: 0, show: true },
    { label: "Explore", href: "/app/explore", index: 1, show: true },
    { label: "Search", href: "/app/search", index: 2, show: true },
    {
      label: "Moderate",
      href: "/app/moderate",
      index: 3,
      show: role === "teacher" || role === "admin",
    },
    {
      label: "Settings",
      href: "/app/management",
      index: 4,
      show: role === "admin",
    },
  ];

  return (
    <ul className="border-t border-chalk/20">
      {items
        .filter((item) => item.show)
        .map((item) => (
          <li key={item.href} className="border-b border-chalk/15">
            <Link
              className={
                tab !== item.index ? tabStyles.inactive : tabStyles.active
              }
              onClick={() => setActive(item.index)}
              href={item.href}
            >
              <span className="tabular-nums opacity-45">
                {String(item.index + 1).padStart(2, "0")}
              </span>
              {item.label}
            </Link>
          </li>
        ))}
    </ul>
  );
};
