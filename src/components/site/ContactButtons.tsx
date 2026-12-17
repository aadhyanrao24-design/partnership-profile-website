import { MessageCircle, Phone } from "lucide-react";

import { company, contactLinks } from "@/lib/company";

const green = "bg-[oklch(0.62_0.17_150)]";

export function ContactButtons({ className = "" }: { className?: string }) {
  if (!contactLinks.tel) return null;
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a
        href={contactLinks.tel}
        className="inline-flex items-center gap-2 bg-accent px-6 py-3.5 text-sm font-bold text-accent-foreground shadow-sm transition-opacity hover:opacity-90"
      >
        <Phone className="h-4 w-4" /> Call {company.phone}
      </a>
      <a
        href={contactLinks.whatsapp}
        target="_blank"
        rel="noreferrer"
        className={`inline-flex items-center gap-2 ${green} px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-opacity hover:opacity-90`}
      >
        <MessageCircle className="h-4 w-4" /> WhatsApp us
      </a>
    </div>
  );
}

/** Floating Call and WhatsApp pills, fixed to the bottom-right of every page. */
export function FloatingContact() {
  if (!contactLinks.tel) return null;
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <a
        href={contactLinks.tel}
        className="inline-flex items-center gap-2 rounded-full border border-accent bg-[oklch(0.15_0.008_60)] px-5 py-3 text-sm font-bold text-white shadow-lg transition-opacity hover:opacity-90"
      >
        <Phone className="h-4 w-4 text-accent" /> Call us
      </a>
      <a
        href={contactLinks.whatsapp}
        target="_blank"
        rel="noreferrer"
        className={`inline-flex items-center gap-2 rounded-full ${green} px-5 py-3 text-sm font-bold text-white shadow-lg transition-opacity hover:opacity-90`}
      >
        <MessageCircle className="h-4 w-4" /> WhatsApp
      </a>
    </div>
  );
}
