import { Building2, Send } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { z } from "zod";

import { services, whatsappUrl } from "@/lib/company";

import { Eyebrow } from "./Eyebrow";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s-]{7,15}$/, "Enter a valid phone number"),
  email: z.union([z.literal(""), z.string().trim().email("Enter a valid email").max(255)]),
  location: z.string().trim().max(150),
  reach: z.enum(["Phone call", "WhatsApp"]),
  interest: z.string().min(1, "Please select a service"),
  message: z.string().trim().min(5, "Please tell us a little about your requirement").max(1000),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

const dark = "oklch(0.15 0.008 60)";
const control =
  "w-full border border-white/20 bg-transparent px-4 text-base text-white placeholder:text-white/40 focus:border-accent focus:outline-hidden";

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
      v.location && `Property / location: ${v.location}`,
      `Service: ${v.interest}`,
      `Best way to reach me: ${v.reach}`,
      `Details: ${v.message}`,
    ]
      .filter(Boolean)
      .join("\n");
    const url = whatsappUrl(text);
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
      setSent(true);
    }
  }

  const field = (id: keyof Errors, label: string, input: ReactNode, required = false) => (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">
        {label}
        {required && <span className="text-accent"> *</span>}
      </label>
      {input}
      {errors[id] && (
        <p role="alert" className="mt-1.5 text-sm text-[oklch(0.75_0.17_25)]">
          {errors[id]}
        </p>
      )}
    </div>
  );

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      style={{ backgroundColor: dark }}
      className="space-y-6 p-7 text-white shadow-2xl md:p-10"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center bg-primary">
          <Building2 className="h-7 w-7" />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-accent">Project enquiry</p>
          <h2 className="font-display text-3xl font-extrabold leading-tight md:text-4xl">
            Send an enquiry
          </h2>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {field(
          "name",
          "Name",
          <input
            id="name"
            name="name"
            autoComplete="name"
            placeholder="Your full name"
            className={`${control} h-14`}
          />,
          true,
        )}
        {field(
          "phone",
          "Phone",
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="Your contact number"
            className={`${control} h-14`}
          />,
          true,
        )}
      </div>

      {field(
        "email",
        "Email",
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com (optional)"
          className={`${control} h-14`}
        />,
      )}

      {field(
        "location",
        "Property / Location",
        <input
          id="location"
          name="location"
          placeholder="Building, society or area of the property"
          className={`${control} h-14`}
        />,
      )}

      <fieldset>
        <legend className="mb-2 text-sm font-semibold">
          Best way to reach you<span className="text-accent"> *</span>
        </legend>
        <div className="grid gap-4 sm:grid-cols-2">
          {(
            [
              ["Phone call", "We will call you back"],
              ["WhatsApp", "We will message you"],
            ] as const
          ).map(([value, hint], i) => (
            <label
              key={value}
              className="block cursor-pointer border border-white/20 px-4 py-3 has-[:checked]:border-accent has-[:checked]:bg-white/5"
            >
              <input
                type="radio"
                name="reach"
                value={value}
                defaultChecked={i === 0}
                className="sr-only"
              />
              <span className="block font-bold uppercase tracking-wide">{value}</span>
              <span className="block text-sm text-white/60">{hint}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {field(
        "interest",
        "Service interested in",
        <select
          id="interest"
          name="interest"
          defaultValue=""
          className={`${control} h-14 [&_option]:bg-[oklch(0.15_0.008_60)]`}
        >
          <option value="">Select a service</option>
          {services.map((s) => (
            <option key={s.title} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value="Something else">Something else</option>
        </select>,
        true,
      )}

      {field(
        "message",
        "Project details",
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Briefly describe the property and your requirement"
          className={`${control} py-3`}
        />,
        true,
      )}

      <div>
        <button
          type="submit"
          className="inline-flex items-center gap-3 bg-primary px-8 py-4 font-bold text-white transition-opacity hover:opacity-90"
        >
          <Send className="h-5 w-5" /> Send enquiry
        </button>
        <p className="mt-4 text-sm text-white/55">
          {sent
            ? "WhatsApp should have opened with your enquiry. Press send there to deliver it."
            : "Sending opens WhatsApp with your enquiry filled in, ready to send."}
        </p>
      </div>
    </form>
  );
}
