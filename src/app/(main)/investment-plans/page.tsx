import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Real Estate Investment Plans in Indore",
  description:
    "Explore four structured real estate investment plans in Indore — Direct Cash, EMI, 50/50 Partnership and Profile Investment. Illustrative returns up to 20% p.a. Transparent terms, verified assets.",
  alternates: {
    canonical: "/investment-plans",
  },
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
      { label: "Payment Method",  value: "Monthly payments"          },
      { label: "Duration",        value: "12–36 months"              },
      { label: "Annual Return",   value: "20% p.a. (as per terms)"  },
      { label: "Min Investment",  value: "₹1,00,000"                 },
    ],
    example: [
      { label: "Principal",           value: "₹12,00,000",   hi: false },
      { label: "Schedule",            value: "₹1L × 12 months", hi: false },
      { label: "Illustrative Return", value: "₹2,40,000",    hi: true  },
      { label: "Illustrative Total",  value: "₹14,40,000",   hi: true  },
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
      { label: "Min Investment",   value: "1 Lakh"                 },
    ],
    terms: ["Flexible monthly amounts", "Property/project selection", "Configurable exit mechanisms", "Clear schedule tracking"],
    cta: { label: "Explore EMI Investment", href: "/calculator" },
    featured: false,
  },
  {
    id: "partnership", num: "03", title: "50/50 Partnership",
    desc: "Customer and DNA participate equally in a 50/50 partnership per applicable agreement.",
    fields: [
      { label: "Structure",      value: "50% Customer / 50% DNA"  },
      { label: "Duration",       value: "Project-based"           },
      { label: "Returns",        value: "Per partnership agreement" },
      { label: "Min Investment", value: "Mutually agreed"          },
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
      { label: "Min Investment", value: "₹1 Lakh"              },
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
      <section
        style={{ background: "#0A0807", position: "relative", overflow: "hidden" }}
      >
        <div className="absolute inset-0 pointer-events-none" style={{
          background: "radial-gradient(ellipse 70% 60% at 80% 40%, rgba(139,115,85,0.11) 0%, transparent 65%)",
        }} />
        <div
          className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-16 relative z-10"
          style={{ paddingTop: "clamp(100px, 16vh, 140px)", paddingBottom: "clamp(48px, 6vw, 80px)" }}
        >
          <p style={{ color: "#8B7355", fontSize: "clamp(8px, 0.9vw, 10px)", letterSpacing: "0.3em", fontWeight: 700, marginBottom: "16px", fontFamily: F.inter }} className="uppercase">
            Investment Plans
          </p>
          <h1 className="font-serif" style={{ fontSize: "clamp(32px, 5vw, 72px)", color: "#F8F4ED", letterSpacing: "-0.03em", lineHeight: "1.05", fontWeight: 700, marginBottom: "16px" }}>
            Choose Your Way<br />
            <span style={{ color: "#C9A87A", fontStyle: "italic" }}>to Invest.</span>
          </h1>
          <p style={{ color: "rgba(248,244,237,0.55)", fontSize: "clamp(14px, 1.2vw, 17px)", maxWidth: "100%", lineHeight: "1.6", fontFamily: F.inter }}>
            Four structured models designed around different investment preferences and goals.
          </p>
        </div>
        <div style={{ height: "1px", background: "linear-gradient(to right, transparent, rgba(139,115,85,0.30) 30%, rgba(139,115,85,0.30) 70%, transparent)" }} />
      </section>

      {/* ── ANCHOR NAV ── */}
      <div style={{ background: "#FFFFFF", borderBottom: "1px solid #E8E0D4", position: "sticky", top: 0, zIndex: 30 }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-16">
          <nav className="flex gap-1 overflow-x-auto py-3 scrollbar-hide">
            {PLANS.map(p => (
              <a key={p.id} href={`#${p.id}`}
                className="shrink-0 px-3 sm:px-4 py-2 rounded-full text-xs font-semibold transition-colors hover:text-champagne"
                style={{ color: "#7A7A7A", fontFamily: F.inter, letterSpacing: "0.02em", minHeight: "44px", display: "flex", alignItems: "center" }}>
                {p.num} — {p.title}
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
            className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-16"
            style={{ paddingTop: "clamp(48px, 6vw, 80px)", paddingBottom: "clamp(48px, 6vw, 80px)" }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 items-start">

              {/* Left — content */}
              <div className="lg:col-span-2">
                <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                  <span
                    style={{
                      background: plan.featured ? "linear-gradient(135deg, #8B7355, #A68B68)" : "#1A1A1A",
                      color: "#FFFFFF",
                      fontSize: "10px",
                      fontWeight: 700,
                      letterSpacing: "0.22em",
                      padding: "5px 14px",
                      borderRadius: "999px",
                      fontFamily: F.inter,
                    }}
                    className="uppercase"
                  >
                    Plan {plan.num}
                  </span>
                  {plan.featured && (
                    <span style={{ color: "#8B7355", fontSize: "11px", fontWeight: 600, fontFamily: F.inter }}>
                      Most Popular
                    </span>
                  )}
                </div>

                <h2
                  className="font-serif"
                  style={{ fontSize: "clamp(24px, 3.5vw, 44px)", color: "#1A1A1A", letterSpacing: "-0.03em", fontWeight: 700, lineHeight: "1.1", marginBottom: "12px" }}
                >
                  {plan.title}
                </h2>
                <p style={{ color: "#5A5A5A", fontSize: "clamp(14px, 1.2vw, 16px)", lineHeight: "1.6", marginBottom: "24px", maxWidth: "100%", fontFamily: F.inter }}>
                  {plan.desc}
                </p>

                {/* Fields grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {plan.fields.map(({ label, value }) => (
                    <div
                      key={label}
                      style={{ background: "#F8F4ED", border: "1px solid #E8E0D4", borderRadius: "12px", padding: "14px 16px" }}
                    >
                      <p style={{ color: "#9A9A9A", fontSize: "clamp(9px, 0.9vw, 10px)", letterSpacing: "0.12em", fontFamily: F.inter, marginBottom: "4px", fontWeight: 600 }} className="uppercase">{label}</p>
                      <p style={{ color: "#1A1A1A", fontWeight: 700, fontSize: "clamp(13px, 1.1vw, 15px)", fontFamily: F.inter }}>{value}</p>
                    </div>
                  ))}
                </div>

                {/* Example — plan 01 only */}
                {"example" in plan && (
                  <div style={{ background: "#1A1A1A", borderRadius: "16px", padding: "20px 20px 16px", marginBottom: "20px" }}>
                    <p style={{ color: "rgba(248,244,237,0.45)", fontSize: "clamp(8px, 0.9vw, 10px)", letterSpacing: "0.2em", fontWeight: 700, fontFamily: F.inter, marginBottom: "16px" }} className="uppercase">
                      Illustrative Example
                    </p>
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                      {(plan as any).example.map(({ label, value, hi }: { label: string; value: string; hi: boolean }) => (
                        <div key={label} className="flex justify-between items-center">
                          <span style={{ color: "rgba(248,244,237,0.45)", fontSize: "clamp(12px, 1.1vw, 14px)", fontFamily: F.inter }}>{label}</span>
                          <span style={{ color: hi ? "#C9A87A" : "#F8F4ED", fontWeight: 700, fontSize: "clamp(12px, 1.1vw, 14px)", fontFamily: F.inter }}>{value}</span>
                        </div>
                      ))}
                    </div>
                    <p style={{ color: "rgba(255,255,255,0.20)", fontSize: "clamp(10px, 0.9vw, 11px)", marginTop: "16px", paddingTop: "12px", borderTop: "1px solid rgba(255,255,255,0.08)", fontFamily: F.inter, lineHeight: "1.5" }}>
                      * Illustrative only. Actual returns may vary per investment terms.
                    </p>
                  </div>
                )}

                {/* Terms */}
                <div style={{ background: "#FFFFFF", border: "1px solid #E8E0D4", borderRadius: "16px", padding: "18px 18px 16px", marginBottom: "24px" }}>
                  <p style={{ color: "#1A1A1A", fontWeight: 700, fontSize: "clamp(13px, 1.1vw, 14px)", fontFamily: F.inter, marginBottom: "12px", letterSpacing: "0.02em" }}>
                    {i === 0 ? "Important Terms" : "Key Features"}
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {plan.terms.map(t => (
                      <div key={t} className="flex items-start gap-3">
                        <div style={{ width: "18px", height: "18px", background: "rgba(139,115,85,0.12)", border: "1px solid rgba(139,115,85,0.25)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "2px" }}>
                          <CheckCircle style={{ width: "10px", height: "10px", color: "#8B7355" }} />
                        </div>
                        <span style={{ fontSize: "clamp(13px, 1.1vw, 14px)", color: "#4A4A4A", fontFamily: F.inter, lineHeight: "1.5" }}>{t}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href={plan.cta.href}
                  className="inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-300 hover:scale-[1.02] hover:opacity-90"
                  style={{
                    background: plan.featured ? "linear-gradient(135deg, #8B7355, #A68B68)" : "#1A1A1A",
                    color: "#FFFFFF",
                    fontSize: "clamp(13px, 1.1vw, 14px)",
                    padding: "clamp(12px, 1.5vw, 14px) clamp(24px, 4vw, 28px)",
                    letterSpacing: "0.01em",
                    fontFamily: F.inter,
                    boxShadow: plan.featured ? "0 6px 24px rgba(139,115,85,0.30)" : "none",
                    minHeight: "48px",
                  }}
                >
                  {plan.cta.label} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Right — plan number decorative */}
              <div className="hidden lg:flex items-center justify-center">
                <div
                  style={{
                    width: "180px",
                    height: "180px",
                    borderRadius: "50%",
                    border: "1px solid #E8E0D4",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: plan.featured ? "#1A1A1A" : "#FFFFFF",
                    boxShadow: plan.featured ? "0 12px 48px rgba(26,26,26,0.18)" : "0 4px 20px rgba(26,26,26,0.06)",
                  }}
                >
                  <span
                    className="font-serif"
                    style={{
                      fontSize: "72px",
                      fontWeight: 700,
                      color: plan.featured ? "rgba(201,168,122,0.30)" : "rgba(26,26,26,0.10)",
                      letterSpacing: "-0.05em",
                      lineHeight: 1,
                    }}
                  >
                    {plan.num}
                  </span>
                </div>
              </div>

            </div>
          </div>
        </section>
      ))}

      {/* ── CTA ── */}
      <section style={{ background: "#0A0807", position: "relative", overflow: "hidden" }}>
        <div className="absolute inset-0 pointer-events-none" style={{
          background: "radial-gradient(ellipse 60% 50% at 50% 60%, rgba(139,115,85,0.09) 0%, transparent 70%)",
        }} />
        <div
          className="max-w-7xl mx-auto px-6 lg:px-16 text-center relative z-10"
          style={{ paddingTop: "clamp(80px, 12vw, 140px)", paddingBottom: "clamp(80px, 12vw, 140px)" }}
        >
          <h2 className="font-serif" style={{ fontSize: "clamp(36px, 5vw, 64px)", color: "#F8F4ED", letterSpacing: "-0.04em", fontWeight: 700, lineHeight: "1.0", marginBottom: "20px" }}>
            Ready to Start Investing?
          </h2>
          <p style={{ color: "rgba(248,244,237,0.50)", fontSize: "17px", marginBottom: "40px", fontFamily: F.inter, maxWidth: "480px", margin: "0 auto 40px" }}>
            Use our calculator or explore available properties to take the next step.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/calculator"
              className="inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-300 hover:scale-[1.02]"
              style={{ background: "linear-gradient(135deg, #8B7355, #A68B68)", color: "#FFFFFF", fontSize: "15px", padding: "14px 32px", fontFamily: F.inter, boxShadow: "0 6px 28px rgba(139,115,85,0.30)" }}
            >
              Calculate Returns <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/properties"
              className="inline-flex items-center justify-center gap-2 font-medium rounded-full border transition-all duration-300 hover:bg-white/10"
              style={{ borderColor: "rgba(248,244,237,0.20)", color: "rgba(248,244,237,0.80)", fontSize: "15px", padding: "14px 32px", fontFamily: F.inter }}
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
