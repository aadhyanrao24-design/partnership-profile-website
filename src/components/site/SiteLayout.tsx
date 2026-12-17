import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";

import { company, contactLinks, services } from "@/lib/company";

import { FloatingContact } from "./ContactButtons";
import { Logo } from "./Logo";
import { SocialIcons } from "./SocialLinks";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/partners", label: "Partners" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-30 bg-white shadow-[0_2px_12px_rgb(0_0_0/0.08)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">
          <Link
            to="/"
            aria-label="Adron Realty home"
            onClick={() => setOpen(false)}
            className="flex items-center gap-4"
          >
            <Logo className="h-14 w-14 object-cover" />
            <span className="hidden border-b-2 border-primary pb-0.5 font-display text-sm font-extrabold uppercase tracking-[0.22em] sm:block">
              <span className="text-brand-blue">Adron</span>{" "}
              <span className="text-foreground">Realty</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-8 text-[15px] lg:flex">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                className="text-muted-foreground transition-colors hover:text-foreground"
                activeProps={{
                  className:
                    "font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-[10px]",
                }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <Link
            to="/contact"
            className="hidden bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90 lg:inline-block"
          >
            Get in touch
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="p-2 lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        {open && (
          <nav className="border-t border-border bg-white px-5 py-3 lg:hidden">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: n.to === "/" }}
                className="block border-b border-border py-3 text-base text-muted-foreground last:border-0"
                activeProps={{ className: "font-semibold text-foreground" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <FloatingContact />

      <footer className="bg-[oklch(0.13_0.006_60)] text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr_1.4fr]">
          <div>
            <Logo className="h-16 w-16 object-cover" />
            <p className="mt-6 font-display text-lg font-extrabold uppercase leading-snug tracking-[0.2em] text-accent">
              {company.name}
            </p>
            <p className="mt-4 text-white/80">{company.tagline}</p>
            <ul className="mt-6 space-y-2 text-sm text-white/55">
              <li>Development and redevelopment</li>
              <li>SRA and cluster projects</li>
              <li>Land, TDR and FSI transactions</li>
              <li>Advisory and brokerage</li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm font-extrabold uppercase tracking-[0.3em]">
              Quick links
            </h2>
            <ul className="mt-6 space-y-3 text-white/70">
              {nav.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="transition-colors hover:text-accent">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm font-extrabold uppercase tracking-[0.3em]">
              Services
            </h2>
            <ul className="mt-6 space-y-3 text-white/70">
              {services.slice(0, 6).map((s) => (
                <li key={s.title}>
                  <Link to="/services" className="transition-colors hover:text-accent">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm font-extrabold uppercase tracking-[0.3em]">
              Contact
            </h2>
            <p className="mt-6 font-bold">{company.legalName}</p>
            <p className="mt-4 text-xs font-bold uppercase tracking-[0.25em] text-accent">Office</p>
            <address className="mt-1 not-italic leading-relaxed text-white/70">
              {company.address.lines.join(", ")}
            </address>
            {company.phone && (
              <p className="mt-5">
                <a href={contactLinks.tel} className="text-white/80 hover:text-accent">
                  {company.phone}
                </a>
              </p>
            )}
            {company.email && (
              <p className="mt-3">
                <a href={`mailto:${company.email}`} className="text-white/80 hover:text-accent">
                  {company.email}
                </a>
              </p>
            )}
            <SocialIcons className="mt-6" />
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {company.legalName}. All rights reserved.
            </p>
            <p>Goregaon East, Mumbai, Maharashtra</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
