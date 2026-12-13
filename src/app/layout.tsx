import type { Metadata } from 'next';
import Script from 'next/script';
import { getCompanySettings } from '@/lib/data';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.nexoraexports.com';

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getCompanySettings();
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${settings.companyName} | Garment Manufacturer & Exporter from India`,
      template: `%s | ${settings.companyName}`,
    },
    description:
      'Nexora International Exports — Your Product Team in India. B2B ready-made garment manufacturing, custom apparel, private-label production, and global export.',
    keywords: [
      'garment manufacturer India',
      'apparel exporter India',
      'private label garment manufacturing',
      'B2B clothing manufacturer',
      'custom uniform manufacturer India',
      'bulk polo shirt manufacturer',
      'Nexora International Exports',
    ],
    openGraph: {
      type: 'website',
      siteName: settings.companyName,
      title: `${settings.companyName} — ${settings.tagline}`,
      description:
        'India-based ready-made garment manufacturer and export partner for wholesale buyers, private-label brands, and institutional uniform distributors.',
      images: [{ url: '/images/hero-factory.jpg', width: 1408, height: 768, alt: settings.companyName }],
    },
    verification: settings.gscVerificationCode
      ? { google: settings.gscVerificationCode }
      : undefined,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getCompanySettings();
  const ga4Id = settings.ga4MeasurementId?.trim();

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: settings.companyName,
    url: siteUrl,
    slogan: settings.tagline,
    email: settings.businessEmail,
    telephone: settings.phoneDisplay,
    address: {
      '@type': 'PostalAddress',
      streetAddress: settings.addressLine,
      addressLocality: settings.cityState,
      addressCountry: 'IN',
    },
  };

  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[var(--color-canvas)] text-[var(--color-ink)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md focus:bg-[var(--color-forest)] focus:text-[var(--color-on-dark)]"
        >
          Skip to main content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        {ga4Id ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${ga4Id.replace(/'/g, '')}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
