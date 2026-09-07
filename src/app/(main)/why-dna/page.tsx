import type { Metadata } from "next";
import Link from "next/link";
import { Shield, TrendingUp, Smartphone, Users, FileText, Lock, CheckCircle, Building, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Why DNA Investment | Real Estate Investment in Indore",
  description:
    "Discover why DNA Investment stands apart — real assets, full transparency, technology-backed tracking and legal compliance. The trusted real estate investment platform in Indore.",
  alternates: { canonical: "/why-dna" },
  openGraph: {
    title: "Why DNA Investment | Trusted Real Estate Investment in Indore",
    description:
      "Built around trust, transparency and technology. DNA Investment provides verified real estate investment opportunities in Indore.",
    url: "/why-dna",
    type: "website",
  },
};

const F = "var(--font-inter)";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://dnainvestment.in";

export default function WhyDNAPage() {
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home",       item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Why DNA Investment", item: `${BASE_URL}/why-dna` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <main style={{ backgroundColor: "#F8F4ED", color: "#1A1A1A" }}>

        {/* ── HERO ── */}
        <section style={{ background: "#0A0807", position: "relative", overflow: "hidden" }}>
          <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 60% at 80% 40%, rgba(139,115,85,0.11) 0%, transparent 65%)" }} />
          <div
            className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 relative z-10"
            style={{ paddingTop: "clamp(96px,15vh,136px)", paddingBottom: "clamp(48px,6vw,80px)" }}
          >
            <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.32em", fontWeight: 700, marginBottom: "16px", fontFamily: F }} className="uppercase">Why DNA</p>
            <h1 className="font-serif" style={{ fontSize: "clamp(30px,5vw,72px)", color: "#F8F4ED", letterSpacing: "-0.03em", lineHeight: "1.05", fontWeight: 700, marginBottom: "16px" }}>
              Built Around Trust.<br />
              <span style={{ color: "#C9A87A", fontStyle: "italic" }}>Powered by Technology.</span>
            </h1>
            <p style={{ color: "rgba(248,244,237,0.55)", fontSize: "clamp(14px,1.2vw,17px)", maxWidth: "520px", lineHeight: "1.7", fontFamily: F }}>
              DNA Investment is designed to provide a transparent, secure, and technology-driven experience for real-estate investment.
            </p>
          </div>
          <div style={{ height: "1px", background: "linear-gradient(to right, transparent, rgba(139,115,85,0.30) 30%, rgba(139,115,85,0.30) 70%, transparent)" }} />
        </section>

        {/* ── CORE VALUES ── */}
        <section style={{ background: "#FFFFFF" }}>
          <div
            className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16"
            style={{ paddingTop: "clamp(56px,8vw,96px)", paddingBottom: "clamp(56px,8vw,96px)" }}
          >
            <div style={{ marginBottom: "clamp(36px,5vw,60px)" }}>
              <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.32em", fontWeight: 700, marginBottom: "14px", fontFamily: F }} className="uppercase">Core Values</p>
              <h2 className="font-serif" style={{ fontSize: "clamp(26px,4vw,52px)", color: "#1A1A1A", letterSpacing: "-0.04em", lineHeight: "1.05", fontWeight: 700, maxWidth: "540px" }}>
                The principles that guide everything we do.
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {[
                { Icon: Shield,     title: "Transparency",         desc: "Clear information and applicable terms. No hidden fees or surprises." },
                { Icon: TrendingUp, title: "Real Assets",          desc: "Opportunities connected to Colony projects with tangible value." },
                { Icon: Smartphone, title: "Technology",           desc: "Digital investment experience with tracking, visibility, and convenience." },
                { Icon: Users,      title: "Professional Process", desc: "Clear steps from opportunity discovery to investment to exit." },
                { Icon: FileText,   title: "Documentation",        desc: "Complete legal documentation and agreements for every investment." },
                { Icon: Lock,       title: "Security",             desc: "Industry-standard security measures to protect your investments and data." },
              ].map(({ Icon, title, desc }) => (
                <div
                  key={title}
                  className="card-lift"
                  style={{ background: "#F8F4ED", border: "1px solid #E8E0D4", borderRadius: "16px", padding: "clamp(22px,3vw,28px)" }}
                >
                  <div style={{ width: "44px", height: "44px", background: "rgba(139,115,85,0.10)", border: "1px solid rgba(139,115,85,0.20)", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "18px" }}>
                    <Icon style={{ width: "20px", height: "20px", color: "#8B7355" }} />
                  </div>
                  <h3 style={{ color: "#1A1A1A", fontSize: "clamp(14px,1.3vw,16px)", fontWeight: 700, marginBottom: "7px", fontFamily: F, letterSpacing: "-0.01em" }}>{title}</h3>
                  <p style={{ color: "#6B6B6B", fontSize: "clamp(12px,1.1vw,13px)", lineHeight: "1.75", fontFamily: F }}>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── INVESTMENT JOURNEY ── */}
        <section style={{ background: "#0F0F0F" }}>
          <div
            className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16"
            style={{ paddingTop: "clamp(56px,8vw,96px)", paddingBottom: "clamp(56px,8vw,96px)" }}
          >
            <div style={{ marginBottom: "clamp(36px,5vw,60px)" }}>
              <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.32em", fontWeight: 700, marginBottom: "14px", fontFamily: F }} className="uppercase">Process</p>
              <h2 className="font-serif" style={{ fontSize: "clamp(26px,4vw,52px)", color: "#F8F4ED", letterSpacing: "-0.04em", lineHeight: "1.05", fontWeight: 700 }}>
                Your Investment Journey
              </h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0", maxWidth: "760px" }}>
              {[
                { n: "01", title: "Discover Opportunities",  desc: "Explore plans and available properties. Use our calculator to understand potential returns." },
                { n: "02", title: "Understand Terms",        desc: "Review investment terms and documentation. All information is transparent and accessible." },
                { n: "03", title: "Calculate & Plan",        desc: "Model different scenarios and plan your investment strategy with our calculator." },
                { n: "04", title: "Apply & Invest",          desc: "Complete your application through our secure digital platform with proper documentation." },
                { n: "05", title: "Track Investment",        desc: "Monitor progress through your digital dashboard with regular updates." },
                { n: "06", title: "Exit & Returns",          desc: "Receive returns according to investment terms and the exit structure in your agreement." },
              ].map(({ n, title, desc }) => (
                <div
                  key={n}
                  className="flex items-start gap-5"
                  style={{ padding: "clamp(18px,2.5vw,22px) 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}
                >
                  <span style={{ color: "rgba(201,168,122,0.45)", fontSize: "13px", fontWeight: 800, fontFamily: F, letterSpacing: "0.05em", minWidth: "36px", marginTop: "2px", flexShrink: 0 }}>{n}</span>
                  <div>
                    <h3 style={{ color: "#F8F4ED", fontSize: "clamp(14px,1.4vw,16px)", fontWeight: 600, fontFamily: F, marginBottom: "4px" }}>{title}</h3>
                    <p style={{ color: "rgba(248,244,237,0.45)", fontSize: "clamp(12px,1.1vw,13px)", lineHeight: "1.75", fontFamily: F }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── DNA ECOSYSTEM ── */}
        <section style={{ background: "#F8F4ED" }}>
          <div
            className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16"
            style={{ paddingTop: "clamp(56px,8vw,96px)", paddingBottom: "clamp(56px,8vw,96px)" }}
          >
            <div className="text-center" style={{ marginBottom: "clamp(36px,5vw,60px)" }}>
              <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.32em", fontWeight: 700, marginBottom: "14px", fontFamily: F }} className="uppercase">Ecosystem</p>
              <h2 className="font-serif" style={{ fontSize: "clamp(24px,3.5vw,48px)", color: "#1A1A1A", letterSpacing: "-0.04em", fontWeight: 700 }}>
                The DNA Ecosystem
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 max-w-4xl mx-auto">
              {[
                { Icon: Building,   title: "DNA Fintech",   sub: "Parent technology ecosystem", desc: "Digital infrastructure and innovation backbone.", dark: false },
                { Icon: TrendingUp, title: "DNA Investment", sub: "Investment platform",         desc: "Connects investors with structured investment opportunities.", dark: true  },
                { Icon: Shield,     title: "DNA Finserv",   sub: "Financial partner",           desc: "Provides financial support and services.", dark: false },
              ].map(({ Icon, title, sub, desc, dark }) => (
                <div
                  key={title}
                  className={dark ? "" : "card-lift"}
                  style={{
                    background: dark ? "#1A1A1A" : "#FFFFFF",
                    border: dark ? "none" : "1px solid #E8E0D4",
                    borderRadius: "20px",
                    padding: "clamp(24px,3.5vw,32px) clamp(20px,3vw,28px)",
                    textAlign: "center",
                  }}
                >
                  <div style={{ width: "52px", height: "52px", background: dark ? "rgba(201,168,122,0.15)" : "rgba(139,115,85,0.08)", border: dark ? "1px solid rgba(201,168,122,0.25)" : "1px solid rgba(139,115,85,0.18)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 18px" }}>
                    <Icon style={{ width: "22px", height: "22px", color: "#8B7355" }} />
                  </div>
                  <h3 className="font-serif" style={{ fontSize: "clamp(17px,1.8vw,20px)", fontWeight: 700, color: dark ? "#F8F4ED" : "#1A1A1A", marginBottom: "5px", letterSpacing: "-0.02em" }}>{title}</h3>
                  <p style={{ color: dark ? "rgba(201,168,122,0.60)" : "#8B7355", fontSize: "9px", letterSpacing: "0.14em", fontFamily: F, fontWeight: 700, marginBottom: "10px", textTransform: "uppercase" }}>{sub}</p>
                  <p style={{ color: dark ? "rgba(248,244,237,0.50)" : "#6B6B6B", fontSize: "clamp(12px,1.1vw,14px)", fontFamily: F, lineHeight: "1.7" }}>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TRUST & SECURITY ── */}
        <section style={{ background: "#FFFFFF" }}>
          <div
            className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16"
            style={{ paddingTop: "clamp(56px,8vw,96px)", paddingBottom: "clamp(56px,8vw,96px)" }}
          >
            <div style={{ marginBottom: "clamp(32px,4.5vw,56px)" }}>
              <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.32em", fontWeight: 700, marginBottom: "14px", fontFamily: F }} className="uppercase">Security</p>
              <h2 className="font-serif" style={{ fontSize: "clamp(24px,3.5vw,48px)", color: "#1A1A1A", letterSpacing: "-0.04em", fontWeight: 700 }}>
                Trust &amp; Security Features
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl">
              {[
                { title: "Transparent Information", desc: "Clear and accessible investment details, terms, and conditions." },
                { title: "Investment Tracking",     desc: "Digital tracking of investments with regular updates and reporting." },
                { title: "Clear Terms",             desc: "Well-defined investment terms in legally binding agreements." },
                { title: "Customer Support",        desc: "Dedicated support for all investment-related queries." },
                { title: "Secure Platform",         desc: "Industry-standard security for data protection and transactions." },
                { title: "Legal Compliance",        desc: "All investments comply with applicable legal requirements." },
              ].map(({ title, desc }) => (
                <div
                  key={title}
                  className="flex gap-4 card-lift"
                  style={{ padding: "clamp(16px,2vw,20px)", background: "#F8F4ED", border: "1px solid #E8E0D4", borderRadius: "12px" }}
                >
                  <CheckCircle style={{ width: "18px", height: "18px", color: "#5A8A5A", flexShrink: 0, marginTop: "2px" }} />
                  <div>
                    <p style={{ color: "#1A1A1A", fontWeight: 600, fontSize: "clamp(13px,1.2vw,14px)", fontFamily: F, marginBottom: "3px" }}>{title}</p>
                    <p style={{ color: "#6B6B6B", fontSize: "clamp(12px,1.1vw,13px)", fontFamily: F, lineHeight: "1.6" }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section style={{ background: "#0A0807", position: "relative", overflow: "hidden" }}>
          <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 50% at 50% 60%, rgba(139,115,85,0.09) 0%, transparent 70%)" }} />
          <div
            className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 text-center relative z-10"
            style={{ paddingTop: "clamp(64px,10vw,120px)", paddingBottom: "clamp(64px,10vw,120px)" }}
          >
            <h2 className="font-serif" style={{ fontSize: "clamp(26px,4.5vw,60px)", color: "#F8F4ED", letterSpacing: "-0.04em", fontWeight: 700, lineHeight: "1.05", marginBottom: "16px" }}>
              Experience the DNA Difference
            </h2>
            <p style={{ color: "rgba(248,244,237,0.50)", fontSize: "clamp(14px,1.3vw,17px)", marginBottom: "36px", fontFamily: F, maxWidth: "440px", margin: "0 auto 36px", lineHeight: "1.7" }}>
              Start your investment journey with a platform built around trust and technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/investment-plans"
                className="btn-hover-gold inline-flex items-center justify-center gap-2 font-semibold rounded-full w-full sm:w-auto"
                style={{ fontSize: "clamp(13px,1.2vw,15px)", padding: "14px 32px", fontFamily: F, minHeight: "52px", maxWidth: "240px" }}
              >
                Explore Investment Plans <ArrowRight style={{ width: "16px", height: "16px" }} />
              </Link>
              <Link href="/properties"
                className="btn-hover-outline-ivory inline-flex items-center justify-center gap-2 font-medium rounded-full w-full sm:w-auto"
                style={{ fontSize: "clamp(13px,1.2vw,15px)", padding: "14px 32px", fontFamily: F, minHeight: "52px", maxWidth: "200px" }}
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
