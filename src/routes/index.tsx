import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Building2,
  Handshake,
  Landmark,
  LineChart,
  MapPin,
  Megaphone,
  MessageCircle,
  Phone,
  Mail,
  Ruler,
  Layers,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { company, contactLinks, partners, services } from "@/lib/company";

const title = "Adron Realty | Real estate development & advisory, Mumbai";
const description =
  "Adron Realty is a Mumbai partnership firm working in real estate development, redevelopment, SRA and cluster projects, land and property dealings, and advisory. Office in Goregaon East.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Index,
});

const icons: LucideIcon[] = [
  Building2,
  Ruler,
  Handshake,
  Landmark,
  Layers,
  LineChart,
  Megaphone,
  Building2,
];

function Logo({ className = "" }: { className?: string }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  // The image can fail before hydration, so onError never fires; check on mount too.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);
  if (failed) {
    return (
      <span className={`font-display text-xl font-semibold tracking-wide ${className}`}>
        ADRON REALTY
      </span>
    );
  }
  return (
    <img
      ref={ref}
      src={company.logoUrl}
      alt="Adron Realty logo"
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

function ContactButtons({ className = "" }: { className?: string }) {
  if (!contactLinks.tel) return null;
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a
        href={contactLinks.tel}
        className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-sm transition-opacity hover:opacity-90"
      >
        <Phone className="h-4 w-4" /> Call {company.phone}
      </a>
      <a
        href={contactLinks.whatsapp}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-[oklch(0.62_0.17_150)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
      >
        <MessageCircle className="h-4 w-4" /> WhatsApp us
      </a>
    </div>
  );
}

function Index() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <a href="#top" aria-label="Adron Realty home">
            <Logo className="h-10 w-auto" />
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
            <a className="hover:text-foreground" href="#about">
              About
            </a>
            <a className="hover:text-foreground" href="#services">
              Services
            </a>
            <a className="hover:text-foreground" href="#partners">
              Partners
            </a>
            <a className="hover:text-foreground" href="#contact">
              Contact
            </a>
          </nav>
          <a
            href="#contact"
            className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Get in touch
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border/70">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.5]"
            style={{
              backgroundImage:
                "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
              maskImage: "linear-gradient(to bottom, black 30%, transparent 95%)",
            }}
          />
          <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[1.4fr_1fr] md:py-28">
            <div>
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium uppercase tracking-widest text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-accent" /> Goregaon East, Mumbai
              </p>
              <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">
                Building, redeveloping and advising on Mumbai real estate.
              </h1>
              <p className="mt-6 max-w-xl text-lg text-muted-foreground">
                {company.legalName} is a partnership firm working across development, redevelopment,
                land and property transactions, and advisory for developers and investors.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#services"
                  className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  What we do
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium transition-colors hover:bg-secondary"
                >
                  Visit our office <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
              <ContactButtons className="mt-4" />
            </div>

            <aside className="self-end rounded-2xl border border-border bg-card p-7 shadow-sm">
              <Logo className="mb-6 h-16 w-auto" />
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                    Firm
                  </dt>
                  <dd className="mt-1 font-medium">{company.legalName}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                    Established
                  </dt>
                  <dd className="mt-1 font-medium">{company.established}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                    Structure
                  </dt>
                  <dd className="mt-1 font-medium">Partnership firm, three partners</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-20 mx-auto max-w-6xl px-5 py-20">
          <div className="grid gap-10 md:grid-cols-[1fr_1.6fr]">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-accent">About</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
                A partnership built around Mumbai property.
              </h2>
            </div>
            <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>
                Adron Realty was formed in December 2026 by three working partners to take on real
                estate development, construction, marketing and sales, and the redevelopment of
                residential, commercial and industrial properties.
              </p>
              <p>
                The firm works with structures common to Mumbai projects, including SRA and cluster
                redevelopment, joint development and development agreements, and transactions in TDR
                and FSI, and it advises developers and investors on land, funding and sales.
              </p>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="scroll-mt-20 border-y border-border/70 bg-secondary/60">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <p className="text-xs font-medium uppercase tracking-widest text-accent">Services</p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight md:text-4xl">
              What Adron Realty does
            </h2>
            <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
              {services.map((s, i) => {
                const Icon = icons[i % icons.length] ?? Building2;
                return (
                  <article
                    key={s.title}
                    className="bg-card p-6 transition-colors hover:bg-background"
                  >
                    <Icon className="h-6 w-6 text-accent" strokeWidth={1.6} />
                    <h3 className="mt-5 font-display text-lg font-semibold leading-snug">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Partners */}
        <section id="partners" className="scroll-mt-20 mx-auto max-w-6xl px-5 py-20">
          <p className="text-xs font-medium uppercase tracking-widest text-accent">Partners</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
            The people behind the firm
          </h2>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {partners.map((p) => (
              <li key={p.name} className="rounded-2xl border border-border bg-card p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary font-display text-lg font-semibold text-primary-foreground">
                  {p.name
                    .split(" ")
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold">{p.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.role}, Adron Realty</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-20 bg-primary text-primary-foreground">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest opacity-70">Contact</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
                Visit or reach the Adron Realty office.
              </h2>
              <p className="mt-4 max-w-md opacity-80">
                For development, redevelopment, land or advisory enquiries, get in touch with the
                firm at its Goregaon East office.
              </p>
            </div>
            <div className="space-y-6 rounded-2xl bg-primary-foreground/10 p-7">
              <div className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0" />
                <address className="not-italic leading-relaxed">
                  <p className="font-medium">{company.legalName}</p>
                  {company.address.lines.map((l) => (
                    <p key={l} className="opacity-85">
                      {l}
                    </p>
                  ))}
                  <a
                    href={company.address.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-sm underline underline-offset-4"
                  >
                    Open in Maps <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </address>
              </div>
              <ContactButtons />
              {company.email && (
                <div className="flex gap-4">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0" />
                  <a href={`mailto:${company.email}`} className="hover:underline">
                    {company.email}
                  </a>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {contactLinks.tel && (
        <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-px border-t border-border bg-border md:hidden">
          <a
            href={contactLinks.tel}
            className="flex items-center justify-center gap-2 bg-accent py-3.5 text-sm font-semibold text-accent-foreground"
          >
            <Phone className="h-4 w-4" /> Call
          </a>
          <a
            href={contactLinks.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 bg-[oklch(0.62_0.17_150)] py-3.5 text-sm font-semibold text-white"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
        </div>
      )}

      <footer className="border-t border-border/70 pb-16 md:pb-0">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {company.legalName}. All rights reserved.
          </p>
          <p>Goregaon East, Mumbai, Maharashtra</p>
        </div>
      </footer>
    </div>
  );
}
