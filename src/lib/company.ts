// Public company details for M/S ADRON REALTY, taken from the partnership deed.
// Private deed terms (profit shares, capital, PAN numbers, personal addresses) are
// deliberately NOT included here: this file feeds a public website.

export const company = {
  name: "Adron Realty",
  legalName: "M/S ADRON REALTY",
  established: "December 2026",
  tagline: "Real estate development, redevelopment and advisory, from Mumbai.",
  // Lovable-hosted logo (see src/assets/adron-realty-logo.png.asset.json).
  logoUrl: "/__l5e/assets-v1/8cf3ea25-10f0-4580-b435-9a35972a1aa9/adron-realty-logo.png",
  address: {
    lines: [
      "801, Accord Classic, Station Road",
      "Above Anupam Stationary",
      "Goregaon (East), Mumbai 400063",
      "Maharashtra, India",
    ],
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Accord+Classic+Station+Road+Goregaon+East+Mumbai+400063",
  },
  // The business phone number is on the visiting card, which was not available when
  // this site was built. Add it here (for example "+91 98xxx xxxxx") and it will appear.
  phone: "" as string,
  email: "" as string,
} as const;

export const partners = [
  { name: "Tushar Rao", role: "Partner" },
  { name: "Jashmin Bhupatani", role: "Partner" },
  { name: "Trilok Chand Kaithwas", role: "Partner" },
] as const;

export const services = [
  {
    title: "Development & Construction",
    body: "Real estate development, construction, marketing and sales across residential, commercial and industrial projects.",
  },
  {
    title: "Redevelopment",
    body: "Redevelopment of residential, commercial and industrial properties, including SRA projects and cluster redevelopment.",
  },
  {
    title: "Development Structures",
    body: "Joint Development Agreements, Development Agreements, Joint Ventures and development management.",
  },
  {
    title: "Land & Property Dealings",
    body: "Acquisition, sale, purchase and leasing of land, plots, buildings and immovable property, plus land aggregation and plotted projects.",
  },
  {
    title: "Development Rights",
    body: "Transactions involving TDR, FSI, development rights and other permissible development entitlements.",
  },
  {
    title: "Advisory & Brokerage",
    body: "Real estate consultancy, brokerage and transaction management, with strategic advisory for developers and investors.",
  },
  {
    title: "Sales & Marketing",
    body: "Sales mandates, project marketing, sales management and CRM services for developers.",
  },
  {
    title: "Investment & Funding",
    body: "Property investment, project funding facilitation and investor relations.",
  },
] as const;

// Contact links derived from `company.phone`. Both are empty strings until a number is set.
// WhatsApp needs the country code: a bare 10-digit Indian number gets +91 added.
const digits = company.phone.replace(/\D/g, "");
const withCountry = digits.length === 10 ? `91${digits}` : digits.replace(/^0+/, "");

export const contactLinks = {
  tel: digits ? `tel:+${withCountry}` : "",
  whatsapp: digits
    ? `https://wa.me/${withCountry}?text=${encodeURIComponent("Hello Adron Realty, I would like to enquire about your services.")}`
    : "",
};
