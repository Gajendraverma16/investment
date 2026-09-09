import Link from "next/link";
import { ArrowRight, AlertTriangle } from "lucide-react";

const F = "var(--font-inter)";

const sections = [
  { title: "Investment Risk Disclosure",   body: "Investments involve significant risks including market risk, liquidity risk, regulatory risk, and project-specific risks. Past performance is not indicative of future results." },
  { title: "No Guarantee of Returns",     body: "Unless explicitly stated in a legally binding agreement, DNA Investment does not guarantee any specific returns. All projections are illustrative and subject to actual performance." },
  { title: "Regulatory Status",           body: "DNA Investment operates in compliance with applicable regulations. Investors should verify all regulatory registrations and licences before making investment decisions." },
  { title: "Due Diligence",               body: "Investors are encouraged to conduct their own due diligence and consult with legal, tax, and financial advisors before making any investment decisions." },
  { title: "Investment Terms",            body: "All investments are governed by specific investment agreements detailing terms, conditions, risks, and exit mechanisms. Investors should carefully review all documentation." },
  { title: "Tax Implications",            body: "Investments may have tax implications. Consult with tax advisors to understand the consequences of your investment decisions." },
  { title: "Dispute Resolution",          body: "Any disputes arising from investments will be resolved as per the mechanism specified in the investment agreement and applicable laws." },
];

export default function InvestmentDisclosurePage() {
  return (
    <main style={{ backgroundColor: "#F8F4ED", color: "#1A1A1A" }}>

      {/* Hero */}
      <section style={{ background: "#0A0807", position: "relative", overflow: "hidden" }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 60% at 80% 40%, rgba(139,115,85,0.11) 0%, transparent 65%)" }} />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 relative z-10" style={{ paddingTop: "clamp(90px, 15vh, 160px)", paddingBottom: "clamp(48px, 6vw, 80px)" }}>
          <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.32em", fontWeight: 700, marginBottom: "16px", fontFamily: F }} className="uppercase">Legal</p>
          <h1 className="font-serif" style={{ fontSize: "clamp(28px,7vw,72px)", color: "#F8F4ED", letterSpacing: "-0.04em", lineHeight: "1.0", fontWeight: 700 }}>
            Investment Disclosure
          </h1>
        </div>
        <div style={{ height: "1px", background: "linear-gradient(to right, transparent, rgba(139,115,85,0.30) 30%, rgba(139,115,85,0.30) 70%, transparent)" }} />
      </section>

      {/* Content */}
      <section style={{ background: "#F8F4ED" }}>
        <div className="max-w-3xl mx-auto px-6 lg:px-8" style={{ paddingTop: "clamp(48px, 6vw, 80px)", paddingBottom: "clamp(64px, 8vw, 100px)" }}>

          {/* Notice */}
          <div className="flex gap-4" style={{ background: "rgba(139,115,85,0.08)", border: "1px solid rgba(139,115,85,0.20)", borderRadius: "14px", padding: "20px", marginBottom: "48px" }}>
            <AlertTriangle style={{ width: "18px", height: "18px", color: "#8B7355", flexShrink: 0, marginTop: "2px" }} />
            <p style={{ color: "#7A5C38", fontSize: "14px", fontFamily: F, lineHeight: "1.7" }}>
              This page contains important information about investment risks and regulatory considerations.
            </p>
          </div>

          {/* Sections */}
          <div style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
            {sections.map(({ title, body }) => (
              <div key={title} style={{ paddingBottom: "36px", borderBottom: "1px solid #E8E0D4" }}>
                <h2 className="font-serif" style={{ color: "#1A1A1A", fontSize: "20px", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "10px" }}>{title}</h2>
                <p style={{ color: "#5A5A5A", fontSize: "15px", fontFamily: F, lineHeight: "1.8" }}>{body}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "40px" }}>
            <Link href="/contact" className="inline-flex items-center gap-2 font-semibold transition-colors"
              style={{ color: "#8B7355", fontSize: "14px", fontFamily: F }}>
              Questions about disclosure? Contact us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
