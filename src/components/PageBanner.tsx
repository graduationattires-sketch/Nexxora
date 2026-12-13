import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface PageBannerProps {
  title: string;
  subtitle: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
}

export function PageBanner({ title, subtitle, breadcrumbs }: PageBannerProps) {
  return (
    <section className="bg-[var(--color-forest)] text-[var(--color-on-dark)] border-b border-[var(--color-forest-border)]">
      <div className="nx-container py-12 lg:py-16 space-y-4">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--color-on-dark-muted)]">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            {breadcrumbs.map((item) => (
              <React.Fragment key={item.label}>
                <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                {item.href ? (
                  <Link href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-white font-medium">{item.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}
        <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.02em] text-white max-w-3xl leading-[1.15]">
          {title}
        </h1>
        <p className="text-base sm:text-lg text-[var(--color-on-dark-muted)] max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
