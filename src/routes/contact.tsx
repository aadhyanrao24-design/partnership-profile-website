import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { Eyebrow } from "@/components/site/Eyebrow";
import { InquiryForm } from "@/components/site/InquiryForm";
import { PageHeading } from "@/components/site/PageHeading";
import { SocialList } from "@/components/site/SocialLinks";
import { company, contactLinks } from "@/lib/company";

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

function QuickCard({
  href,
  icon,
  label,
  value,
  external = false,
  tone = "bg-primary",
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  value: string;
  external?: boolean;
  tone?: string;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="group relative block border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
    >
      <ArrowUpRight className="absolute right-5 top-5 h-4 w-4 text-muted-foreground" />
      <div className={`flex h-12 w-12 items-center justify-center text-white ${tone}`}>{icon}</div>
      <p className="mt-5 text-xs font-bold uppercase tracking-widest text-primary">{label}</p>
      <p className="mt-1 font-display text-lg font-extrabold leading-snug">{value}</p>
    </a>
  );
}

function Contact() {
  return (
    <>
      <PageHeading eyebrow="Contact Adron Realty" title="Start a real estate conversation">
        Tell us about your land, building or redevelopment plan. The partners will help you identify
        the right next step.
      </PageHeading>

      <section className="mx-auto grid max-w-7xl items-start gap-12 px-5 py-20 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <Eyebrow>Direct enquiries</Eyebrow>
          <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
            Reach our team directly
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
            For faster assistance, call or message us on WhatsApp with the property location and
            what you are looking to do.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {contactLinks.whatsapp && (
              <QuickCard
                href={contactLinks.whatsapp}
                external
                icon={<MessageCircle className="h-6 w-6" />}
                label="WhatsApp"
                value={`+91 ${company.phone}`}
              />
            )}
            {company.email ? (
              <QuickCard
                href={`mailto:${company.email}`}
                icon={<Mail className="h-6 w-6" />}
                label="Email"
                value={company.email}
                tone="bg-brand-blue"
              />
            ) : (
              <QuickCard
                href={company.address.mapUrl}
                external
                icon={<MapPin className="h-6 w-6" />}
                label="Visit"
                value="Goregaon (East), Mumbai"
                tone="bg-brand-blue"
              />
            )}
          </div>

          <div className="mt-8">
            <SocialList />
          </div>

          {contactLinks.tel && (
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={contactLinks.tel}
                className="inline-flex items-center gap-3 border border-border bg-card px-5 py-4 font-display font-bold shadow-sm transition-shadow hover:shadow-md"
              >
                <Phone className="h-5 w-5 text-primary" /> +91 {company.phone}
              </a>
            </div>
          )}
        </div>

        <InquiryForm />
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20">
        <Eyebrow>Our office</Eyebrow>
        <div className="mt-6 grid overflow-hidden border border-border bg-card shadow-sm md:grid-cols-[1.5fr_1fr]">
          <div className="relative border-b-4 border-primary md:border-b-0 md:border-r-4">
            <iframe
              title="Adron Realty office location on Google Maps"
              src={company.mapEmbedUrl}
              className="h-[320px] w-full md:h-full md:min-h-[400px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className="flex flex-col justify-center p-8">
            <div className="flex gap-4">
              <MapPin className="mt-1 h-6 w-6 shrink-0 text-primary" />
              <div>
                <h3 className="font-display text-xl font-extrabold uppercase tracking-wide">
                  Head office
                </h3>
                <address className="mt-3 not-italic leading-relaxed text-muted-foreground">
                  {company.address.lines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
                <a
                  href={company.address.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wide text-primary"
                >
                  Open in maps <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {contactLinks.tel && (
        <section className="border-t border-border bg-card">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-5 py-10">
            <div className="flex items-center gap-5">
              <Phone className="h-8 w-8 text-primary" />
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  Office contact
                </p>
                <a
                  href={contactLinks.tel}
                  className="font-display text-2xl font-extrabold md:text-3xl"
                >
                  {company.phone}
                </a>
              </div>
            </div>
            <a
              href={company.address.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-display font-bold text-primary"
            >
              Get directions <ArrowUpRight className="h-5 w-5" />
            </a>
          </div>
        </section>
      )}
    </>
  );
}
