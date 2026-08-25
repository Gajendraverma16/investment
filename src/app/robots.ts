import { MetadataRoute } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://dnainvestment.in";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          "/investment-plans",
          "/calculator",
          "/properties",
          "/why-dna",
          "/dna-finserv",
          "/about",
          "/contact",
          "/terms",
          "/privacy",
          "/disclaimer",
          "/investment-disclosure",
        ],
        disallow: [
          "/admin",
          "/dashboard",
          "/api/",
          "/login",
          "/register",
          "/forgot-password",
          "/_next/",
          "/static/",
        ],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}
