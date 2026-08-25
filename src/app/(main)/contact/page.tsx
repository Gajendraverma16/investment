import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact DNA Investment | Real Estate Investment in Indore",
  description:
    "Get in touch with DNA Investment for real estate investment opportunities in Indore. Contact us for investment inquiries, support, or partnership opportunities.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact DNA Investment | Real Estate Investment in Indore",
    description:
      "Contact DNA Investment for real estate investment inquiries, support, and partnership opportunities in Indore.",
    url: "/contact",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact DNA Investment | Real Estate Investment in Indore",
    description:
      "Get in touch with DNA Investment for real estate investment opportunities in Indore.",
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
