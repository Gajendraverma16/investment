import Link from "next/link";
import Image from "next/image";
import { Property } from "@/types";
import { MapPin, Calendar, TrendingUp, ArrowRight } from "lucide-react";

const F = "var(--font-inter)";

export default function PropertyCard({ property }: { property: Property }) {
  const statusMap: Record<string, { label: string; bg: string; color: string; border: string }> = {
    "open":           { label: "Open for Investment", bg: "rgba(61,90,61,0.10)",   color: "#3D6B3D", border: "rgba(61,90,61,0.18)"   },
    "coming-soon":    { label: "Coming Soon",         bg: "rgba(139,107,61,0.10)", color: "#8B6A30", border: "rgba(139,107,61,0.18)" },
    "fully-invested": { label: "Fully Invested",      bg: "rgba(139,107,28,0.10)", color: "#8B6A1A", border: "rgba(139,107,28,0.18)" },
    "closed":         { label: "Closed",              bg: "rgba(100,100,100,0.10)",color: "#6B6B6B", border: "rgba(100,100,100,0.14)"},
    "completed":      { label: "Completed",           bg: "rgba(80,100,80,0.10)",  color: "#507050", border: "rgba(80,100,80,0.14)"  },
  };
  const s = statusMap[property.status] ?? statusMap["closed"];

  return (
    <div className="property-card-premium group flex flex-col">
      {/* Image */}
      <div style={{ position: "relative", height: "clamp(190px,22vw,230px)", overflow: "hidden", flexShrink: 0 }}>
        <Image
          src={property.image}
          alt={property.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Gradient overlay */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 35%, rgba(20,18,16,0.75) 100%)" }} />

        {/* Status badge */}
        <div style={{ position: "absolute", top: "12px", left: "14px" }}>
          <span style={{
            display: "inline-flex", alignItems: "center",
            padding: "4px 11px",
            borderRadius: "999px",
            fontSize: "9px", fontWeight: 700, letterSpacing: "0.16em",
            fontFamily: F,
            background: s.bg,
            color: s.color,
            border: `1px solid ${s.border}`,
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            textTransform: "uppercase",
          }}>
            {s.label}
          </span>
        </div>

        {/* Name + location overlay */}
        <div style={{ position: "absolute", bottom: "14px", left: "16px", right: "16px" }}>
          <h3 style={{ color: "#F5EDD8", fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "clamp(15px,1.6vw,18px)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: "1.2", marginBottom: "5px" }}>
            {property.name}
          </h3>
          <div className="flex items-center gap-1.5" style={{ color: "rgba(245,237,216,0.65)" }}>
            <MapPin style={{ width: "10px", height: "10px", flexShrink: 0 }} />
            <span style={{ fontSize: "11px", fontFamily: F }}>{property.location}</span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: "clamp(16px,2.5vw,20px)", flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Stats row */}
        <div className="grid grid-cols-3 gap-2" style={{ marginBottom: "clamp(14px,2vw,18px)" }}>
          <div style={{ textAlign: "center", padding: "10px 8px", background: "#F8F4ED", borderRadius: "10px", border: "1px solid #E8E0D4" }}>
            <TrendingUp style={{ width: "13px", height: "13px", color: "#9A9A9A", margin: "0 auto 4px" }} />
            <p style={{ color: "#9A9A9A", fontSize: "9px", letterSpacing: "0.08em", fontFamily: F, fontWeight: 600, textTransform: "uppercase", marginBottom: "2px" }}>Min</p>
            <p style={{ color: "#1A1A1A", fontWeight: 700, fontSize: "clamp(11px,1.1vw,12px)", fontFamily: F }}>₹{(property.minInvestment / 100000).toFixed(0)}L</p>
          </div>
          <div style={{ textAlign: "center", padding: "10px 8px", background: "#F8F4ED", borderRadius: "10px", border: "1px solid #E8E0D4" }}>
            <Calendar style={{ width: "13px", height: "13px", color: "#9A9A9A", margin: "0 auto 4px" }} />
            <p style={{ color: "#9A9A9A", fontSize: "9px", letterSpacing: "0.08em", fontFamily: F, fontWeight: 600, textTransform: "uppercase", marginBottom: "2px" }}>Duration</p>
            <p style={{ color: "#1A1A1A", fontWeight: 700, fontSize: "clamp(11px,1.1vw,12px)", fontFamily: F }}>{property.duration}</p>
          </div>
          <div style={{ textAlign: "center", padding: "10px 8px", background: "rgba(139,115,85,0.06)", borderRadius: "10px", border: "1px solid rgba(139,115,85,0.16)" }}>
            <TrendingUp style={{ width: "13px", height: "13px", color: "#8B7355", margin: "0 auto 4px" }} />
            <p style={{ color: "#9A9A9A", fontSize: "9px", letterSpacing: "0.08em", fontFamily: F, fontWeight: 600, textTransform: "uppercase", marginBottom: "2px" }}>Returns</p>
            <p style={{ color: "#8B7355", fontWeight: 700, fontSize: "clamp(11px,1.1vw,12px)", fontFamily: F }}>20% p.a.</p>
          </div>
        </div>

        {/* CTA */}
        <Link
          href={`/properties/${property.slug}`}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            width: "100%",
            padding: "13px 20px",
            borderRadius: "10px",
            background: "#1A1A1A",
            color: "#F8F4ED",
            fontFamily: F,
            fontWeight: 700,
            fontSize: "clamp(12px,1.2vw,13px)",
            letterSpacing: "0.01em",
            textDecoration: "none",
            minHeight: "48px",
            transition: "background 0.2s ease",
            marginTop: "auto",
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "#2A2A2A"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "#1A1A1A"; }}
        >
          View Details <ArrowRight style={{ width: "14px", height: "14px" }} />
        </Link>
      </div>
    </div>
  );
}
