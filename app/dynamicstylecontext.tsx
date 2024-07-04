"use client";
import { DynamicStyle } from "@/dynamicstyleservice";
import { createContext, useEffect, useState } from "react";

// create the context
export const DynamicStyleContext = createContext({});

export default function DynamicStyleProvider({
  children,
  value,
}: {
  children: React.ReactNode;
  value: DynamicStyle;
}) {
  // create the dynamic style
  const [theme, setTheme] = useState({
    background: "bg-indigo-500",
    text: "text-indigo-500",
  } as DynamicStyle);

  useEffect(() => {
    setTheme(value);
  }, [value]);

  return (
    <DynamicStyleContext.Provider value={theme}>
      {children}
    </DynamicStyleContext.Provider>
  );
}
