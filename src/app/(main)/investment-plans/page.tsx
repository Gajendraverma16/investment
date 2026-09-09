import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Real Estate Investment Plans in Indore",
  description:
    "Explore four structured real estate investment plans in Indore — Direct Cash, EMI, 50/50 Partnership and Profile Investment. Illustrative returns up to 20% p.a. Transparent terms, verified assets.",
  alternates: { canonical: "/investment-plans" },
  openGraph: {
    title: "Real Estate Investment Plans in Indore | DNA Investment",
    description:
      "Four structured investment plans designed around different goals. Direct Cash, EMI, Partnership and Profile options — starting from 1 Lakh.",
    url: "/investment-plans",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Real Estate Investment Plans in Indore | DNA Investment",
    description: "Four structured investment plans starting from 1 Lakh. Transparent terms, illustrative 20% p.a. returns.",
  },
};

const PLANS = [
  {
    id: "direct-cash", num: "01", title: "Direct Cash Investment",
    desc: "Invest directly under the applicable plan with structured monthly payments and 20% p.a. illustrative returns.",
    fields: [
      { label: "Payment Method", value: "Monthly payments"         },
      { label: "Duration",       value: "12–36 months"             },
      { label: "Annual Return",  value: "20% p.a. (as per terms)"  },
      { label: "Min Investment", value: "₹1,00,000"                },
    ],
    example: [
      { label: "Principal",           value: "₹12,00,000",      hi: false },
      { label: "Schedule",            value: "₹1L × 12 months", hi: false },
      { label: "Illustrative Return", value: "₹2,40,000",       hi: true  },
      { label: "Illustrative Total",  value: "₹14,40,000",      hi: true  },
    ],
    terms: ["Returns as per investment terms", "Payment as per agreement", "Subject to legal documentation", "Returns depend on performance"],
    cta: { label: "Calculate My Investment", href: "/calculator" },
    featured: true,
  },
  {
    id: "emi-investment", num: "02", title: "EMI Investment",
    desc: "Flexible monthly EMI-style contributions with configurable commercial terms.",
    fields: [
      { label: "Payment Method",   value: "Monthly EMI"             },
      { label: "Duration",         value: "12–60 months (flexible)" },
      { label: "Return Structure", value: "Configurable per plan"   },
      { label: "Min Investment",   value: "1 Lakh"                  },
    ],
    terms: ["Flexible monthly amounts", "Property/project selection", "Configurable exit mechanisms", "Clear schedule tracking"],
    cta: { label: "Explore EMI Investment", href: "/calculator" },
    featured: false,
  },
  {
    id: "partnership", num: "03", title: "50/50 Partnership",
    desc: "Customer and DNA participate equally in a 50/50 partnership per applicable agreement.",
    fields: [
      { label: "Structure",      value: "50% Customer / 50% DNA"   },
      { label: "Duration",       value: "Project-based"            },
      { label: "Returns",        value: "Per partnership agreement" },
      { label: "Min Investment", value: "Mutually agreed"           },
    ],
    terms: ["Shared investment structure", "Mutual risk and reward", "Clear legal framework", "Defined exit mechanisms"],
    cta: { label: "Explore Partnership", href: "/contact" },
    featured: false,
  },
  {
    id: "profile", num: "04", title: "Profile Investment",
    desc: "Fully customised arrangement based on your investor profile and mutually agreed terms.",
    fields: [
      { label: "Structure",      value: "Profile-based"           },
      { label: "Duration",       value: "Flexible per agreement"  },
      { label: "Return Terms",   value: "Based on profile"        },
      { label: "Min Investment", value: "₹1 Lakh"                 },
    ],
    terms: ["Profile assessment", "Investment flexibility", "Project selection", "Customised terms"],
    cta: { label: "Create Investment Profile", href: "/contact" },
    featured: false,
  },
];

