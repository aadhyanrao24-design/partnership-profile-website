import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";

import { ContactButtons } from "@/components/site/ContactButtons";
import { InquiryForm } from "@/components/site/InquiryForm";
import { PageHeading } from "@/components/site/PageHeading";
import { SocialLinks } from "@/components/site/SocialLinks";
import { company } from "@/lib/company";

const title = "Contact | Adron Realty";
const description =
  "Contact Adron Realty: office at 801, Accord Classic, Station Road, Goregaon (East), Mumbai 400063. Send an enquiry, call or WhatsApp the firm.";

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

      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-16 lg:grid-cols-[1fr_1.15fr]">
        <div className="space-y-6">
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
                  className="mt-2 inline-flex items-center gap-1 text-sm text-accent underline underline-offset-4"
                >
                  Get directions <ArrowUpRight className="h-3.5 w-3.5" />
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

          <div className="rounded-2xl border border-border bg-card p-7">
            <h2 className="font-display text-xl font-semibold">Call or message us</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              The quickest way to reach the firm is by phone or WhatsApp.
            </p>
            <ContactButtons className="mt-5" />
          </div>

          <div className="rounded-2xl border border-border bg-card p-7">
            <h2 className="font-display text-xl font-semibold">Follow Adron Realty</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Updates and projects on social media.
            </p>
            <SocialLinks className="mt-5" />
          </div>
        </div>

        <InquiryForm />
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-accent">Find us</p>
            <h2 className="mt-2 font-display text-2xl font-semibold md:text-3xl">
              Goregaon East, Mumbai
            </h2>
          </div>
          <a
            href={company.address.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-sm underline underline-offset-4"
          >
            Open in Google Maps <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <iframe
            title="Adron Realty office location on Google Maps"
            src={company.mapEmbedUrl}
            className="h-[360px] w-full md:h-[440px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>
    </>
  );
}
