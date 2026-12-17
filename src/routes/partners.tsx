import { createFileRoute } from "@tanstack/react-router";

import { PageHeading } from "@/components/site/PageHeading";
import { partners } from "@/lib/company";

const title = "Partners | Adron Realty";
const description = "Meet the three partners of Adron Realty, Mumbai.";

export const Route = createFileRoute("/partners")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Partners,
});

function Partners() {
  return (
    <>
      <PageHeading eyebrow="Partners" title="The people behind the firm">
        Three working partners run Adron Realty.
      </PageHeading>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <ul className="grid gap-5 md:grid-cols-3">
          {partners.map((p) => (
            <li key={p.name} className="rounded-2xl border border-border bg-card p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary font-display text-lg font-semibold text-primary-foreground">
                {p.name
                  .split(" ")
                  .map((w) => w[0])
                  .slice(0, 2)
                  .join("")}
              </div>
              <h2 className="mt-5 font-display text-xl font-semibold">{p.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{p.role}, Adron Realty</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
