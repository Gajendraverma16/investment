"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { X } from "lucide-react";

const navLinks: { href: string; label: string; external?: boolean }[] = [
  { href: "/",                 label: "Home"             },
  { href: "/investment-plans", label: "Investment Plans" },
  { href: "/calculator",       label: "Calculator"       },
  { href: "/properties",       label: "Properties"       },
  { href: "/why-dna",          label: "Why DNA"          },
  { href: "https://www.dnafinservs.com/", label: "DNA Finserv", external: true },
];

function HamburgerIcon() {
  return (
    <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true">
      <rect y="0"  width="18" height="1.8" rx="0.9" fill="rgba(248,244,237,0.90)" />
      <rect y="6"  width="13" height="1.8" rx="0.9" fill="rgba(248,244,237,0.70)" />
      <rect y="12" width="18" height="1.8" rx="0.9" fill="rgba(248,244,237,0.90)" />
    </svg>
  );
}

function DarkHamburgerIcon() {
  return (
    <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true">
      <rect y="0"  width="18" height="1.8" rx="0.9" fill="rgba(26,18,8,0.82)" />
      <rect y="6"  width="13" height="1.8" rx="0.9" fill="rgba(26,18,8,0.60)" />
      <rect y="12" width="18" height="1.8" rx="0.9" fill="rgba(26,18,8,0.82)" />
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen]         = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const pathname                = usePathname();
  const drawerRef               = useRef<HTMLDivElement>(null);

  /* Detect mobile/desktop */
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => {
      setIsMobile(e.matches);
      if (!e.matches) setOpen(false); // close drawer if resized to desktop
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent | TouchEvent) => {
      if (drawerRef.current && !drawerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    document.addEventListener("touchstart", handler, { passive: true });
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("touchstart", handler);
    };
  }, [open]);

  return (
    <>
      {/* ══════════════════════════════════════════
          DESKTOP NAV — only shown on lg+ (≥1024px)
      ══════════════════════════════════════════ */}
      <style>{`
        @media (max-width: 1023px) { .dna-desktop-nav { display: none !important; } }
        @media (min-width: 1024px) { .dna-mobile-header { display: none !important; } .dna-mobile-drawer { display: none !important; } }
      `}</style>

      {/* Desktop wrapper */}
      <div
        className="dna-desktop-nav"
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0,
          zIndex: 50,
          display: "flex",
          justifyContent: "center",
          paddingTop: "20px",
          pointerEvents: "none",
        }}
        aria-hidden={isMobile}
      >
        <nav
          role="navigation"
          aria-label="Desktop navigation"
          className="flex items-center justify-between transition-all duration-500"
          style={{
            pointerEvents: "auto",
            borderRadius: "999px",
            height: "52px",
            padding: "0 8px 0 20px",
            width: "min(1120px, calc(100vw - 40px))",
            background: scrolled ? "rgba(12,10,9,0.82)" : "rgba(12,10,9,0.62)",
            backdropFilter: "blur(32px) saturate(180%)",
            WebkitBackdropFilter: "blur(32px) saturate(180%)",
            border: "1px solid rgba(255,255,255,0.13)",
            borderTop: "1px solid rgba(255,255,255,0.22)",
            boxShadow: scrolled
              ? "0 8px 48px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.10)"
              : "0 4px 32px rgba(0,0,0,0.30), inset 0 1px 0 rgba(255,255,255,0.08)",
          }}
        >
          <Link href="/" className="flex items-center gap-2.5 shrink-0 mr-6">
            <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
              style={{ background: "linear-gradient(135deg, #8B7355, #A68B68)" }}>
              <span style={{ color: "#fff", fontSize: "12px", fontWeight: 800, fontFamily: "serif", letterSpacing: "-0.02em" }}>D</span>
            </div>
            <span className="text-sm font-semibold" style={{ color: "#F8F4ED", letterSpacing: "0.01em" }}>
              DNA Investment
            </span>
          </Link>

          <div className="flex items-center gap-0.5 flex-1 justify-center">
            {navLinks.map(link => {
              const isActive = !link.external && pathname === link.href;
              const cls = "relative px-4 py-1.5 rounded-full text-[13px] transition-all duration-200 font-medium";
              const st = {
                color: isActive ? "#1A1A1A" : "rgba(248,244,237,0.80)",
                background: isActive ? "linear-gradient(135deg, rgba(248,244,237,0.95), rgba(220,210,195,0.9))" : "transparent",
                boxShadow: isActive ? "0 1px 8px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.8)" : "none",
                letterSpacing: "0.01em", textDecoration: "none",
              };
              const hIn  = (e: React.MouseEvent) => { if (!isActive) { (e.currentTarget as HTMLElement).style.color="#F8F4ED"; (e.currentTarget as HTMLElement).style.background="rgba(255,255,255,0.10)"; } };
              const hOut = (e: React.MouseEvent) => { if (!isActive) { (e.currentTarget as HTMLElement).style.color="rgba(248,244,237,0.80)"; (e.currentTarget as HTMLElement).style.background="transparent"; } };
              return link.external
                ? <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={cls} style={st} onMouseEnter={hIn} onMouseLeave={hOut}>{link.label}</a>
                : <Link key={link.href} href={link.href} className={cls} style={st} onMouseEnter={hIn} onMouseLeave={hOut}>{link.label}</Link>;
            })}
          </div>

          <div className="flex items-center gap-1 shrink-0 ml-4">
            <Link href="/login" className="px-4 py-1.5 text-[13px] rounded-full transition-all duration-200 font-medium"
              style={{ color: "rgba(248,244,237,0.72)", letterSpacing: "0.01em" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color="#F8F4ED"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color="rgba(248,244,237,0.72)"; }}>
              Login
            </Link>
            <Link href="/register" className="inline-flex items-center gap-1.5 text-[13px] font-semibold rounded-full transition-all duration-200"
              style={{ background: "linear-gradient(135deg, #8B7355, #A68B68)", color: "#FFFFFF", padding: "8px 20px", letterSpacing: "0.01em", boxShadow: "0 2px 12px rgba(139,115,85,0.4)" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity="0.9"; (e.currentTarget as HTMLElement).style.transform="scale(1.02)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity="1"; (e.currentTarget as HTMLElement).style.transform="scale(1)"; }}>
              Start Investing →
            </Link>
          </div>
        </nav>
      </div>

      {/* ══════════════════════════════════════════
          MOBILE HEADER — only shown below 1024px
      ══════════════════════════════════════════ */}
      <header
        className="dna-mobile-header"
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0,
          zIndex: 9999,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingTop: "clamp(14px, 4vw, 20px)",
          paddingBottom: "clamp(10px, 3vw, 14px)",
          paddingLeft: "clamp(18px, 5vw, 24px)",
          paddingRight: "clamp(18px, 5vw, 24px)",
          pointerEvents: "auto",
          background: scrolled
            ? "rgba(10,8,6,0.75)"
            : "linear-gradient(to bottom, rgba(10,8,6,0.38) 0%, transparent 100%)",
          backdropFilter: scrolled ? "blur(20px) saturate(160%)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(20px) saturate(160%)" : "none",
          transition: "background 0.4s ease",
        }}
        aria-label="Mobile navigation header"
      >
        {/* Logo
            — text is dark when: page has a light hero (home, about, calculator,
              investment-plans, properties, why-dna, dna-finserv, dashboard, contact)
              AND the user hasn't scrolled yet (no dark backdrop).
            — text is white when scrolled (backdrop turns dark) or on dark-hero pages. */}
        {(() => {
          /* Pages whose hero background is LIGHT (ivory/white) */
          const lightHeroPages = ["/", "/calculator", "/investment-plans", "/properties", "/why-dna", "/about", "/dna-finserv", "/contact", "/dashboard", "/disclaimer", "/privacy", "/terms", "/investment-disclosure"];
          const isLightHero = lightHeroPages.some(p => pathname === p || pathname.startsWith(p + "/"));
          /* Use dark text only when NOT scrolled AND on a light-hero page */
          const useDark = isLightHero && !scrolled;
          return (
            <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none", pointerEvents: "auto" }}>
              <div style={{
                width: "36px", height: "36px", borderRadius: "10px",
                background: "linear-gradient(135deg, #8B7355, #A68B68)",
                boxShadow: "0 2px 12px rgba(139,115,85,0.35)",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}>
                <span style={{ color: "#fff", fontSize: "15px", fontWeight: 800, fontFamily: "serif", lineHeight: 1 }}>D</span>
              </div>
              <div>
                <p style={{
                  color: useDark ? "#1A1208" : "#F8F4ED",
                  fontSize: "14px", fontWeight: 700, letterSpacing: "0.01em",
                  lineHeight: 1.2, fontFamily: "var(--font-inter)", margin: 0,
                  transition: "color 0.35s ease",
                }}>
                  DNA Investment
                </p>
                <p style={{
                  color: useDark ? "rgba(26,18,8,0.50)" : "rgba(248,244,237,0.45)",
                  fontSize: "8.5px", letterSpacing: "0.22em", fontWeight: 600,
                  fontFamily: "var(--font-inter)", lineHeight: 1, marginTop: "2px",
                  textTransform: "uppercase",
                  transition: "color 0.35s ease",
                }}>
                  Real Estate
                </p>
              </div>
            </Link>
          );
        })()}

        {/* Hamburger — adapts to light/dark background */}
        {(() => {
          const lightHeroPages = ["/", "/calculator", "/investment-plans", "/properties", "/why-dna", "/about", "/dna-finserv", "/contact", "/dashboard", "/disclaimer", "/privacy", "/terms", "/investment-disclosure"];
          const isLightHero = lightHeroPages.some(p => pathname === p || pathname.startsWith(p + "/"));
          const useDark = isLightHero && !scrolled;
          return (
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={open}
              aria-controls="mobile-drawer"
              style={{
                width: "48px", height: "48px", borderRadius: "12px",
                background: useDark ? "rgba(26,18,8,0.10)" : "rgba(20,16,12,0.80)",
                border: useDark ? "1px solid rgba(26,18,8,0.18)" : "1px solid rgba(255,255,255,0.12)",
                display: "flex", alignItems: "center", justifyContent: "center",
                cursor: "pointer", flexShrink: 0,
                pointerEvents: "auto",
                WebkitTapHighlightColor: "transparent",
                touchAction: "manipulation",
                outline: "none", padding: 0,
                transition: "background 0.35s ease, border-color 0.35s ease",
              }}
            >
              {useDark ? <DarkHamburgerIcon /> : <HamburgerIcon />}
            </button>
          );
        })()}
      </header>

      {/* ══════════════════════════════════════════
          MOBILE FULL-SCREEN MENU
      ══════════════════════════════════════════ */}
      <div
        id="mobile-drawer"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className="dna-mobile-drawer dna-mobile-backdrop"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 10000,
          display: "flex",
          flexDirection: "column",
          background: "#0A0806",
          opacity: open ? 1 : 0,
          transform: open ? "translateY(0)" : "translateY(-12px)",
          pointerEvents: open ? "auto" : "none",
          transition: "opacity 0.32s cubic-bezier(0.4,0,0.2,1), transform 0.32s cubic-bezier(0.4,0,0.2,1)",
          overflowY: "auto",
          overflowX: "hidden",
          WebkitOverflowScrolling: "touch",
        } as React.CSSProperties}
      >
        {/* Subtle gold radial glow */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(139,115,85,0.12) 0%, transparent 65%)",
        }} />

        {/* Top bar — logo + close */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexShrink: 0,
          padding: "clamp(18px,5vw,24px) clamp(20px,6vw,28px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          position: "relative", zIndex: 1,
        }}>
          <Link href="/" onClick={() => setOpen(false)} style={{ display: "flex", alignItems: "center", gap: "12px", textDecoration: "none" }}>
            <div style={{
              width: "36px", height: "36px", borderRadius: "10px",
              background: "linear-gradient(135deg, #8B7355, #A68B68)",
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              boxShadow: "0 2px 12px rgba(139,115,85,0.35)",
            }}>
              <span style={{ color: "#fff", fontSize: "15px", fontWeight: 800, fontFamily: "serif", lineHeight: 1 }}>D</span>
            </div>
            <div>
              <p style={{ color: "#F5EDD8", fontSize: "15px", fontWeight: 700, fontFamily: "var(--font-inter)", margin: 0, lineHeight: 1.2 }}>DNA Investment</p>
              <p style={{ color: "rgba(248,244,237,0.38)", fontSize: "9px", letterSpacing: "0.22em", fontWeight: 600, fontFamily: "var(--font-inter)", textTransform: "uppercase", margin: "3px 0 0 0" }}>Real Estate Platform</p>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close navigation menu"
            style={{
              width: "44px", height: "44px", borderRadius: "12px",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.10)",
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", color: "rgba(248,244,237,0.70)", flexShrink: 0,
              WebkitTapHighlightColor: "transparent", touchAction: "manipulation", padding: 0,
              outline: "none",
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Nav links — full width, large touch targets */}
        <nav
          style={{ flex: 1, padding: "clamp(16px,4vw,28px) clamp(16px,5vw,24px)", position: "relative", zIndex: 1 }}
          aria-label="Mobile navigation"
        >
          {navLinks.map((link, i) => {
            const isActive = !link.external && pathname === link.href;
            const st: React.CSSProperties = {
              display: "flex", alignItems: "center", justifyContent: "space-between",
              width: "100%",
              padding: "clamp(16px,4vw,20px) clamp(16px,4vw,20px)",
              borderRadius: "14px",
              fontSize: "clamp(17px,4.5vw,20px)",
              fontWeight: isActive ? 700 : 400,
              fontFamily: "var(--font-inter)",
              letterSpacing: isActive ? "0em" : "0.01em",
              textDecoration: "none",
              minHeight: "clamp(58px,14vw,68px)",
              marginBottom: "4px",
              WebkitTapHighlightColor: "transparent",
              touchAction: "manipulation",
              color: isActive ? "#F5EDD8" : "rgba(248,244,237,0.55)",
              background: isActive ? "rgba(255,255,255,0.06)" : "transparent",
              borderBottom: i < navLinks.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
              borderTopLeftRadius: "0", borderTopRightRadius: "0",
              borderBottomLeftRadius: "0", borderBottomRightRadius: "0",
            };
            return link.external ? (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" style={st}>
                <span>{link.label}</span>
                <span style={{ color: "rgba(248,244,237,0.20)", fontSize: "13px" }}>↗</span>
              </a>
            ) : (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)} style={st}>
                <span>{link.label}</span>
                {isActive
                  ? <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#9A7228", display: "inline-block", flexShrink: 0 }} />
                  : <span style={{ color: "rgba(248,244,237,0.15)", fontSize: "18px", lineHeight: 1 }}>›</span>
                }
              </Link>
            );
          })}
        </nav>

        {/* Bottom CTAs */}
        <div style={{
          flexShrink: 0,
          padding: "clamp(16px,4vw,24px) clamp(16px,5vw,24px) clamp(32px,8vw,48px)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          display: "flex", flexDirection: "column", gap: "12px",
          position: "relative", zIndex: 1,
        }}>
          <Link href="/login" onClick={() => setOpen(false)} style={{
            display: "flex", alignItems: "center", justifyContent: "center",
            minHeight: "54px", borderRadius: "12px",
            border: "1px solid rgba(255,255,255,0.14)",
            color: "rgba(248,244,237,0.80)", fontSize: "15px", fontWeight: 500,
            fontFamily: "var(--font-inter)", textDecoration: "none",
            WebkitTapHighlightColor: "transparent", letterSpacing: "0.01em",
          }}>
            Login
          </Link>
          <Link href="/register" onClick={() => setOpen(false)} style={{
            display: "flex", alignItems: "center", justifyContent: "center",
            minHeight: "54px", borderRadius: "12px",
            background: "linear-gradient(135deg, #8B7355, #A68B68)",
            color: "#FFFFFF", fontSize: "15px", fontWeight: 700,
            fontFamily: "var(--font-inter)", textDecoration: "none",
            boxShadow: "0 6px 24px rgba(139,115,85,0.35)",
            WebkitTapHighlightColor: "transparent", letterSpacing: "0.01em",
          }}>
            Start Investing →
          </Link>

          {/* Fine print */}
          <p style={{
            color: "rgba(248,244,237,0.18)", fontSize: "9.5px", textAlign: "center",
            fontFamily: "var(--font-inter)", letterSpacing: "0.18em",
            textTransform: "uppercase", marginTop: "4px",
          }}>
            Premium Investment Platform · India
          </p>
        </div>
      </div>
    </>
  );
}
