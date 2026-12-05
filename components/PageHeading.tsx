import React from "react";

/**
 * The masthead used at the top of every section inside the app — an Archivo
 * display line, sitting on a hard rule.
 */
export default function PageHeading({
  title,
  subtitle,
}: {
  title: React.ReactNode;
  subtitle?: string;
}) {
  return (
    <div className="border-b border-chalk/20 px-6 py-8">
      <h1 className="font-display text-[2.5rem] font-black leading-[0.95] tracking-[-0.035em] text-chalk">
        {title}
      </h1>
      {subtitle && (
        <p className="measure mt-3 font-plex text-[0.95rem] leading-[1.55] text-chalk/80">
          {subtitle}
        </p>
      )}
    </div>
  );
}
