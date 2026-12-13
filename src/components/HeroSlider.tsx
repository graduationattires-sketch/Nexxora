'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export interface HeroSlideItem {
  eyebrow?: string;
  headline: string;
  subheadline: string;
  description: string;
  imageUrl: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
}

export function HeroSlider({ slides }: { slides: HeroSlideItem[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const safeSlides = slides.length > 0 ? slides : [];
  const active = safeSlides[index] ?? safeSlides[0];
  if (!active) return null;

  const prev = () => setIndex((i) => (i - 1 + safeSlides.length) % safeSlides.length);
  const next = () => setIndex((i) => (i + 1) % safeSlides.length);

  useEffect(() => {
    if (safeSlides.length < 2 || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(next, 8000);
    return () => window.clearInterval(timer);
  }, [index, paused, safeSlides.length]);

  return (
    <section
      className="relative bg-[var(--color-forest-deep)] text-[var(--color-on-dark)] overflow-hidden"
      aria-label="Featured manufacturing capabilities"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <div className="relative min-h-[540px] lg:min-h-[600px] flex items-center">
        {/* Background Factory Photograph */}
        <Image
          key={active.imageUrl || index}
          src={active.imageUrl || '/images/hero-factory.jpg'}
          alt={active.headline}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center nx-hero-image"
        />

        {/* Deep Forest Gradient Scrim for WCAG AAA Text Legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(13,37,30,0.95) 0%, rgba(17,49,40,0.88) 42%, rgba(17,49,40,0.45) 72%, rgba(13,37,30,0.22) 100%)',
          }}
          aria-hidden="true"
        />

        <div className="nx-container relative z-10 py-16 lg:py-24">
          <div key={index} className="max-w-2xl space-y-5 nx-hero-copy" aria-live="polite">
            {active.eyebrow ? (
              <p className="text-xs sm:text-sm font-medium text-[var(--color-on-dark-muted)]">
                {active.eyebrow}
              </p>
            ) : null}

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-[-0.02em] text-white">
              {active.headline}
            </h1>

            <p className="font-display text-xl sm:text-2xl text-[var(--color-on-dark)] font-medium leading-snug">
              {active.subheadline}
            </p>

            <p className="text-base text-[var(--color-on-dark-muted)] max-w-xl leading-relaxed">
              {active.description}
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-3.5">
              <Link href={active.primaryCtaHref} className="nx-btn-primary">
                <span>{active.primaryCtaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href={active.secondaryCtaHref}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full border border-[var(--color-on-dark-muted)]/60 text-white font-medium text-[0.9375rem] hover:bg-white/10 transition-colors"
              >
                <span>{active.secondaryCtaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Slide Controls */}
        {safeSlides.length > 1 && (
          <div className="absolute bottom-6 right-6 z-10 flex items-center gap-3 bg-[var(--color-forest-deep)]/85 backdrop-blur-sm border border-[var(--color-forest-border)] px-3.5 py-2 rounded-full">
            <span className="text-xs font-medium tabular-nums text-[var(--color-on-dark)]">
              {String(index + 1).padStart(2, '0')} / {String(safeSlides.length).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous hero slide"
                className="w-9 h-9 rounded-full border border-[var(--color-forest-border)] inline-flex items-center justify-center text-white hover:bg-[var(--color-emerald)] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next hero slide"
                className="w-9 h-9 rounded-full border border-[var(--color-forest-border)] inline-flex items-center justify-center text-white hover:bg-[var(--color-emerald)] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
