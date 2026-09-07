import Link from "next/link";
import { Mail, Phone, MapPin, Shield, FileText } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ background: "#0F0F0F", color: "#F8F4ED" }}>
      <div
        className="max-w-7xl mx-auto"
        style={{
          paddingLeft: "clamp(20px, 5vw, 48px)",
          paddingRight: "clamp(20px, 5vw, 48px)",
        }}
      >

        {/* ── Main grid ── */}
        <div
          style={{
            borderBottom: "1px solid rgba(248,244,237,0.08)",
            paddingTop: "clamp(48px, 8vw, 96px)",
            paddingBottom: "clamp(48px, 8vw, 96px)",
            display: "grid",
            gridTemplateColumns: "repeat(1, 1fr)",
            gap: "clamp(40px, 6vw, 64px)",
          }}
          className="footer-grid"
        >

          {/* Brand column */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-3"
              style={{ marginBottom: "clamp(20px, 3vw, 40px)", display: "inline-flex" }}
            >
              <div
                className="flex items-center justify-center shrink-0"
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "6px",
                  background: "linear-gradient(135deg, #8B7355, #A68B68)",
                }}
              >
                <span
                  className="font-serif font-bold"
                  style={{ color: "#1A1A1A", fontSize: "18px" }}
                >
                  D
                </span>
              </div>
              <div>
                <p
                  className="font-semibold"
                  style={{
                    color: "#F8F4ED",
                    fontSize: "clamp(15px, 1.5vw, 18px)",
                    lineHeight: "1.2",
                  }}
                >
                  DNA Investment
                </p>
                <p
                  style={{
                    color: "rgba(248,244,237,0.38)",
                    fontSize: "10px",
                    letterSpacing: "0.20em",
                    fontWeight: 600,
                    marginTop: "2px",
                  }}
                  className="uppercase"
                >
                  Real Estate Platform
                </p>
              </div>
            </Link>

            <p
              style={{
                color: "rgba(248,244,237,0.55)",
                fontSize: "clamp(13px, 1.3vw, 15px)",
                lineHeight: "1.9",
                maxWidth: "320px",
                marginBottom: "clamp(20px, 3vw, 36px)",
              }}
            >
              Premium Investment platform. Transparent plans, verified assets,
              structured returns.
            </p>

            {/* Contact info */}
            <div
              style={{ display: "flex", flexDirection: "column", gap: "clamp(10px, 1.5vw, 16px)" }}
            >
              {[
                { Icon: Mail,   text: "dnafinserv252@gmail.com"                        },
                { Icon: Phone,  text: "+91 98260 78890"                                 },
                { Icon: Phone,  text: "+91 97136 66304"                                 },
                { Icon: MapPin, text: "M-3 Shagun Tower, Vijay Nagar, Indore (M.P.)"   },
              ].map(({ Icon, text }) => (
                <div
                  key={text}
                  className="flex items-start gap-4"
                  style={{
                    color: "rgba(248,244,237,0.48)",
                    fontSize: "clamp(12px, 1.2vw, 14px)",
                  }}
                >
                  <Icon
                    className="shrink-0"
                    style={{ color: "#8B7355", width: "14px", height: "14px", marginTop: "2px" }}
                  />
                  <span style={{ lineHeight: "1.5" }}>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Link columns wrapper — 3 cols on sm, stays 3 on md ── */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "clamp(28px, 5vw, 48px)",
            }}
            className="footer-links-grid"
          >

            {/* Invest */}
            <div>
              <h4
                style={{
                  color: "rgba(248,244,237,0.45)",
                  fontSize: "10px",
                  letterSpacing: "0.35em",
                  fontWeight: 700,
                  marginBottom: "clamp(16px, 2.5vw, 28px)",
                  fontFamily: "var(--font-inter)",
                }}
                className="uppercase"
              >
                Invest
              </h4>
              <ul style={{ display: "flex", flexDirection: "column", gap: "clamp(10px, 1.5vw, 18px)" }}>
                {[
                  { href: "/investment-plans",                 label: "Investment Plans"   },
                  { href: "/investment-plans#direct-cash",    label: "Direct Cash"        },
                  { href: "/investment-plans#emi-investment",  label: "EMI Investment"     },
                  { href: "/investment-plans#partnership",    label: "50/50 Partnership"  },
                  { href: "/investment-plans#profile",        label: "Profile Investment" },
                  { href: "/properties",                      label: "Properties"         },
                  { href: "/calculator",                      label: "Calculator"         },
                ].map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="transition-colors duration-200 hover:text-champagne"
                      style={{
                        color: "rgba(248,244,237,0.65)",
                        fontSize: "clamp(13px, 1.2vw, 15px)",
                      }}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4
                style={{
                  color: "rgba(248,244,237,0.45)",
                  fontSize: "10px",
                  letterSpacing: "0.35em",
                  fontWeight: 700,
                  marginBottom: "clamp(16px, 2.5vw, 28px)",
                  fontFamily: "var(--font-inter)",
                }}
                className="uppercase"
              >
                Company
              </h4>
              <ul style={{ display: "flex", flexDirection: "column", gap: "clamp(10px, 1.5vw, 18px)" }}>
                {[
                  { href: "/about",                           label: "About Us",    external: false },
                  { href: "/why-dna",                         label: "Why DNA",     external: false },
                  { href: "https://www.dnafinservs.com/",     label: "DNA Finserv", external: true  },
                  { href: "/contact",                         label: "Contact Us",  external: false },
                  { href: "/dashboard",                       label: "Dashboard",   external: false },
                  { href: "/login",                           label: "Login",       external: false },
                  { href: "/register",                        label: "Register",    external: false },
                ].map(({ href, label, external }) => (
                  <li key={href}>
                    {external ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors duration-200 hover:text-champagne"
                        style={{
                          color: "rgba(248,244,237,0.65)",
                          fontSize: "clamp(13px, 1.2vw, 15px)",
                          textDecoration: "none",
                        }}
                      >
                        {label}
                      </a>
                    ) : (
                      <Link
                        href={href}
                        className="transition-colors duration-200 hover:text-champagne"
                        style={{
                          color: "rgba(248,244,237,0.65)",
                          fontSize: "clamp(13px, 1.2vw, 15px)",
                        }}
                      >
                        {label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Legal column — full-width row on mobile, separate on desktop */}
          <div>
            <h4
              style={{
                color: "rgba(248,244,237,0.45)",
                fontSize: "10px",
                letterSpacing: "0.35em",
                fontWeight: 700,
                marginBottom: "clamp(16px, 2.5vw, 28px)",
                fontFamily: "var(--font-inter)",
              }}
              className="uppercase"
            >
              Legal
            </h4>
            <ul style={{ display: "flex", flexDirection: "column", gap: "clamp(10px, 1.5vw, 18px)", marginBottom: "clamp(24px, 3.5vw, 48px)" }}>
              {[
                { href: "/terms",                 label: "Terms of Service"      },
                { href: "/privacy",               label: "Privacy Policy"        },
                { href: "/disclaimer",            label: "Disclaimer"            },
                { href: "/investment-disclosure", label: "Investment Disclosure" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="transition-colors duration-200 hover:text-champagne"
                    style={{
                      color: "rgba(248,244,237,0.65)",
                      fontSize: "clamp(13px, 1.2vw, 15px)",
                    }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {[
                { Icon: Shield,   t: "Legally Structured" },
                { Icon: FileText, t: "Fully Documented"   },
              ].map(({ Icon, t }) => (
                <div
                  key={t}
                  className="flex items-center gap-3"
                  style={{ color: "rgba(248,244,237,0.38)", fontSize: "clamp(12px, 1.1vw, 14px)" }}
                >
                  <Icon className="w-4 h-4 shrink-0" style={{ color: "#8B7355" }} />
                  {t}
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* ── Disclaimer ── */}
        <div
          style={{
            paddingTop: "clamp(20px, 3vw, 36px)",
            paddingBottom: "clamp(20px, 3vw, 36px)",
            borderBottom: "1px solid rgba(248,244,237,0.06)",
          }}
        >
          <p
            style={{
              color: "rgba(248,244,237,0.32)",
              fontSize: "clamp(11px, 1.1vw, 13px)",
              lineHeight: "1.9",
            }}
          >
            <span style={{ color: "rgba(248,244,237,0.55)", fontWeight: 600 }}>
              Disclaimer:
            </span>{" "}
            Investments are subject to market risks. Returns shown are illustrative
            based on applicable investment terms — not guaranteed unless stated in a
            legally binding agreement. Read all offer documents carefully.
          </p>
        </div>

        {/* ── Bottom bar ── */}
        <div
          style={{
            paddingTop: "clamp(16px, 2.5vw, 32px)",
            paddingBottom: "clamp(16px, 2.5vw, 32px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
          }}
          className="footer-bottom"
        >
          <p style={{ color: "rgba(248,244,237,0.45)", fontSize: "clamp(12px, 1.1vw, 14px)", textAlign: "center" }}>
            © {new Date().getFullYear()} DNA Investment. All rights reserved.
          </p>
          <p
            style={{
              color: "rgba(248,244,237,0.28)",
              fontSize: "clamp(10px, 0.9vw, 12px)",
              letterSpacing: "0.15em",
              textAlign: "center",
            }}
            className="uppercase"
          >
            Premium Investment Platform · India
          </p>
        </div>

      </div>
    </footer>
  );
}
