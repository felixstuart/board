"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import { type DynamicStyle } from "@/dynamicstyleservice";
import { usePathname } from "next/navigation";

export const Tabs = ({
  role,
  dynamicStyles,
}: {
  role: String;
  dynamicStyles: DynamicStyle;
}) => {
  const path = usePathname();

  const [tab, setActive] = React.useState(() => {
    const strippedPath = path.split("/app")[1];
    switch (strippedPath) {
      case "":
        return 0;
      case "/explore":
        return 1;
      case "/search":
        return 2;
      case "/clubs":
        return 3;
      case "/moderate":
        return 4;
      case "/management":
        return 5;
      default:
        return null;
    }
  });

  const handleClick = (tabNum: number) => {
    setActive(tabNum);
  };
  const tabStyles = {
    inactive:
      "font-bold hover:bg-slate-100 rounded-lg p-4 dark:hover:bg-slate-700 dark:text-white bg-slate-50 flex flex-nowrap items-center space-x-4 dark:bg-slate-600",
    active: `font-bold rounded-lg p-4 text-white flex flex-nowrap items-center space-x-4 ${dynamicStyles.background}`,
  };

  useEffect(() => {
    const strippedPath = path.split("/app")[1];
    console.log(strippedPath);
    switch (strippedPath) {
      case "":
        setActive(0);
        break;
      case "/explore":
        setActive(1);
        break;
      case "/search":
        setActive(2);
        break;
      case "/clubs":
        setActive(3);
        break;
      case "/moderate":
        setActive(4);
        break;
      case "/management":
        setActive(5);
        break;
      default:
        setActive(null);
    }
  }, [path]);

  return (
    <ul className="space-y-2">
      <Link
        className={`${tab != 0 ? tabStyles.inactive : tabStyles.active}`}
        onClick={(e) => handleClick(0)}
        href="/app"
      >
        <li>Home</li>
      </Link>
      <Link
        className={`${tab != 1 ? tabStyles.inactive : tabStyles.active}`}
        onClick={(e) => handleClick(1)}
        href="/app"
      >
        <li>Explore</li>
      </Link>
      <Link
        className={`${tab != 2 ? tabStyles.inactive : tabStyles.active}`}
        onClick={(e) => handleClick(2)}
        href="/app/search"
      >
        <li>Search</li>
      </Link>
      <Link
        className={`${tab != 3 ? tabStyles.inactive : tabStyles.active}`}
        onClick={(e) => handleClick(3)}
        href="/app/clubs"
      >
        <li>Clubs</li>
      </Link>
      {/* optional tabs */}
      {role === "teacher" || role === "admin" ? (
        <>
          <Link
            className={`${tab != 4 ? tabStyles.inactive : tabStyles.active}`}
            onClick={(e) => handleClick(4)}
            href="/app/"
          >
            {/* <Search className="h-8 w-8" /> */}
            <li>Moderate</li>
          </Link>
        </>
      ) : null}
      {role === "admin" ? (
        <Link
          className={`${tab != 5 ? tabStyles.inactive : tabStyles.active}`}
          onClick={(e) => handleClick(5)}
          href="/app/"
        >
          {/* <Search className="h-8 w-8" /> */}
          <li>Management</li>
        </Link>
      ) : null}
    </ul>
  );
};
