import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";

import { ContactButtons } from "@/components/site/ContactButtons";
import { Logo } from "@/components/site/Logo";
import { ServiceGrid } from "@/components/site/ServiceGrid";
import { company } from "@/lib/company";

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
  component: Home,
});

function Home() {
  return (
    <>
      <section className="brand-backdrop relative overflow-hidden border-b border-border/70">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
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
              <Link
                to="/services"
                className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                What we do
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium transition-colors hover:bg-secondary"
              >
                Visit our office <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <ContactButtons className="mt-4" />
          </div>

          <aside className="self-end rounded-2xl border border-border bg-card p-7 shadow-sm">
            <Logo className="mb-6 h-16 w-auto" />
            <dl className="space-y-4 text-sm">
              {[
                ["Firm", company.legalName],
                ["Established", company.established],
                ["Structure", "Partnership firm, three partners"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                    {k}
                  </dt>
                  <dd className="mt-1 font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-accent">Services</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
              What Adron Realty does
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
          >
            All services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10">
          <ServiceGrid limit={4} />
        </div>
      </section>

      <section className="border-t border-border/70 bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 py-14">
          <h2 className="max-w-xl font-display text-2xl font-semibold tracking-tight md:text-3xl">
            Talk to the Adron Realty team about your project.
          </h2>
          <Link
            to="/contact"
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary transition-opacity hover:opacity-90"
          >
            Contact us
          </Link>
        </div>
      </section>
    </>
  );
}
