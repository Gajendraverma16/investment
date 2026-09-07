import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import dynamic from "next/dynamic";

/* Skip SSR entirely — avoids style/content hydration mismatch */
const WhatsAppButton = dynamic(() => import("@/components/WhatsAppButton"), {
  ssr: false,
});

// All public/investor pages get Navbar + Footer via this group layout.
export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Skip to main content — accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-white focus:text-text-dark focus:font-semibold focus:text-sm focus:shadow-deep"
      >
        Skip to main content
      </a>
      <Navbar />
      <div id="main-content" tabIndex={-1}>
        {children}
      </div>
      <Footer />
      {/* Global floating WhatsApp contact button */}
      <WhatsAppButton />
    </>
  );
}
