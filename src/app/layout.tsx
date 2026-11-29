import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: `${site.displayName} | Senior Product Engineer`,
  description:
    "Senior Product Engineer specialising in full-stack development, AI engineering, RAG applications, and Playwright automation. Available for senior roles and freelance projects.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${site.displayName} | Senior Product Engineer`,
    description:
      "Full-stack, AI engineering, and Playwright automation. Enterprise SaaS experience with verified project evidence.",
    url: site.siteUrl,
    siteName: site.displayName,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `${site.displayName} — Senior Product Engineer portfolio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.displayName} | Senior Product Engineer`,
    description:
      "Full-stack, AI engineering, and Playwright automation for senior roles and client projects.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.displayName,
    jobTitle: site.role,
    url: site.siteUrl,
    email: site.email,
    telephone: site.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressCountry: "IN",
    },
    sameAs: [site.linkedin, site.github],
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
