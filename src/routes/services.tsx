import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHeading } from "@/components/site/PageHeading";
import { ServiceGrid } from "@/components/site/ServiceGrid";

const title = "Services | Adron Realty";
const description =
  "Adron Realty services: development and construction, redevelopment, SRA and cluster projects, JDA and JV structures, land dealings, TDR and FSI, advisory, sales and funding facilitation.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <>
      <PageHeading eyebrow="Services" title="What Adron Realty does">
        From development and redevelopment to land, development rights and advisory.
      </PageHeading>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <ServiceGrid />
        <p className="mt-10 text-muted-foreground">
          Have a project in mind?{" "}
          <Link to="/contact" className="font-medium text-foreground underline underline-offset-4">
            Contact the firm
          </Link>
          .
        </p>
      </section>
    </>
  );
}
