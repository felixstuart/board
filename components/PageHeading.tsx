import React from "react";

/**
 * The masthead used at the top of every section inside the app — a mono
 * section marker over an Archivo display line, sitting on a hard rule.
 */
export default function PageHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
}) {
  return (
    <div className="border-b border-chalk/20 px-6 py-8">
      <p className="font-marginalia text-[0.6875rem] uppercase tracking-[0.22em] text-chalk/55">
        {eyebrow}
      </p>
      <h1 className="mt-4 font-display text-[2.5rem] font-black leading-[0.95] tracking-[-0.035em] text-chalk">
        {title}
      </h1>
      {subtitle && (
        <p className="measure mt-3 font-plex text-[0.95rem] leading-[1.55] text-chalk/65">
          {subtitle}
        </p>
      )}
    </div>
  );
}
