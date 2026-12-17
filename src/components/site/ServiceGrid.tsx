import { services } from "@/lib/company";

import { serviceIcons } from "./serviceIcons";

export function ServiceGrid({ limit }: { limit?: number }) {
  const list = limit ? services.slice(0, limit) : services;
  return (
    <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
      {list.map((s, i) => {
        const Icon = serviceIcons[i % serviceIcons.length] ?? serviceIcons[0]!;
        return (
          <article key={s.title} className="bg-card p-6 transition-colors hover:bg-background">
            <Icon className="h-6 w-6 text-accent" strokeWidth={1.6} />
            <h3 className="mt-5 font-display text-lg font-semibold leading-snug">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
          </article>
        );
      })}
    </div>
  );
}
