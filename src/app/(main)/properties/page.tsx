import type { Metadata } from "next";
import PropertiesClient from "./PropertiesClient";

export const metadata: Metadata = {
  title: "Real Estate Investment Opportunities in Indore | DNA Investment",
  description:
    "Explore premium real estate investment opportunities in Indore. Browse verified properties with transparent terms, starting from 1 Lakh. Discover curated investment projects in Madhya Pradesh.",
  alternates: { canonical: "/properties" },
  openGraph: {
    title: "Real Estate Investment Opportunities in Indore | DNA Investment",
    description:
      "Browse premium real estate investment properties in Indore. Verified assets, transparent terms, starting from 1 Lakh.",
    url: "/properties",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Real Estate Investment Opportunities in Indore | DNA Investment",
    description:
      "Explore premium real estate investment properties in Indore with transparent terms and verified assets.",
  },
};

export default function PropertiesPage() {
  return <PropertiesClient />;
}
