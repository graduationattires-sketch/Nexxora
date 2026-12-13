import React from 'react';
import Link from 'next/link';
import { ArrowUp, Mail, MapPin, MessageCircle } from 'lucide-react';
import type { PublicCompanySettings } from '@/lib/data';

export function buildWhatsAppHref(number: string, message?: string): string {
  const digits = number.replace(/[^0-9]/g, '');
  const text = encodeURIComponent(
    message || 'Hello Nexora International Exports, we would like to discuss a bulk garment inquiry.'
  );
  return `https://wa.me/${digits}?text=${text}`;
}

export function SiteFooter({ settings }: { settings: PublicCompanySettings }) {
  const whatsappHref = buildWhatsAppHref(settings.whatsappNumber);
  const year = new Date().getFullYear();

  const socialItems = [
    { label: 'LinkedIn', href: settings.linkedinUrl },
    { label: 'Instagram', href: settings.instagramUrl },
    { label: 'YouTube', href: settings.youtubeUrl },
    { label: 'Facebook', href: settings.facebookUrl },
  ].filter((item) => Boolean(item.href && item.href.trim().length > 0));

  return (
    <footer className="bg-[var(--color-forest-deep)] text-[var(--color-on-dark)] border-t border-[var(--color-forest-border)]">
      <div className="nx-container py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand Column */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-md bg-[var(--color-emerald)] text-white flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
                <path
                  d="M5 18V6l7 8 7-8v12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <div>
              <p className="font-display text-lg font-semibold tracking-tight text-white">
                NEXORA
              </p>
              <p className="text-xs text-[var(--color-on-dark-muted)]">
                International Exports
              </p>
            </div>
          </div>
          <p className="text-sm font-medium text-white">{settings.tagline}</p>
          <p className="text-sm text-[var(--color-on-dark-muted)] leading-relaxed">
            India-based ready-made garment manufacturer and export partner serving global wholesale,
            private-label, and institutional buyers.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-sm font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2.5 text-sm text-[var(--color-on-dark-muted)]">
            <li>
              <Link href="/about" className="hover:text-white transition-colors">
                About Nexora
              </Link>
            </li>
            <li>
              <Link href="/products" className="hover:text-white transition-colors">
                Product Catalogue
              </Link>
            </li>
            <li>
              <Link href="/capabilities" className="hover:text-white transition-colors">
                Manufacturing Capabilities
              </Link>
            </li>
            <li>
              <Link href="/quality-assurance" className="hover:text-white transition-colors">
                Quality Assurance
              </Link>
            </li>
            <li>
              <Link href="/our-process" className="hover:text-white transition-colors">
                Our Process
              </Link>
            </li>
          </ul>
        </div>

        {/* Our Services */}
        <div>
          <h3 className="text-sm font-semibold text-white mb-4">Our Services</h3>
          <ul className="space-y-2.5 text-sm text-[var(--color-on-dark-muted)]">
            <li>
              <Link href="/custom-manufacturing" className="hover:text-white transition-colors">
                Custom Manufacturing
              </Link>
            </li>
            <li>
              <Link href="/private-label" className="hover:text-white transition-colors">
                Private Label Manufacturing
              </Link>
            </li>
            <li>
              <Link href="/export-logistics" className="hover:text-white transition-colors">
                Export & Logistics
              </Link>
            </li>
            <li>
              <Link href="/industries" className="hover:text-white transition-colors">
                Industries We Serve
              </Link>
            </li>
            <li>
              <Link href="/request-quote" className="hover:text-white transition-colors">
                Request a Quote
              </Link>
            </li>
          </ul>
        </div>

        {/* Get in Touch */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-white">Get in Touch</h3>
          <ul className="space-y-3 text-sm text-[var(--color-on-dark-muted)]">
            <li>
              <a
                href={`mailto:${settings.businessEmail}`}
                className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 shrink-0 text-[var(--color-emerald-soft)]" aria-hidden="true" />
                <span>{settings.businessEmail}</span>
              </a>
            </li>
            <li>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <MessageCircle
                  className="w-4 h-4 shrink-0 text-[var(--color-emerald-soft)]"
                  aria-hidden="true"
                />
                <span>WhatsApp: {settings.phoneDisplay}</span>
              </a>
            </li>
            <li className="inline-flex items-start gap-2.5">
              <MapPin
                className="w-4 h-4 shrink-0 mt-0.5 text-[var(--color-emerald-soft)]"
                aria-hidden="true"
              />
              <span>
                {settings.cityState}, {settings.country}
              </span>
            </li>
          </ul>

          {socialItems.length > 0 && (
            <div className="pt-2">
              <p className="text-xs font-medium text-[var(--color-on-dark-muted)] mb-2">
                Follow Us
              </p>
              <div className="flex flex-wrap gap-2">
                {socialItems.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 text-xs rounded-md border border-[var(--color-forest-border)] text-[var(--color-on-dark-muted)] hover:text-white hover:border-[var(--color-emerald)] transition-colors"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[var(--color-forest-border)]">
        <div className="nx-container py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--color-on-dark-muted)]">
          <p>
            © {year} {settings.companyName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-conditions" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
            <a
              href="#top"
              aria-label="Back to top"
              className="w-9 h-9 rounded-full border border-[var(--color-forest-border)] inline-flex items-center justify-center text-[var(--color-on-dark-muted)] hover:text-white hover:border-[var(--color-emerald)] transition-colors"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
