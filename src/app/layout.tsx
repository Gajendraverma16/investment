import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  style: ["normal", "italic"],
  preload: true,
});

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://dnainvestment.in";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "DNA Investment | Real Estate Investment in Indore",
    template: "%s | DNA Investment",
  },
  description:
    "Explore structured real estate investment opportunities in Indore with DNA Investment. Compare investment plans, calculate potential returns, and discover curated property opportunities in Madhya Pradesh.",
  keywords: [
    "real estate investment Indore",
    "property investment Indore",
    "investment opportunities Indore",
    "real estate investment plans",
    "property investment plans",
    "DNA Investment",
    "DNA Investment Indore",
    "DNA Finserv",
    "real estate investment calculator",
    "residential property investment Indore",
    "commercial property investment Indore",
    "investment platform India",
  ],
  authors: [{ name: "DNA Investment", url: BASE_URL }],
  creator: "DNA Investment",
  publisher: "DNA Investment",
  alternates: {
    canonical: BASE_URL,
  },
  icons: {
    icon:             [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut:         [{ url: "/favicon.svg" }],
    apple:            [{ url: "/favicon.svg" }],
  },
  openGraph: {
    title: "DNA Investment | Real Estate Investment in Indore",
    description:
      "Explore structured real estate investment opportunities in Indore with DNA Investment. Compare investment plans, calculate potential returns, and discover curated property opportunities.",
    url: BASE_URL,
    siteName: "DNA Investment",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${BASE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "DNA Investment — Real Estate Investment Platform in Indore",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DNA Investment | Real Estate Investment in Indore",
    description:
      "Structured real estate investment opportunities in Indore. Transparent plans, verified assets.",
    images: [`${BASE_URL}/og-image.jpg`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Add your Google Search Console verification token here when available
    // google: "your-google-verification-token",
  },
};

// Root layout — only HTML shell, no Navbar/Footer.
// Navbar + Footer are added by (main)/layout.tsx.
// Auth pages in (auth)/ get no chrome at all.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className="scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        {/* ── Favicon set ── */}
        <link rel="icon"             href="/favicon.svg"  type="image/svg+xml" />
        <link rel="icon"             href="/favicon.ico"  sizes="48x48" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        <meta name="theme-color"     content="#1A1208" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "DNA Investment",
              url: process.env.NEXT_PUBLIC_BASE_URL || "https://dnainvestment.in",
              logo: `${process.env.NEXT_PUBLIC_BASE_URL || "https://dnainvestment.in"}/logo.png`,
              description:
                "Structured real estate investment platform in Indore, Madhya Pradesh. Transparent plans, verified assets.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "M-3 Shagun Tower, Vijay Nagar",
                addressLocality: "Indore",
                addressRegion: "Madhya Pradesh",
                postalCode: "452010",
                addressCountry: "IN",
              },
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  telephone: "+91-98260-78890",
                  contactType: "customer service",
                  areaServed: "IN",
                  availableLanguage: ["Hindi", "English"],
                },
              ],
              sameAs: [
                "https://www.dnafinservs.com/",
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "DNA Investment",
              url: process.env.NEXT_PUBLIC_BASE_URL || "https://dnainvestment.in",
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: `${process.env.NEXT_PUBLIC_BASE_URL || "https://dnainvestment.in"}/properties?q={search_term_string}`,
                },
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${playfair.variable} antialiased`}
        style={{ backgroundColor: "#F8F4ED", color: "#1A1A1A" }}
      >
        {children}
      </body>
    </html>
  );
}
