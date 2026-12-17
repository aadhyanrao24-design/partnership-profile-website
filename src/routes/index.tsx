import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { ContactButtons } from "@/components/site/ContactButtons";
import { Eyebrow } from "@/components/site/Eyebrow";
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
      <section className="brand-backdrop text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:py-28 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <Eyebrow dark>Goregaon East, Mumbai</Eyebrow>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">
              Building, redeveloping and advising on Mumbai real estate.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/70">
              {company.legalName} is a partnership firm working across development, redevelopment,
              land and property transactions, and advisory for developers and investors.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/services"
                className="bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90"
              >
                What we do
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 border border-white/30 px-7 py-3.5 text-sm font-bold transition-colors hover:bg-white/10"
              >
                Visit our office <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <ContactButtons className="mt-4" />
          </div>

          <aside className="self-end border border-white/15 bg-white/5 p-8">
            <Logo className="mb-6 h-20 w-20 object-cover" />
            <dl className="space-y-4 text-sm">
              {[
                ["Firm", company.legalName],
                ["Established", company.established],
                ["Structure", "Partnership firm, three partners"],
                ["Office", "Goregaon (East), Mumbai"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs font-bold uppercase tracking-widest text-accent">{k}</dt>
                  <dd className="mt-1 font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Services</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight md:text-5xl">
              What Adron Realty does
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 font-display font-bold text-primary"
          >
            All services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10">
          <ServiceGrid limit={4} />
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-5 py-14">
          <h2 className="max-w-xl font-display text-2xl font-extrabold tracking-tight md:text-3xl">
            Talk to the Adron Realty team about your project.
          </h2>
          <Link
            to="/contact"
            className="bg-white px-7 py-3.5 text-sm font-bold text-primary transition-opacity hover:opacity-90"
          >
            Contact us
          </Link>
        </div>
      </section>
    </>
  );
}
