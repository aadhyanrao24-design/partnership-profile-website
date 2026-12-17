import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";

import { ContactButtons } from "@/components/site/ContactButtons";
import { PageHeading } from "@/components/site/PageHeading";
import { company } from "@/lib/company";

const title = "Contact | Adron Realty";
const description =
  "Contact Adron Realty: office at 801, Accord Classic, Station Road, Goregaon (East), Mumbai 400063. Call or WhatsApp the firm.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <PageHeading eyebrow="Contact" title="Visit or reach the Adron Realty office.">
        For development, redevelopment, land or advisory enquiries, get in touch with the firm.
      </PageHeading>
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2">
        <div className="space-y-6 rounded-2xl border border-border bg-card p-7">
          <div className="flex gap-4">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-accent" />
            <address className="not-italic leading-relaxed">
              <p className="font-medium">{company.legalName}</p>
              {company.address.lines.map((l) => (
                <p key={l} className="text-muted-foreground">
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
          {company.email && (
            <div className="flex gap-4">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <a href={`mailto:${company.email}`} className="hover:underline">
                {company.email}
              </a>
            </div>
          )}
        </div>
        <div>
          <h2 className="font-display text-2xl font-semibold">Call or message us</h2>
          <p className="mt-2 text-muted-foreground">
            The quickest way to reach the firm is by phone or WhatsApp.
          </p>
          <ContactButtons className="mt-6" />
        </div>
      </section>
    </>
  );
}
