import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHeading } from "@/components/site/PageHeading";
import { company } from "@/lib/company";

const title = "About | Adron Realty";
const description =
  "About Adron Realty, a Mumbai partnership firm formed in December 2026 for real estate development, redevelopment and advisory.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHeading eyebrow="About" title="A partnership built around Mumbai property.">
        {company.legalName}, based in Goregaon East.
      </PageHeading>
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.6fr_1fr]">
        <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
          <p>
            Adron Realty was formed in December 2026 by three working partners to take on real
            estate development, construction, marketing and sales, and the redevelopment of
            residential, commercial and industrial properties.
          </p>
          <p>
            The firm works with structures common to Mumbai projects, including SRA and cluster
            redevelopment, joint development and development agreements, and transactions in TDR and
            FSI. It also advises developers and investors on land, funding and sales.
          </p>
          <p>
            <Link
              to="/services"
              className="font-medium text-foreground underline underline-offset-4"
            >
              See our services
            </Link>{" "}
            or{" "}
            <Link
              to="/contact"
              className="font-medium text-foreground underline underline-offset-4"
            >
              get in touch
            </Link>
            .
          </p>
        </div>
        <dl className="h-fit space-y-5 rounded-2xl border border-border bg-card p-7 text-sm">
          {[
            ["Firm", company.legalName],
            ["Established", company.established],
            ["Structure", "Partnership firm, three partners"],
            ["Office", "Goregaon East, Mumbai"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                {k}
              </dt>
              <dd className="mt-1 font-medium">{v}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
