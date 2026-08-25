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

const F = { inter: "var(--font-inter)" };

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://dnainvestment.in";

export default function WhyDNAPage() {
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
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
        <div className="max-w-7xl mx-auto px-6 lg:px-16 relative z-10" style={{ paddingTop: "clamp(130px, 18vh, 180px)", paddingBottom: "clamp(64px, 8vw, 100px)" }}>
          <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.32em", fontWeight: 700, marginBottom: "20px", fontFamily: F.inter }} className="uppercase">Why DNA</p>
          <h1 className="font-serif" style={{ fontSize: "clamp(40px, 6vw, 72px)", color: "#F8F4ED", letterSpacing: "-0.04em", lineHeight: "1.0", fontWeight: 700, marginBottom: "20px" }}>
            Built Around Trust.<br />
            <span style={{ color: "#C9A87A", fontStyle: "italic" }}>Powered by Technology.</span>
          </h1>
          <p style={{ color: "rgba(248,244,237,0.55)", fontSize: "17px", maxWidth: "520px", lineHeight: "1.75", fontFamily: F.inter }}>
            DNA Investment is designed to provide a transparent, secure, and technology-driven experience for real-estate Investment.
          </p>
        </div>
        <div style={{ height: "1px", background: "linear-gradient(to right, transparent, rgba(139,115,85,0.30) 30%, rgba(139,115,85,0.30) 70%, transparent)" }} />
      </section>

      {/* ── CORE VALUES — editorial split grid ── */}
      <section style={{ background: "#FFFFFF" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-16" style={{ paddingTop: "clamp(64px, 8vw, 100px)", paddingBottom: "clamp(64px, 8vw, 100px)" }}>
          <div style={{ marginBottom: "clamp(40px, 5vw, 64px)" }}>
            <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.32em", fontWeight: 700, marginBottom: "16px", fontFamily: F.inter }} className="uppercase">Core Values</p>
            <h2 className="font-serif" style={{ fontSize: "clamp(30px, 4vw, 52px)", color: "#1A1A1A", letterSpacing: "-0.04em", lineHeight: "1.05", fontWeight: 700, maxWidth: "560px" }}>
              The principles that guide everything we do.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { Icon: Shield,     title: "Transparency",         desc: "Clear information and applicable terms. No hidden fees or surprises." },
              { Icon: TrendingUp, title: "Real Assets",          desc: "Opportunities connected to Colony projects with tangible value." },
              { Icon: Smartphone, title: "Technology",           desc: "Digital investment experience with tracking, visibility, and convenience." },
              { Icon: Users,      title: "Professional Process", desc: "Clear steps from opportunity discovery to investment to exit." },
              { Icon: FileText,   title: "Documentation",        desc: "Complete legal documentation and agreements for every investment." },
              { Icon: Lock,       title: "Security",             desc: "Industry-standard security measures to protect your investments and data." },
            ].map(({ Icon, title, desc }) => (
              <div key={title} style={{ background: "#F8F4ED", border: "1px solid #E8E0D4", borderRadius: "16px", padding: "28px 24px" }}>
                <div style={{ width: "44px", height: "44px", background: "rgba(139,115,85,0.10)", border: "1px solid rgba(139,115,85,0.22)", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px" }}>
                  <Icon style={{ width: "20px", height: "20px", color: "#8B7355" }} />
                </div>
                <h3 style={{ color: "#1A1A1A", fontSize: "16px", fontWeight: 700, marginBottom: "8px", fontFamily: F.inter, letterSpacing: "-0.01em" }}>{title}</h3>
                <p style={{ color: "#6B6B6B", fontSize: "13px", lineHeight: "1.75", fontFamily: F.inter }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INVESTMENT JOURNEY — dark timeline ── */}
      <section style={{ background: "#0F0F0F" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-16" style={{ paddingTop: "clamp(64px, 8vw, 100px)", paddingBottom: "clamp(64px, 8vw, 100px)" }}>
          <div style={{ marginBottom: "clamp(40px, 5vw, 64px)" }}>
            <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.32em", fontWeight: 700, marginBottom: "16px", fontFamily: F.inter }} className="uppercase">Process</p>
            <h2 className="font-serif" style={{ fontSize: "clamp(30px, 4vw, 52px)", color: "#F8F4ED", letterSpacing: "-0.04em", lineHeight: "1.05", fontWeight: 700 }}>
              Your Investment Journey
            </h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "800px" }}>
            {[
              { n: "01", title: "Discover Opportunities",  desc: "Explore plans and available properties. Use our calculator to understand potential returns." },
              { n: "02", title: "Understand Terms",         desc: "Review investment terms and documentation. All information is transparent and accessible." },
              { n: "03", title: "Calculate & Plan",         desc: "Model different scenarios and plan your investment strategy with our calculator." },
              { n: "04", title: "Apply & Invest",           desc: "Complete your application through our secure digital platform with proper documentation." },
              { n: "05", title: "Track Investment",         desc: "Monitor progress through your digital dashboard with regular updates." },
              { n: "06", title: "Exit & Returns",           desc: "Receive returns according to investment terms and the exit structure in your agreement." },
            ].map(({ n, title, desc }) => (
              <div key={n} className="flex items-start gap-5" style={{ padding: "20px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <span style={{ color: "rgba(201,168,122,0.50)", fontSize: "13px", fontWeight: 800, fontFamily: F.inter, letterSpacing: "0.05em", minWidth: "36px", marginTop: "2px" }}>{n}</span>
                <div>
                  <h3 style={{ color: "#F8F4ED", fontSize: "16px", fontWeight: 600, fontFamily: F.inter, marginBottom: "5px" }}>{title}</h3>
                  <p style={{ color: "rgba(248,244,237,0.45)", fontSize: "13px", lineHeight: "1.75", fontFamily: F.inter }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DNA ECOSYSTEM ── */}
      <section style={{ background: "#F8F4ED" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-16" style={{ paddingTop: "clamp(64px, 8vw, 100px)", paddingBottom: "clamp(64px, 8vw, 100px)" }}>
          <div className="text-center" style={{ marginBottom: "clamp(40px, 5vw, 64px)" }}>
            <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.32em", fontWeight: 700, marginBottom: "16px", fontFamily: F.inter }} className="uppercase">Ecosystem</p>
            <h2 className="font-serif" style={{ fontSize: "clamp(28px, 3.5vw, 48px)", color: "#1A1A1A", letterSpacing: "-0.04em", fontWeight: 700 }}>The DNA Ecosystem</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {[
              { Icon: Building,   title: "DNA Fintech",   sub: "Parent technology ecosystem", desc: "Digital infrastructure and innovation backbone.", dark: false },
              { Icon: TrendingUp, title: "DNA Investment", sub: "Investment platform",  desc: "Connects investors with structured Investment opportunities.", dark: true  },
              { Icon: Shield,     title: "DNA Finserv",   sub: "Financial partner",           desc: "Provides financial support and services.", dark: false },
            ].map(({ Icon, title, sub, desc, dark }) => (
              <div key={title} style={{ background: dark ? "#1A1A1A" : "#FFFFFF", border: dark ? "none" : "1px solid #E8E0D4", borderRadius: "20px", padding: "32px 28px", textAlign: "center" }}>
                <div style={{ width: "52px", height: "52px", background: dark ? "rgba(201,168,122,0.15)" : "rgba(139,115,85,0.08)", border: dark ? "1px solid rgba(201,168,122,0.25)" : "1px solid rgba(139,115,85,0.18)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
                  <Icon style={{ width: "22px", height: "22px", color: "#8B7355" }} />
                </div>
                <h3 className="font-serif" style={{ fontSize: "20px", fontWeight: 700, color: dark ? "#F8F4ED" : "#1A1A1A", marginBottom: "6px", letterSpacing: "-0.02em" }}>{title}</h3>
                <p style={{ color: dark ? "rgba(201,168,122,0.60)" : "#8B7355", fontSize: "10px", letterSpacing: "0.14em", fontFamily: F.inter, fontWeight: 700, marginBottom: "12px" }} className="uppercase">{sub}</p>
                <p style={{ color: dark ? "rgba(248,244,237,0.50)" : "#6B6B6B", fontSize: "14px", fontFamily: F.inter, lineHeight: "1.7" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRUST FEATURES ── */}
      <section style={{ background: "#FFFFFF" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-16" style={{ paddingTop: "clamp(64px, 8vw, 100px)", paddingBottom: "clamp(64px, 8vw, 100px)" }}>
          <div style={{ marginBottom: "clamp(40px, 5vw, 60px)" }}>
            <p style={{ color: "#8B7355", fontSize: "10px", letterSpacing: "0.32em", fontWeight: 700, marginBottom: "16px", fontFamily: F.inter }} className="uppercase">Security</p>
            <h2 className="font-serif" style={{ fontSize: "clamp(28px, 3.5vw, 48px)", color: "#1A1A1A", letterSpacing: "-0.04em", fontWeight: 700 }}>Trust & Security Features</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl">
            {[
              { title: "Transparent Information", desc: "Clear and accessible investment details, terms, and conditions." },
              { title: "Investment Tracking",     desc: "Digital tracking of investments with regular updates and reporting." },
              { title: "Clear Terms",             desc: "Well-defined investment terms in legally binding agreements." },
              { title: "Customer Support",        desc: "Dedicated support for all investment-related queries." },
              { title: "Secure Platform",         desc: "Industry-standard security for data protection and transactions." },
              { title: "Legal Compliance",        desc: "All investments comply with applicable legal requirements." },
            ].map(({ title, desc }) => (
              <div key={title} className="flex gap-4" style={{ padding: "18px 20px", background: "#F8F4ED", border: "1px solid #E8E0D4", borderRadius: "12px" }}>
                <CheckCircle style={{ width: "18px", height: "18px", color: "#5A8A5A", flexShrink: 0, marginTop: "2px" }} />
                <div>
                  <p style={{ color: "#1A1A1A", fontWeight: 600, fontSize: "14px", fontFamily: F.inter, marginBottom: "3px" }}>{title}</p>
                  <p style={{ color: "#6B6B6B", fontSize: "13px", fontFamily: F.inter, lineHeight: "1.6" }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: "#0A0807", position: "relative", overflow: "hidden" }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 50% at 50% 60%, rgba(139,115,85,0.09) 0%, transparent 70%)" }} />
        <div className="max-w-7xl mx-auto px-6 lg:px-16 text-center relative z-10" style={{ paddingTop: "clamp(80px, 12vw, 140px)", paddingBottom: "clamp(80px, 12vw, 140px)" }}>
          <h2 className="font-serif" style={{ fontSize: "clamp(36px, 5vw, 64px)", color: "#F8F4ED", letterSpacing: "-0.04em", fontWeight: 700, lineHeight: "1.0", marginBottom: "20px" }}>
            Experience the DNA Difference
          </h2>
          <p style={{ color: "rgba(248,244,237,0.50)", fontSize: "17px", marginBottom: "40px", fontFamily: F.inter, maxWidth: "480px", margin: "0 auto 40px" }}>
            Start your investment journey with a platform built around trust and technology.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/investment-plans" className="inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-300 hover:scale-[1.02]"
              style={{ background: "linear-gradient(135deg, #8B7355, #A68B68)", color: "#FFFFFF", fontSize: "15px", padding: "14px 32px", fontFamily: F.inter, boxShadow: "0 6px 28px rgba(139,115,85,0.30)" }}>
              Explore Investment Plans <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/properties" className="inline-flex items-center justify-center gap-2 font-medium rounded-full border transition-all duration-300 hover:bg-white/10"
              style={{ borderColor: "rgba(248,244,237,0.20)", color: "rgba(248,244,237,0.80)", fontSize: "15px", padding: "14px 32px", fontFamily: F.inter }}>
              View Properties
            </Link>
          </div>
        </div>
      </section>

    </main>
    </>
  );
}