const F = { inter: "var(--font-inter)", serif: "var(--font-playfair)" };

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://dnainvestment.in";

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
    { "@type": "ListItem", position: 2, name: "Investment Plans", item: `${BASE_URL}/investment-plans` },
  ],
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the minimum investment amount?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The minimum investment starts from 1 Lakh for the EMI Investment plan, ₹1,00,000 for Direct Cash Investment, and ₹1 Lakh for the Profile Investment plan.",
      },
    },
    {
      "@type": "Question",
      name: "What investment plans does DNA Investment offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "DNA Investment offers four structured plans: Direct Cash Investment (monthly payments, illustrative 20% p.a.), EMI Investment (flexible monthly contributions), 50/50 Partnership (shared project structure), and Profile Investment (customised per investor profile).",
      },
    },
    {
      "@type": "Question",
      name: "Are returns guaranteed?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Returns shown are illustrative based on applicable investment terms. Actual returns depend on the terms of the legally binding agreement. Returns are not guaranteed unless explicitly stated in your investment documentation.",
      },
    },
    {
      "@type": "Question",
      name: "What is the investment duration?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Investment durations range from 12 to 36 months for Direct Cash Investment, 12 to 60 months for EMI Investment, and project-based for the Partnership plan. Profile Investment is flexible per agreement.",
      },
    },
  ],
};

