import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { properties } from "@/data/properties";
import { notFound } from "next/navigation";
import {
  MapPin,
  Building,
  Calendar,
  TrendingUp,
  FileText,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL || "https://dnainvestment.in";

export async function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const property = properties.find((p) => p.slug === params.slug);
  if (!property) return {};

  const title = `${property.name} | Real Estate Investment Opportunity in Indore`;
  const description = `Invest in ${property.name} — ${property.projectType} project in ${property.location}. Minimum investment ₹${(property.minInvestment / 100000).toFixed(0)}L, duration ${property.duration}. Illustrative returns up to 20% p.a.`;

  return {
    title,
    description,
    alternates: { canonical: `/properties/${property.slug}` },
    openGraph: {
      title,
      description,
      url: `/properties/${property.slug}`,
      type: "website",
      images: [
        {
          url: property.image.startsWith("http")
            ? property.image
            : `${BASE_URL}${property.image}`,
          width: 1200,
          height: 630,
          alt: property.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default function PropertyDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const property = properties.find((p) => p.slug === params.slug);
  if (!property) notFound();

  const BASE = process.env.NEXT_PUBLIC_BASE_URL || "https://dnainvestment.in";

  const statusConfig: Record<string, { label: string; cls: string }> = {
    open: {
      label: "Open for Investment",
      cls: "bg-success/10 text-success border-success/20",
    },
    "coming-soon": {
      label: "Coming Soon",
      cls: "bg-info/10 text-info border-info/20",
    },
    "fully-invested": {
      label: "Fully Invested",
      cls: "bg-warning/10 text-warning border-warning/20",
    },
    closed: {
      label: "Closed",
      cls: "bg-error/10 text-error border-error/20",
    },
    completed: {
      label: "Completed",
      cls: "bg-stone text-text-muted border-stone",
    },
  };
  const s = statusConfig[property.status] ?? {
    label: property.status,
    cls: "bg-stone text-text-muted border-stone",
  };

  const ctaLabel =
    {
      open: "Invest Now",
      "coming-soon": "Request Details",
      "fully-invested": "Join Waitlist",
      closed: "Closed",
      completed: "View Results",
    }[property.status] ?? "Learn More";

  // JSON-LD structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: property.name,
    description: property.description,
    url: `${BASE}/properties/${property.slug}`,
    image: property.image,
    address: {
      "@type": "PostalAddress",
      addressLocality: property.location,
      addressCountry: "IN",
    },
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      {
        "@type": "ListItem",
        position: 2,
        name: "Properties",
        item: `${BASE}/properties`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: property.name,
        item: `${BASE}/properties/${property.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <main className="bg-ivory text-text-dark">
        {/* Hero Image */}
        <section
          className="relative overflow-hidden"
          style={{ height: "clamp(300px, 55vw, 600px)" }}
        >
          <Image
            src={property.image}
            alt={`${property.name} — Real estate investment opportunity in ${property.location}`}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 pb-6 sm:pb-10 md:pb-14">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 xl:px-16">
              {/* Breadcrumb */}
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-2 mb-3 sm:mb-4"
              >
                <Link
                  href="/"
                  className="text-white/50 hover:text-white/80 text-xs transition-colors"
                >
                  Home
                </Link>
                <span className="text-white/30 text-xs" aria-hidden="true">
                  /
                </span>
                <Link
                  href="/properties"
                  className="text-white/50 hover:text-white/80 text-xs transition-colors"
                >
                  Properties
                </Link>
                <span className="text-white/30 text-xs" aria-hidden="true">
                  /
                </span>
                <span className="text-white/70 text-xs truncate max-w-[200px]">
                  {property.name}
                </span>
              </nav>

              <span
                className={`inline-block px-3 py-1.5 text-xs font-bold rounded-full border mb-3 sm:mb-4 ${s.cls}`}
              >
                {s.label}
              </span>
              <h1
                className="font-serif font-bold text-white leading-tight mb-2 sm:mb-3"
                style={{ fontSize: "clamp(1.4rem, 4vw, 3rem)" }}
              >
                {property.name}
              </h1>
              <div className="flex items-center text-white/70 text-sm">
                <MapPin
                  className="w-4 h-4 mr-1.5 shrink-0"
                  aria-hidden="true"
                />
                {property.location}
              </div>
            </div>
          </div>
        </section>

        {/* Body */}
        <section className="py-10 sm:py-16 md:py-20 lg:py-24 border-b border-stone">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 xl:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
              {/* Investment card — shown first on mobile */}
              <div className="lg:col-span-1 order-first lg:order-last">
                <div className="bg-white rounded-2xl sm:rounded-3xl border border-stone p-5 sm:p-7 shadow-deep lg:sticky lg:top-24">
                  <h2 className="font-serif font-bold text-xl sm:text-2xl text-text-dark mb-4 sm:mb-6">
                    Investment Details
                  </h2>
                  <div className="space-y-3 mb-5 sm:mb-6">
                    {[
                      {
                        label: "Min Investment",
                        value: `₹${property.minInvestment.toLocaleString("en-IN")}`,
                      },
                      {
                        label: "Available",
                        value: `₹${property.availableInvestment.toLocaleString("en-IN")}`,
                      },
                      ...(property.projectValue
                        ? [
                            {
                              label: "Project Value",
                              value: `₹${property.projectValue.toLocaleString("en-IN")}`,
                            },
                          ]
                        : []),
                      { label: "Duration", value: property.duration },
                      { label: "Status", value: s.label },
                    ].map(({ label, value }) => (
                      <div
                        key={label}
                        className="flex justify-between items-start py-2.5 border-b border-stone last:border-0 gap-4"
                      >
                        <span className="text-text-muted text-xs sm:text-sm shrink-0">
                          {label}
                        </span>
                        <span className="font-semibold text-text-dark text-xs sm:text-sm text-right">
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Link
                    href="/investment-plans"
                    className="block text-center py-3 sm:py-4 rounded-xl bg-gradient-gold text-white font-bold text-sm hover:opacity-90 transition-all duration-300 shadow-gold mb-3"
                    style={{ minHeight: "48px" }}
                  >
                    {ctaLabel}
                  </Link>
                  <Link
                    href="/calculator"
                    className="flex items-center justify-center gap-1.5 py-2.5 text-champagne text-sm font-semibold transition-colors hover:text-champagneDark"
                  >
                    Calculate Returns
                    <ArrowRight
                      className="w-3.5 h-3.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>

              {/* Content */}
              <div className="lg:col-span-2 order-last lg:order-first">
                <h2 className="font-serif font-bold text-2xl sm:text-3xl text-text-dark mb-4 sm:mb-6">
                  Project Overview
                </h2>
                <p className="text-text-muted text-base sm:text-lg leading-relaxed mb-6 sm:mb-10">
                  {property.description}
                </p>

                {/* Project info cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 sm:mb-10">
                  <div className="flex gap-3 sm:gap-4 bg-white rounded-2xl border border-stone p-4 sm:p-5 shadow-card">
                    <div className="w-10 h-10 rounded-xl bg-champagne/10 border border-champagne/20 flex items-center justify-center shrink-0">
                      <Building
                        className="w-5 h-5 text-champagne"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <p className="text-text-muted text-xs font-bold uppercase tracking-wider mb-1">
                        Project Type
                      </p>
                      <p className="font-semibold text-text-dark text-sm sm:text-base">
                        {property.projectType}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3 sm:gap-4 bg-white rounded-2xl border border-stone p-4 sm:p-5 shadow-card">
                    <div className="w-10 h-10 rounded-xl bg-champagne/10 border border-champagne/20 flex items-center justify-center shrink-0">
                      <Calendar
                        className="w-5 h-5 text-champagne"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <p className="text-text-muted text-xs font-bold uppercase tracking-wider mb-1">
                        Duration
                      </p>
                      <p className="font-semibold text-text-dark text-sm sm:text-base">
                        {property.duration}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Investment models */}
                <h3 className="font-bold text-text-dark text-base sm:text-lg mb-3 sm:mb-4">
                  Investment Models
                </h3>
                <div className="flex flex-wrap gap-2 mb-8 sm:mb-10">
                  {property.investmentModels.map((m) => (
                    <span
                      key={m}
                      className="px-3 py-1.5 rounded-xl border border-stone bg-stone/50 text-text-dark text-xs sm:text-sm font-medium"
                    >
                      {m
                        .replace("-", " ")
                        .replace(/\b\w/g, (l) => l.toUpperCase())}
                    </span>
                  ))}
                </div>

                {/* Key features */}
                <h3 className="font-bold text-text-dark text-base sm:text-lg mb-4">
                  Key Features
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-8 sm:mb-10">
                  {[
                    {
                      Icon: CheckCircle,
                      title: "Prime Location",
                      desc: "High-growth area with excellent connectivity.",
                    },
                    {
                      Icon: TrendingUp,
                      title: "Appreciation Potential",
                      desc: "Strong growth and future development prospects.",
                    },
                    {
                      Icon: FileText,
                      title: "Legal Compliance",
                      desc: "All approvals and documentation in place.",
                    },
                  ].map(({ Icon, title, desc }) => (
                    <div
                      key={title}
                      className="bg-white rounded-2xl border border-stone p-4 sm:p-5 shadow-card"
                    >
                      <Icon
                        className="w-5 h-5 text-champagne mb-3"
                        aria-hidden="true"
                      />
                      <h4 className="font-semibold text-text-dark text-sm sm:text-base mb-1.5">
                        {title}
                      </h4>
                      <p className="text-text-muted text-xs sm:text-sm">
                        {desc}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Timeline */}
                <h3 className="font-bold text-text-dark text-base sm:text-lg mb-4">
                  Project Timeline
                </h3>
                <ol className="space-y-4">
                  {[
                    {
                      title: "Project Initiation",
                      desc: "Land acquisition and planning phase completed.",
                      done: true,
                    },
                    {
                      title: "Development Phase",
                      desc: "Construction and development in progress.",
                      done: true,
                    },
                    {
                      title: "Completion & Exit",
                      desc: "Project completion and investor exit as per terms.",
                      done: false,
                    },
                  ].map(({ title, desc, done }) => (
                    <li key={title} className="flex gap-4">
                      <div
                        className={`w-4 h-4 rounded-full mt-1 shrink-0 ${done ? "bg-success" : "bg-stone border-2 border-stone"}`}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-semibold text-text-dark text-sm sm:text-base">
                          {title}
                        </p>
                        <p className="text-text-muted text-xs sm:text-sm mt-0.5">
                          {desc}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* Documents */}
        <section className="py-10 sm:py-14 bg-stone border-b border-stone">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 xl:px-16">
            <h2 className="font-serif font-bold text-xl sm:text-2xl text-text-dark mb-5 sm:mb-6">
              Documents
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  name: "Project Brochure",
                  desc: "Detailed project information",
                },
                { name: "Investment Terms", desc: "Terms and conditions" },
              ].map(({ name, desc }) => (
                <div
                  key={name}
                  className="bg-white rounded-2xl border border-stone p-4 sm:p-5 shadow-card flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-champagne/10 border border-champagne/20 flex items-center justify-center shrink-0">
                      <FileText
                        className="w-5 h-5 text-champagne"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-text-dark text-sm truncate">
                        {name}
                      </p>
                      <p className="text-text-muted text-xs">{desc}</p>
                    </div>
                  </div>
                  <button
                    className="text-champagne hover:text-champagneDark font-semibold text-xs sm:text-sm shrink-0 transition-colors"
                    style={{ minHeight: "44px", padding: "0 8px" }}
                  >
                    Download
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 sm:py-24 md:py-32 bg-obsidian relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full"
              style={{
                background:
                  "radial-gradient(circle at center, rgba(201,164,92,.15) 0%, transparent 50%)",
              }}
            />
          </div>
          <div className="max-w-7xl mx-auto px-5 sm:px-8 xl:px-16 text-center relative z-10">
            <h2
              className="font-serif font-bold text-white mb-4 sm:mb-6 leading-tight"
              style={{ fontSize: "clamp(1.75rem,5vw,3.5rem)" }}
            >
              Interested in This Opportunity?
            </h2>
            <p className="text-white/70 text-base sm:text-lg mb-8 sm:mb-10 max-w-2xl mx-auto">
              Calculate your potential returns or contact us for personalised guidance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/calculator"
                className="group inline-flex items-center justify-center gap-3 bg-gradient-gold text-white px-8 sm:px-10 py-4 sm:py-5 rounded-xl font-semibold transition-all duration-300 hover:opacity-90 hover:scale-[1.02] shadow-gold"
                style={{ minHeight: "52px" }}
              >
                Calculate Returns
                <ArrowRight
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-3 border border-white/25 text-white font-semibold text-sm px-8 sm:px-10 py-4 sm:py-5 rounded-xl hover:border-white/50 hover:bg-white/5 transition-all"
                style={{ minHeight: "52px" }}
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
