import type { ReactNode } from "react";

import { Eyebrow } from "./Eyebrow";

/** Dark brown-to-black band at the top of each inner page. */
export function PageHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <section className="brand-backdrop text-white">
      <div className="mx-auto max-w-7xl px-5 py-20 md:py-28">
        <Eyebrow dark>{eyebrow}</Eyebrow>
        <h1 className="mt-6 max-w-4xl font-display text-4xl font-extrabold leading-[1.08] tracking-tight md:text-6xl">
          {title}
        </h1>
        {children && (
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/70 md:text-xl">
            {children}
          </p>
        )}
      </div>
    </section>
  );
}
