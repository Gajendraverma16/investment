import type { Metadata } from "next";
import CalculatorClient from "./CalculatorClient";

export const metadata: Metadata = {
  title: "Real Estate Investment Calculator | DNA Investment",
  description:
    "Calculate potential returns on real estate investments in Indore. Use our free investment calculator to estimate returns, plan contributions, and explore investment scenarios with full transparency.",
  alternates: { canonical: "/calculator" },
  openGraph: {
    title: "Real Estate Investment Calculator | DNA Investment",
    description:
      "Free investment calculator to estimate potential returns on real estate investments in Indore. Model different scenarios with complete transparency.",
    url: "/calculator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Real Estate Investment Calculator | DNA Investment",
    description:
      "Calculate potential returns on real estate investments in Indore with our free, transparent calculator.",
  },
};

export default function CalculatorPage() {
  return <CalculatorClient />;
}