export default function InvestmentPlansPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <main style={{ backgroundColor: "#F8F4ED", color: "#1A1A1A" }}>

        {/* ── HERO ── */}
        <section style={{ background: "#0A0807", position: "relative", overflow: "hidden" }}>
          <div className="absolute inset-0 pointer-events-none" style={{
            background: "radial-gradient(ellipse 70% 60% at 80% 40%, rgba(139,115,85,0.11) 0%, transparent 65%)",
          }} />
          <div
            className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 relative z-10"
            style={{ paddingTop: "clamp(96px, 15vh, 136px)", paddingBottom: "clamp(48px, 6vw, 80px)" }}
          >
            <p style={{ color: "#8B7355", fontSize: "clamp(8px,0.9vw,10px)", letterSpacing: "0.32em", fontWeight: 700, marginBottom: "16px", fontFamily: F.inter }} className="uppercase">
              Investment Plans
            </p>
            <h1 className="font-serif" style={{ fontSize: "clamp(32px,5vw,72px)", color: "#F8F4ED", letterSpacing: "-0.03em", lineHeight: "1.05", fontWeight: 700, marginBottom: "16px" }}>
              Choose Your Way<br />
              <span style={{ color: "#C9A87A", fontStyle: "italic" }}>to Invest.</span>
            </h1>
            <p style={{ color: "rgba(248,244,237,0.55)", fontSize: "clamp(14px,1.2vw,17px)", maxWidth: "520px", lineHeight: "1.7", fontFamily: F.inter }}>
              Four structured models designed around different investment preferences and goals.
            </p>
          </div>
          <div style={{ height: "1px", background: "linear-gradient(to right, transparent, rgba(139,115,85,0.30) 30%, rgba(139,115,85,0.30) 70%, transparent)" }} />
        </section>

        {/* ── ANCHOR NAV ── */}
        <div style={{ background: "#FFFFFF", borderBottom: "1px solid #E8E0D4", position: "sticky", top: 0, zIndex: 30 }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
            <nav className="flex gap-1 overflow-x-auto scrollbar-hide py-2.5" aria-label="Plan sections">
              {PLANS.map(p => (
                <a
                  key={p.id}
                  href={`#${p.id}`}
                  className="anchor-nav-item"
                >
                  <span style={{ color: "rgba(139,115,85,0.55)", marginRight: "6px", fontWeight: 700 }}>{p.num}</span>
                  {p.title}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* ── PLAN SECTIONS ── */}
        {PLANS.map((plan, i) => (
          <section
            key={plan.id}
            id={plan.id}
            style={{ background: i % 2 === 0 ? "#FFFFFF" : "#F8F4ED", borderBottom: "1px solid #E8E0D4" }}
          >
            <div
              className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16"
              style={{ paddingTop: "clamp(52px,7vw,88px)", paddingBottom: "clamp(52px,7vw,88px)" }}
            >
              {/* Mobile layout: always stacked. Desktop: 2-col with decorative right */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-16 items-start">

                {/* Left — full content */}
                <div className="lg:col-span-2">

                  {/* Plan badge */}
                  <div className="flex items-center gap-3 flex-wrap" style={{ marginBottom: "clamp(16px,2.5vw,28px)" }}>
                    <span style={{
                      background: plan.featured ? "linear-gradient(135deg, #8B7355, #A68B68)" : "#1A1A1A",
                      color: "#FFFFFF",
                      fontSize: "10px", fontWeight: 700, letterSpacing: "0.22em",
                      padding: "5px 14px", borderRadius: "999px", fontFamily: F.inter,
                    }} className="uppercase">
                      Plan {plan.num}
                    </span>
                    {plan.featured && (
                      <span style={{ color: "#8B7355", fontSize: "11px", fontWeight: 600, fontFamily: F.inter }}>
                        Most Popular
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h2 className="font-serif" style={{ fontSize: "clamp(24px,3.5vw,44px)", color: "#1A1A1A", letterSpacing: "-0.03em", fontWeight: 700, lineHeight: "1.1", marginBottom: "10px" }}>
                    {plan.title}
                  </h2>
                  <p style={{ color: "#5A5A5A", fontSize: "clamp(14px,1.2vw,16px)", lineHeight: "1.65", marginBottom: "clamp(20px,3vw,28px)", fontFamily: F.inter }}>
                    {plan.desc}
                  </p>

                  {/* Fields grid — 2-col on sm+, 1-col on very small mobile */}
                  <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 gap-3 plan-fields-grid" style={{ marginBottom: "clamp(20px,3vw,28px)" }}>
                    {plan.fields.map(({ label, value }) => (
                      <div key={label} style={{ background: "#F8F4ED", border: "1px solid #E8E0D4", borderRadius: "12px", padding: "clamp(12px,1.8vw,16px)" }}>
                        <p style={{ color: "#9A9A9A", fontSize: "clamp(9px,0.85vw,10px)", letterSpacing: "0.12em", fontFamily: F.inter, marginBottom: "4px", fontWeight: 600 }} className="uppercase">{label}</p>
                        <p style={{ color: "#1A1A1A", fontWeight: 700, fontSize: "clamp(13px,1.1vw,15px)", fontFamily: F.inter, lineHeight: "1.3" }}>{value}</p>
                      </div>
                    ))}
                  </div>

                  {/* Illustrative example — plan 01 only */}
                  {"example" in plan && (
                    <div style={{ background: "#1A1A1A", borderRadius: "16px", padding: "clamp(18px,2.5vw,24px)", marginBottom: "clamp(18px,2.5vw,24px)" }}>
                      <p style={{ color: "rgba(248,244,237,0.40)", fontSize: "clamp(8px,0.85vw,10px)", letterSpacing: "0.20em", fontWeight: 700, fontFamily: F.inter, marginBottom: "16px" }} className="uppercase">
                        Illustrative Example
                      </p>
                      <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
                        {(plan as typeof plan & { example: { label: string; value: string; hi: boolean }[] }).example.map(({ label, value, hi }) => (
                          <div key={label} className="flex justify-between items-center">
                            <span style={{ color: "rgba(248,244,237,0.45)", fontSize: "clamp(12px,1.1vw,14px)", fontFamily: F.inter }}>{label}</span>
                            <span style={{ color: hi ? "#C9A87A" : "#F8F4ED", fontWeight: 700, fontSize: "clamp(12px,1.1vw,14px)", fontFamily: F.inter }}>{value}</span>
                          </div>
                        ))}
                      </div>
                      <p style={{ color: "rgba(255,255,255,0.20)", fontSize: "clamp(10px,0.85vw,11px)", marginTop: "14px", paddingTop: "12px", borderTop: "1px solid rgba(255,255,255,0.08)", fontFamily: F.inter, lineHeight: "1.5" }}>
                        * Illustrative only. Actual returns may vary per investment terms.
                      </p>
                    </div>
                  )}

                  {/* Terms / key features */}
                  <div style={{ background: "#FFFFFF", border: "1px solid #E8E0D4", borderRadius: "16px", padding: "clamp(16px,2.2vw,22px)", marginBottom: "clamp(22px,3vw,32px)" }}>
                    <p style={{ color: "#1A1A1A", fontWeight: 700, fontSize: "clamp(13px,1.1vw,14px)", fontFamily: F.inter, marginBottom: "12px", letterSpacing: "0.01em" }}>
                      {i === 0 ? "Important Terms" : "Key Features"}
                    </p>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      {plan.terms.map(t => (
                        <div key={t} className="flex items-start gap-3">
                          <div style={{ width: "18px", height: "18px", background: "rgba(139,115,85,0.10)", border: "1px solid rgba(139,115,85,0.22)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "2px" }}>
                            <CheckCircle style={{ width: "10px", height: "10px", color: "#8B7355" }} />
                          </div>
                          <span style={{ fontSize: "clamp(13px,1.1vw,14px)", color: "#4A4A4A", fontFamily: F.inter, lineHeight: "1.55" }}>{t}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <Link
                    href={plan.cta.href}
                    className={`inline-flex items-center justify-center gap-2 font-semibold rounded-full ${plan.featured ? "btn-hover-gold" : "btn-hover-dark"}`}
                    style={{
                      fontSize: "clamp(13px,1.1vw,14px)",
                      padding: "clamp(13px,1.5vw,15px) clamp(24px,3.5vw,30px)",
                      minHeight: "52px",
                    }}
                  >
                    {plan.cta.label} <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Right — decorative plan number (desktop only) */}
                <div className="hidden lg:flex flex-col items-center justify-start gap-6 pt-16">
                  <div style={{
                    width: "160px", height: "160px",
                    borderRadius: "50%",
                    border: "1px solid #E8E0D4",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    background: plan.featured ? "linear-gradient(135deg, rgba(139,115,85,0.06), rgba(139,115,85,0.02))" : "transparent",
                  }}>
                    <span className="font-serif" style={{
                      fontSize: "72px", fontWeight: 700,
                      color: plan.featured ? "rgba(139,115,85,0.20)" : "rgba(26,26,26,0.08)",
                      letterSpacing: "-0.04em", lineHeight: 1,
                      userSelect: "none",
                    }}>
                      {plan.num}
                    </span>
                  </div>
                  {plan.featured && (
                    <div style={{ textAlign: "center" }}>
                      <p style={{ color: "#8B7355", fontSize: "9px", fontWeight: 700, letterSpacing: "0.22em", fontFamily: F.inter, textTransform: "uppercase", marginBottom: "6px" }}>20% p.a.*</p>
                      <p style={{ color: "#B0A090", fontSize: "10px", fontFamily: F.inter, lineHeight: "1.5" }}>Illustrative<br />Annual Return</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        ))}

        {/* ── BOTTOM CTA ── */}
        <section style={{ background: "#0A0807", position: "relative", overflow: "hidden" }}>
          <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 50% at 50% 60%, rgba(139,115,85,0.09) 0%, transparent 70%)" }} />
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 text-center relative z-10" style={{ paddingTop: "clamp(72px,10vw,120px)", paddingBottom: "clamp(72px,10vw,120px)" }}>
            <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.32em", fontWeight: 700, marginBottom: "16px", fontFamily: F.inter }} className="uppercase">
              Get Started
            </p>
            <h2 className="font-serif" style={{ fontSize: "clamp(28px,4.5vw,60px)", color: "#F8F4ED", letterSpacing: "-0.04em", fontWeight: 700, lineHeight: "1.05", marginBottom: "16px" }}>
              Ready to invest in real assets?
            </h2>
            <p style={{ color: "rgba(248,244,237,0.50)", fontSize: "clamp(14px,1.3vw,17px)", marginBottom: "36px", fontFamily: F.inter, maxWidth: "460px", margin: "0 auto 36px", lineHeight: "1.7" }}>
              Use the calculator to model your returns, then reach out to get started.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/calculator"
                className="btn-hover-gold inline-flex items-center justify-center gap-2 font-semibold rounded-full w-full sm:w-auto"
                style={{ fontSize: "clamp(13px,1.2vw,15px)", padding: "14px 32px", fontFamily: F.inter, minHeight: "52px", maxWidth: "240px" }}
              >
                Calculate Returns <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/properties"
                className="btn-hover-outline-ivory inline-flex items-center justify-center gap-2 font-medium rounded-full w-full sm:w-auto"
                style={{ fontSize: "clamp(13px,1.2vw,15px)", padding: "14px 32px", fontFamily: F.inter, minHeight: "52px", maxWidth: "200px" }}
              >
                View Properties
              </Link>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}
