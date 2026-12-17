import type { ReactNode } from "react";

/** Small uppercase label with a leading rule. `dark` is for use on the dark bands. */
export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p
      className={`flex items-center gap-4 text-xs font-bold uppercase tracking-[0.3em] ${
        dark ? "text-accent" : "text-primary"
      }`}
    >
      <span className={`h-px w-10 ${dark ? "bg-accent" : "bg-primary"}`} />
      {children}
    </p>
  );
}
