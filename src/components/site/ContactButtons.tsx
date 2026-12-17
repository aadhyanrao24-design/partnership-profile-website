import { MessageCircle, Phone } from "lucide-react";

import { company, contactLinks } from "@/lib/company";

export function ContactButtons({ className = "" }: { className?: string }) {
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

export function MobileContactBar() {
  if (!contactLinks.tel) return null;
  return (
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
  );
}
