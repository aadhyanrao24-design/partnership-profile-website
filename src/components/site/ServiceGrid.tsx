import { services } from "@/lib/company";

import { serviceIcons } from "./serviceIcons";

export function ServiceGrid({ limit }: { limit?: number }) {
  const list = limit ? services.slice(0, limit) : services;
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {list.map((s, i) => {
        const Icon = serviceIcons[i % serviceIcons.length] ?? serviceIcons[0]!;
        return (
          <article
            key={s.title}
            className="border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex h-12 w-12 items-center justify-center bg-primary text-white">
              <Icon className="h-6 w-6" strokeWidth={1.7} />
            </div>
            <h3 className="mt-5 font-display text-lg font-bold leading-snug">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
          </article>
        );
      })}
    </div>
  );
}
