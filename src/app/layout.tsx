import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { githubUrl, siteDescription, siteName, siteTitle, siteUrl } from "@/lib/site";

const dmSans = localFont({
  src: [
    { path: "./fonts/DMSans_400Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/DMSans_700Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-dm",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s — ZENVAYR",
  },
  description: siteDescription,
  applicationName: siteName,
  keywords: [
    "ZENVAYR",
    "software development",
    "AI solutions",
    "web development",
    "mobile app development",
    "AI automation",
    "UI/UX design",
    "Pakistan software company",
  ],
  authors: [{ name: "ZENVAYR" }],
  creator: "ZENVAYR",
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName,
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/media/ribbon.webp",
        width: 1254,
        height: 1254,
        alt: "ZENVAYR 3D blue ribbon logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/media/ribbon.webp"],
  },
  robots: { index: true, follow: true },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ZENVAYR",
  slogan: "Intelligent Software. Smarter Businesses.",
  description: siteDescription,
  url: siteUrl,
  logo: `${siteUrl}/media/ribbon.webp`,
  foundingLocation: { "@type": "Country", name: "Pakistan" },
  sameAs: [githubUrl],
  knowsAbout: [
    "Custom Web Development",
    "Mobile App Development",
    "AI Solutions and Automation",
    "UI/UX Design",
    "API Development and Integration",
    "Database and Cloud Solutions",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={dmSans.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        {children}
      </body>
    </html>
  );
}
