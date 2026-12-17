import { ArrowUpRight, Facebook, Instagram, Twitter, type LucideIcon } from "lucide-react";

import { company } from "@/lib/company";

const items: { key: keyof typeof company.social; label: string; Icon: LucideIcon }[] = [
  { key: "facebook", label: "Facebook", Icon: Facebook },
  { key: "instagram", label: "Instagram", Icon: Instagram },
  { key: "twitter", label: "X (Twitter)", Icon: Twitter },
];

/** "@handle" or "host/path" shown under the platform name. */
function display(url: string) {
  try {
    const u = new URL(url);
    const last = u.pathname.split("/").filter(Boolean).pop();
    return last ? `@${last.replace(/^@/, "")}` : u.host;
  } catch {
    return url;
  }
}

/** Square icon buttons for the footer. A platform without a link yet is dimmed and inert. */
export function SocialIcons({ className = "" }: { className?: string }) {
  const base = "flex h-11 w-11 items-center justify-center border border-white/25 text-white";
  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {items.map(({ key, label, Icon }) => {
        const href = company.social[key];
        return (
          <li key={key}>
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Adron Realty on ${label}`}
                className={`${base} transition-colors hover:border-accent hover:text-accent`}
              >
                <Icon className="h-5 w-5" />
              </a>
            ) : (
              <span
                aria-label={`${label} link coming soon`}
                title={`${label}: coming soon`}
                className={`${base} cursor-default opacity-40`}
              >
                <Icon className="h-5 w-5" />
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Card listing each platform as a row, for the contact page. */
export function SocialList() {
  return (
    <div className="border border-border bg-card shadow-sm">
      <h3 className="border-b border-border px-6 py-4 font-display text-lg font-bold">
        Follow Adron Realty
      </h3>
      <ul className="divide-y divide-border">
        {items.map(({ key, label, Icon }) => {
          const href = company.social[key];
          const inner = (
            <>
              <Icon className="h-6 w-6 shrink-0 text-primary" />
              <span className="flex-1">
                <span className="block font-display font-bold">{label}</span>
                <span className="block text-sm text-muted-foreground">
                  {href ? display(href) : "Link coming soon"}
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
            </>
          );
          return (
            <li key={key}>
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 px-6 py-4 transition-colors hover:bg-secondary"
                >
                  {inner}
                </a>
              ) : (
                <div className="flex items-center gap-4 px-6 py-4 opacity-60">{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
