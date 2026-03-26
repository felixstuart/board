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

  const tabStyles = {
    inactive:
      "font-bold hover:bg-slate-100 rounded-lg p-4 dark:hover:bg-slate-700 dark:text-white bg-slate-50 flex flex-nowrap items-center space-x-4 dark:bg-slate-600",
    active: `font-bold rounded-lg p-4 text-white flex flex-nowrap items-center space-x-4 ${dynamicStyles.background}`,
  };

  return (
    <ul className="space-y-2">
      <Link
        className={tab !== 0 ? tabStyles.inactive : tabStyles.active}
        onClick={() => setActive(0)}
        href="/app"
      >
        <li>Home</li>
      </Link>
      <Link
        className={tab !== 1 ? tabStyles.inactive : tabStyles.active}
        onClick={() => setActive(1)}
        href="/app/explore"
      >
        <li>Explore</li>
      </Link>
      <Link
        className={tab !== 2 ? tabStyles.inactive : tabStyles.active}
        onClick={() => setActive(2)}
        href="/app/search"
      >
        <li>Search</li>
      </Link>
      {(role === "teacher" || role === "admin") && (
        <Link
          className={tab !== 3 ? tabStyles.inactive : tabStyles.active}
          onClick={() => setActive(3)}
          href="/app/moderate"
        >
          <li>Moderate</li>
        </Link>
      )}
      {role === "admin" && (
        <Link
          className={tab !== 4 ? tabStyles.inactive : tabStyles.active}
          onClick={() => setActive(4)}
          href="/app/management"
        >
          <li>Settings</li>
        </Link>
      )}
    </ul>
  );
};
