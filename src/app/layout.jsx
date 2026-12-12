import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/seo/JsonLd";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";
import { getGaId } from "@/lib/analytics";
import { site } from "@/content/site";
import { about } from "@/content/about";
import { absoluteUrl, getSiteUrl, isIndexable } from "@/lib/site-url";
import { defaultOgImage } from "@/lib/seo";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

const defaultTitle = `${site.name} — ${site.descriptor}`;

export const metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: { default: defaultTitle, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: site.locale,
    title: defaultTitle,
    description: site.description,
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: site.description,
    images: [defaultOgImage.url],
  },
  // Indexing is the default, so a robots tag is only emitted where it must not
  // happen (non-production deployments). This also avoids a conflicting
  // "index" tag on 404 pages, where Next.js adds its own "noindex".
  ...(!isIndexable() && { robots: { index: false, follow: false } }),
  ...(process.env.GOOGLE_SITE_VERIFICATION && {
    verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  }),
};

export const viewport = {
  themeColor: "#f5ebdc",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": absoluteUrl("/#organization"),
      name: site.name,
      alternateName: site.fullName,
      ...(site.legalName && { legalName: site.legalName }),
      ...(site.foundingYear && { foundingDate: site.foundingYear }),
      founder: { "@type": "Person", name: about.founder.name, jobTitle: about.founder.role },
      description: site.description,
      url: absoluteUrl("/"),
      logo: absoluteUrl("/images/brand/anuratna-logo.png"),
      slogan: site.motto,
      ...(site.contact.email && { email: site.contact.email }),
      ...(site.contact.phone && { telephone: site.contact.phone.replace(/\s+/g, "") }),
      ...(site.contact.address && { address: site.contact.address }),
      ...(site.social.some((p) => p.href) && { sameAs: site.social.filter((p) => p.href).map((p) => p.href) }),
    },
    {
      "@type": "WebSite",
      "@id": absoluteUrl("/#website"),
      name: site.name,
      url: absoluteUrl("/"),
      inLanguage: site.language,
      publisher: { "@id": absoluteUrl("/#organization") },
    },
  ],
};

export default function RootLayout({ children }) {
  const gaId = getGaId();

  return (
    <html lang={site.language} className={`${cormorant.variable} ${jost.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only rounded-full bg-chilli px-5 py-2.5 text-cream focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer />
        <JsonLd data={organizationSchema} />
        {gaId && <GoogleAnalytics id={gaId} />}
      </body>
    </html>
  );
}
