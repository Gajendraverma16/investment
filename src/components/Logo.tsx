import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  /** pixel size of the square badge */
  size?: number;
  /** show "DNA Investment" wordmark next to badge */
  showWordmark?: boolean;
  /** wordmark colour — pass a css colour string */
  wordmarkColor?: string;
  /** sub-label colour */
  subColor?: string;
  /** optional href — defaults to "/" */
  href?: string;
  /** gap between badge and wordmark */
  gap?: number;
}

export default function Logo({
  size = 40,
  showWordmark = true,
  wordmarkColor = "#F8F4ED",
  subColor = "rgba(248,244,237,0.45)",
  href = "/",
  gap = 10,
}: LogoProps) {
  const wordmarkSize  = Math.round(size * 0.36);   // scales with badge
  const subLabelSize  = Math.round(size * 0.215);

  const badge = (
    <Image
      src="/logo.svg"
      alt="DNA Investment logo"
      width={size}
      height={size}
      priority
      style={{
        width:        size,
        height:       size,
        borderRadius: Math.round(size * 0.156),
        display:      "block",
        flexShrink:   0,
        boxShadow:    "0 2px 12px rgba(139,115,85,0.30)",
      }}
    />
  );

  const wordmark = showWordmark ? (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <span style={{
        color:       wordmarkColor,
        fontSize:    `${wordmarkSize}px`,
        fontWeight:  700,
        fontFamily:  "var(--font-inter), system-ui, sans-serif",
        letterSpacing: "-0.01em",
        lineHeight:  1.2,
        transition:  "color 0.35s ease",
      }}>
        DNA Investment
      </span>
      <span style={{
        color:         subColor,
        fontSize:      `${subLabelSize}px`,
        letterSpacing: "0.22em",
        fontWeight:    600,
        fontFamily:    "var(--font-inter), sans-serif",
        lineHeight:    1,
        marginTop:     "2px",
        textTransform: "uppercase",
        transition:    "color 0.35s ease",
      }}>
        Real Estate
      </span>
    </div>
  ) : null;

  return (
    <Link
      href={href}
      style={{
        display:     "inline-flex",
        alignItems:  "center",
        gap:         `${gap}px`,
        textDecoration: "none",
        flexShrink:  0,
      }}
      aria-label="DNA Investment — home"
    >
      {badge}
      {wordmark}
    </Link>
  );
}
