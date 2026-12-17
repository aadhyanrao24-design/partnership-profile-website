import { MessageCircle } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { services, whatsappUrl } from "@/lib/company";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s-]{7,15}$/, "Enter a valid phone number"),
  email: z.union([z.literal(""), z.string().trim().email("Enter a valid email").max(255)]),
  interest: z.string().max(100),
  message: z.string().trim().min(5, "Please tell us a little about your enquiry").max(1000),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

const selectClass =
  "flex h-9 w-full rounded-md border border-input bg-card px-3 py-1 text-base shadow-sm focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring md:text-sm";

/**
 * There is no backend yet, so submitting opens WhatsApp to the business number with the
 * enquiry already written out. Swap `onSubmit` for a server function to store enquiries instead.
 */
export function InquiryForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Errors;
        next[key] ??= issue.message;
      }
      setErrors(next);
      setSent(false);
      return;
    }
    setErrors({});
    const v = parsed.data;
    const text = [
      "New enquiry from the Adron Realty website",
      `Name: ${v.name}`,
      `Phone: ${v.phone}`,
      v.email && `Email: ${v.email}`,
      v.interest && `Interested in: ${v.interest}`,
      `Message: ${v.message}`,
    ]
      .filter(Boolean)
      .join("\n");
    const url = whatsappUrl(text);
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
      setSent(true);
    }
  }

  const field = (id: keyof Errors, label: string, input: React.ReactNode) => (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {input}
      {errors[id] && (
        <p role="alert" className="text-sm text-[oklch(0.72_0.19_25)]">
          {errors[id]}
        </p>
      )}
    </div>
  );

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-border bg-card p-7"
    >
      <div>
        <h2 className="font-display text-2xl font-semibold">Send an enquiry</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Tell us about your project and we will get back to you.
        </p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {field(
          "name",
          "Name",
          <Input id="name" name="name" autoComplete="name" placeholder="Your name" />,
        )}
        {field(
          "phone",
          "Phone",
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98xxx xxxxx"
          />,
        )}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {field(
          "email",
          "Email (optional)",
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
          />,
        )}
        {field(
          "interest",
          "I am interested in",
          <select id="interest" name="interest" className={selectClass} defaultValue="">
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s.title} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Something else">Something else</option>
          </select>,
        )}
      </div>
      {field(
        "message",
        "Message",
        <Textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Tell us about your property or project"
        />,
      )}
      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
      >
        <MessageCircle className="h-4 w-4" /> Send enquiry on WhatsApp
      </button>
      <p className="text-xs text-muted-foreground">
        {sent
          ? "WhatsApp should have opened with your enquiry. Press send there to deliver it."
          : "This opens WhatsApp with your enquiry filled in, ready to send."}
      </p>
    </form>
  );
}
