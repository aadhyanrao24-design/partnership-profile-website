import { Facebook, Instagram, Twitter, type LucideIcon } from "lucide-react";

import { company } from "@/lib/company";

const items: { key: keyof typeof company.social; label: string; Icon: LucideIcon }[] = [
  { key: "instagram", label: "Instagram", Icon: Instagram },
  { key: "twitter", label: "Twitter", Icon: Twitter },
  { key: "facebook", label: "Facebook", Icon: Facebook },
];

const base =
  "flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card transition-colors";

/** Round icon buttons. A platform without a link yet shows dimmed and is not clickable. */
export function SocialLinks({ className = "" }: { className?: string }) {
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
                className={`${base} hover:border-accent hover:text-accent`}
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
