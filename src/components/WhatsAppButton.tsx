"use client";

/* All CSS lives in globals.css — no inline <style> to avoid hydration mismatch */

const WA_NUMBER  = "919826078890";
const WA_MESSAGE = encodeURIComponent(
  "Hello DNA Investment, I would like to know more about your investment opportunities."
);
const WA_URL = `https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`;

function WhatsAppIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="white"
      aria-hidden="true"
      style={{ width: "28px", height: "28px", display: "block", flexShrink: 0 }}
    >
      <path d="M12.001 2C6.478 2 2 6.477 2 12c0 1.821.487 3.53 1.338 5.014L2.002 22l5.137-1.318A9.956 9.956 0 0 0 12 22c5.523 0 10-4.478 10-10S17.523 2 12.001 2Zm0 1.8a8.2 8.2 0 1 1 0 16.4 8.18 8.18 0 0 1-4.162-1.138l-.298-.176-3.08.79.816-2.983-.196-.31A8.17 8.17 0 0 1 3.8 12a8.2 8.2 0 0 1 8.2-8.2Z" />
      <path d="M8.528 7.364c-.198-.44-.407-.449-.595-.457L7.27 6.9c-.17 0-.446.064-.68.321-.234.257-.893.872-.893 2.126s.915 2.465 1.043 2.636c.128.17 1.774 2.832 4.38 3.859 2.168.855 2.607.685 3.077.642.47-.043 1.516-.62 1.73-1.219.213-.6.213-.111.15-1.219-.063-.17-.235-.256-.491-.384-.256-.128-1.516-.748-1.75-.833-.234-.085-.406-.128-.577.128-.171.257-.662.833-.81 1.004-.149.17-.298.192-.554.064-.256-.128-1.079-.397-2.056-1.27-.76-.678-1.274-1.516-1.423-1.772-.148-.257-.016-.395.113-.523.115-.114.256-.299.384-.449.128-.15.17-.257.256-.427.085-.17.042-.32-.021-.449-.064-.128-.577-1.393-.793-1.91Z" />
    </svg>
  );
}

export default function WhatsAppButton() {
  return (
    <div
      className="wa-wrapper"
      style={{
        position:       "fixed",
        bottom:         "24px",
        right:          "24px",
        zIndex:         9990,
        width:          "58px",
        height:         "58px",
        display:        "flex",
        alignItems:     "center",
        justifyContent: "center",
      }}
    >
      {/* Tooltip */}
      <span className="wa-tip" role="tooltip">Chat on WhatsApp</span>

      {/* Wide outer ring */}
      <span
        className="wa-ring-2"
        style={{
          position:     "absolute",
          inset:        0,
          borderRadius: "50%",
          background:   "rgba(37,211,102,0.20)",
          pointerEvents:"none",
        }}
      />

      {/* Tight inner ring */}
      <span
        className="wa-ring-1"
        style={{
          position:     "absolute",
          inset:        0,
          borderRadius: "50%",
          background:   "rgba(37,211,102,0.36)",
          pointerEvents:"none",
        }}
      />

      {/* Button — solid WhatsApp green */}
      <a
        href={WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with DNA Investment on WhatsApp"
        className="wa-btn"
        style={{
          position:       "relative",
          zIndex:         1,
          display:        "flex",
          alignItems:     "center",
          justifyContent: "center",
          width:          "58px",
          height:         "58px",
          borderRadius:   "50%",
          background:     "#25D366",
          border:         "none",
          textDecoration: "none",
          outline:        "none",
          cursor:         "pointer",
          flexShrink:     0,
        }}
      >
        <WhatsAppIcon />
      </a>
    </div>
  );
}
