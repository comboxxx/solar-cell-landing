import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
}) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-2xl ${alignClass}`}>
      {eyebrow ? (
        <div className="mb-2 inline-flex items-center rounded-full border border-sky-100 bg-white/60 px-3 py-1 text-xs font-semibold tracking-wide text-sky-700 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-sky-200">
          {eyebrow}
        </div>
      ) : null}
      <h2 className="text-pretty text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-pretty text-base leading-7 text-slate-600 dark:text-slate-300">
          {description}
        </p>
      ) : null}
    </div>
  );
}

