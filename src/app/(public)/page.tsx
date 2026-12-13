import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Cog,
  Globe2,
  GraduationCap,
  Layers,
  Lightbulb,
  MessageCircle,
  MessageSquare,
  Package,
  Plane,
  ShieldCheck,
  Shirt,
  Sparkles,
  Tag,
} from 'lucide-react';
import { HeroSlider, type HeroSlideItem } from '@/components/HeroSlider';
import { GarmentIllustration } from '@/components/GarmentIllustration';
import { WorldTradeMap } from '@/components/WorldTradeMap';
import { buildWhatsAppHref } from '@/components/SiteFooter';
import {
  getActiveCategories,
  getCmsSection,
  getCompanySettings,
} from '@/lib/data';

export const dynamic = 'force-dynamic';

const SERVICE_ICONS = [Lightbulb, Layers, Tag, ShieldCheck, Globe2];
const PROCESS_ICONS = [MessageSquare, Shirt, Cog, Package, Plane];
const PROCESS_IMAGES = ['/images/about-shirts-rack.jpg', '/images/cat-shirts-casual.jpg', '/images/capabilities-floor.jpg', '/images/private-label-tags.jpg', '/images/export-coverage-map.png'];
const INDUSTRY_IMAGES = ['/images/cat-shirts-casual.jpg', '/images/about-shirts-rack.jpg', '/images/capabilities-floor.jpg', '/images/quality-inspection.jpg', '/images/private-label-tags.jpg'];
const WHY_IMAGES = ['/images/capabilities-floor.jpg', '/images/cat-shirts-casual.jpg', '/images/quality-inspection.jpg', '/images/export-coverage-map.png'];
const INDUSTRY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  shirt: Shirt,
  shield: ShieldCheck,
  graduation: GraduationCap,
  building: Building2,
  briefcase: Briefcase,
};

export default async function HomePage() {
  const [
    categories,
    settings,
    heroCms,
    aboutCms,
    capabilitiesCms,
    privateLabelCms,
    qaCms,
    processCms,
    industriesCms,
    exportCms,
    whyCms,
    ctaCms,
  ] = await Promise.all([
    getActiveCategories(),
    getCompanySettings(),
    getCmsSection<{ slides: HeroSlideItem[] }>('hero_slides'),
    getCmsSection<{
      imageUrl: string;
      ctaLabel: string;
      ctaHref: string;
      highlights: string[];
    }>('about_intro'),
    getCmsSection<{
      imageUrl: string;
      ctaLabel: string;
      ctaHref: string;
      checkpoints: string[];
    }>('capabilities_section'),
    getCmsSection<{
      label: string;
      imageUrl: string;
      ctaLabel: string;
      ctaHref: string;
    }>('private_label_card'),
    getCmsSection<{
      label: string;
      imageUrl: string;
      ctaLabel: string;
      ctaHref: string;
    }>('qa_card'),
    getCmsSection<{
      steps: Array<{ step: string; title: string; description: string }>;
    }>('process_steps'),
    getCmsSection<{
      items: Array<{ name: string; icon: string }>;
    }>('industries'),
    getCmsSection<{
      ctaLabel: string;
      ctaHref: string;
      regions: string[];
    }>('export_capabilities'),
    getCmsSection<{
      pillars: Array<{ title: string; description: string }>;
      note?: string;
    }>('why_nexora'),
    getCmsSection<{
      ctaLabel: string;
      ctaHref: string;
      imageUrl: string;
    }>('cta_banner'),
  ]);

  const featuredCategories = categories.filter((c) => c.isFeatured).slice(0, 6);
  const displayCategories = featuredCategories.length > 0 ? featuredCategories : categories.slice(0, 6);
  const whatsappHref = buildWhatsAppHref(settings.whatsappNumber);

  return (
    <>
      {/* 1. Hero Section */}
      <HeroSlider slides={heroCms.content.slides ?? []} />

      {/* 2. Company Introduction (About Nexora) */}
      <section className="nx-scroll-reveal py-16 lg:py-20 bg-[var(--color-canvas)] border-b border-[var(--color-border)]">
        <div className="nx-container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-4 relative aspect-[4/3] rounded-[var(--radius-md)] overflow-hidden border border-[var(--color-border)] bg-[var(--color-stone)]">
            <Image
              src={aboutCms.content.imageUrl || '/images/about-shirts-rack.jpg'}
              alt="Ready-made garments manufactured by Nexora International Exports"
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold text-[var(--color-emerald)]">About Nexora</p>
            <h2 className="font-display text-3xl sm:text-[2.125rem] font-semibold text-[var(--color-forest)] leading-[1.18]">
              {aboutCms.title}
            </h2>
            <p className="text-[var(--color-ink-secondary)] leading-relaxed">
              {aboutCms.subtitle}
            </p>
            <div className="pt-2">
              <Link
                href={aboutCms.content.ctaHref || '/about'}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-forest)] hover:text-[var(--color-emerald)] transition-colors"
              >
                <span>{aboutCms.content.ctaLabel || 'Know More About Us'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-3 border-t lg:border-t-0 lg:border-l border-[var(--color-border)] pt-6 lg:pt-0 lg:pl-8">
            <ul className="space-y-4">
              {(aboutCms.content.highlights ?? []).map((item, idx) => {
                const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
                return (
                  <li key={item} className="flex items-center gap-3.5 text-sm font-medium text-[var(--color-ink)]">
                    <span className="w-9 h-9 rounded-full bg-[var(--color-stone)] border border-[var(--color-border)] flex items-center justify-center shrink-0 text-[var(--color-forest)]">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Main Product Categories */}
      <section className="nx-scroll-reveal py-16 lg:py-20 bg-[var(--color-surface)] border-b border-[var(--color-border)]">
        <div className="nx-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3 space-y-4">
            <p className="text-xs font-semibold text-[var(--color-emerald)]">Our Products</p>
            <h2 className="font-display text-3xl font-semibold text-[var(--color-forest)] leading-tight">
              Garments for Every Market.
            </h2>
            <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed">
              Explore our {categories.length} customizable B2B apparel categories engineered for
              bulk wholesale, private-label retail, and institutional programs.
            </p>
            <div className="pt-2">
              <Link href="/products" className="nx-btn-primary text-sm">
                <span>View All Categories</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5">
            {displayCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/products/${cat.slug}`}
                className="group rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-canvas)] overflow-hidden hover:border-[var(--color-emerald)] transition-colors flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-[var(--color-stone)] overflow-hidden">
                  {cat.imageUrl ? (
                    <Image
                      src={cat.imageUrl}
                      alt={cat.name}
                      fill
                      sizes="(max-width: 640px) 50vw, 25vw"
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  ) : (
                    <GarmentIllustration variant={cat.illustrationKey} />
                  )}
                </div>
                <div className="p-3.5 sm:p-4 flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-forest)]">
                    {cat.name}
                  </span>
                  <ArrowRight
                    className="w-4 h-4 shrink-0 text-[var(--color-ink-muted)] group-hover:text-[var(--color-emerald)]"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Manufacturing Capabilities (Dark Contrast Band) */}
      <section className="nx-scroll-reveal py-16 lg:py-20 bg-[var(--color-forest)] text-[var(--color-on-dark)]">
        <div className="nx-container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs font-semibold text-[var(--color-emerald-soft)]">Our Capabilities</p>
            <h2 className="font-display text-3xl sm:text-[2.125rem] font-semibold text-white leading-[1.18]">
              {capabilitiesCms.title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-on-dark-muted)] leading-relaxed">
              {capabilitiesCms.subtitle}
            </p>
            <div className="pt-2">
              <Link
                href={capabilitiesCms.content.ctaHref || '/capabilities'}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-white text-[var(--color-forest)] font-semibold text-sm hover:bg-[var(--color-stone)] transition-colors"
              >
                <span>{capabilitiesCms.content.ctaLabel || 'Our Capabilities'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative aspect-[16/10] rounded-[var(--radius-md)] overflow-hidden border border-[var(--color-forest-border)]">
            <Image
              src={capabilitiesCms.content.imageUrl || '/images/capabilities-floor.jpg'}
              alt="Nexora garment manufacturing production floor in India"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-3">
            <ul className="space-y-3.5">
              {(capabilitiesCms.content.checkpoints ?? []).map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-[var(--color-on-dark)]">
                  <CheckCircle2
                    className="w-5 h-5 shrink-0 text-[var(--color-emerald-soft)] mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5 & 6. Custom Manufacturing & Private Label + Quality Assurance */}
      <section className="nx-scroll-reveal py-16 lg:py-20 bg-[var(--color-canvas)] border-b border-[var(--color-border)]">
        <div className="nx-container grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Private Label & Custom Card */}
          <div className="nx-card overflow-hidden grid grid-cols-1 sm:grid-cols-12">
            <div className="sm:col-span-5 relative min-h-[220px] bg-[var(--color-stone)]">
              <Image
                src={privateLabelCms.content.imageUrl || '/images/private-label-tags.jpg'}
                alt="Custom woven neck label and hangtag private-label manufacturing"
                fill
                sizes="(max-width: 640px) 100vw, 240px"
                className="object-cover"
              />
            </div>
            <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-[var(--color-emerald)]">
                  {privateLabelCms.content.label || 'Custom & Private Label'}
                </p>
                <h2 className="font-display text-2xl font-semibold text-[var(--color-forest)] leading-snug">
                  {privateLabelCms.title}
                </h2>
                <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                  {privateLabelCms.subtitle}
                </p>
              </div>
              <div>
                <Link
                  href={privateLabelCms.content.ctaHref || '/private-label'}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-forest)] hover:text-[var(--color-emerald)]"
                >
                  <span>{privateLabelCms.content.ctaLabel || 'Explore Custom Manufacturing'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Quality Assurance Card */}
          <div className="nx-card overflow-hidden grid grid-cols-1 sm:grid-cols-12">
            <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-4 order-2 sm:order-1">
              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-[var(--color-emerald)]">
                  {qaCms.content.label || 'Quality Assurance'}
                </p>
                <h2 className="font-display text-2xl font-semibold text-[var(--color-forest)] leading-snug">
                  {qaCms.title}
                </h2>
                <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                  {qaCms.subtitle}
                </p>
              </div>
              <div>
                <Link
                  href={qaCms.content.ctaHref || '/quality-assurance'}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-forest)] hover:text-[var(--color-emerald)]"
                >
                  <span>{qaCms.content.ctaLabel || 'Our Quality Process'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="sm:col-span-5 relative min-h-[220px] bg-[var(--color-stone)] order-1 sm:order-2">
              <Image
                src={qaCms.content.imageUrl || '/images/quality-inspection.jpg'}
                alt="Garment measurement and inline quality inspection"
                fill
                sizes="(max-width: 640px) 100vw, 240px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. Our Manufacturing Process */}
      <section className="nx-scroll-reveal py-16 lg:py-20 bg-[var(--color-surface)] border-b border-[var(--color-border)]">
        <div className="nx-container space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-[var(--color-emerald)]">Our Process</p>
              <h2 className="font-display text-3xl font-semibold text-[var(--color-forest)]">
                {processCms.title}
              </h2>
              <p className="text-sm sm:text-base text-[var(--color-ink-secondary)]">
                {processCms.subtitle}
              </p>
            </div>
            <Link
              href="/our-process"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-forest)] hover:text-[var(--color-emerald)] shrink-0"
            >
              <span>View Full Workflow</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="nx-process-track grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-3">
            {(processCms.content.steps ?? []).map((item, idx) => {
              const Icon = PROCESS_ICONS[idx % PROCESS_ICONS.length];
              return (
                <article
                  key={item.step}
                  className="nx-process-step group relative flex flex-col overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-canvas)] border border-[var(--color-border)]"
                >
                  <div className="nx-process-photo relative aspect-[16/10] overflow-hidden">
                    <Image src={PROCESS_IMAGES[idx % PROCESS_IMAGES.length]} alt={`Nexora workflow: ${item.title}`} fill sizes="(max-width: 1024px) 50vw, 20vw" className="object-cover nx-photo-hover" />
                    <span className="absolute left-3 top-3 px-3 py-1 rounded-full bg-[var(--color-forest)] text-white text-xs font-semibold">Step {item.step}</span>
                  </div>
                  <div className="p-4 sm:p-5 flex flex-col flex-1">
                    <div className="nx-process-node flex items-center justify-between">
                      <span className="nx-process-icon relative z-10 w-12 h-12 rounded-full bg-[var(--color-surface)] border border-[var(--color-border-strong)] flex items-center justify-center text-[var(--color-forest)] transition-colors">
                        <Icon className="w-5 h-5" strokeWidth={1.7} aria-hidden="true" />
                      </span>
                      <span className="font-display text-3xl leading-none text-[var(--color-stone-deep)] group-hover:text-[var(--color-emerald)] transition-colors tabular-nums">{String(item.step).padStart(2, '0')}</span>
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-[var(--color-ink)]">{item.title}</h3>
                    <p className="mt-2 text-xs sm:text-sm text-[var(--color-ink-secondary)] leading-relaxed flex-1">{item.description}</p>
                    <div className="nx-process-progress mt-4 h-1 w-full rounded-full bg-[var(--color-stone)] overflow-hidden" aria-hidden="true"><span className="block h-full w-0 bg-[var(--color-emerald)] transition-[width] duration-500 group-hover:w-full" /></div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8 & 9. Industries We Serve + International Export Capabilities */}
      <section className="nx-scroll-reveal py-16 lg:py-20 bg-[var(--color-canvas)] border-b border-[var(--color-border)]">
        <div className="nx-container space-y-12">
          {/* Industries Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 space-y-3">
              <p className="text-xs font-semibold text-[var(--color-emerald)]">Industries We Serve</p>
              <h2 className="font-display text-3xl font-semibold text-[var(--color-forest)] leading-tight">
                {industriesCms.title}
              </h2>
              <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                {industriesCms.subtitle}
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-5 gap-3.5">
              {(industriesCms.content.items ?? []).map((ind, industryIdx) => {
                const Icon = INDUSTRY_ICONS[ind.icon] ?? Briefcase;
                return (
                  <Link
                    key={ind.name}
                    href="/industries"
                    className="nx-industry-tile group relative min-h-[190px] rounded-[var(--radius-md)] bg-[var(--color-surface)] border border-[var(--color-border)] flex flex-col justify-end overflow-hidden"
                  >
                    <div className="absolute inset-0">
                      <Image src={INDUSTRY_IMAGES[industryIdx % INDUSTRY_IMAGES.length]} alt="" fill sizes="(max-width: 640px) 50vw, 16vw" className="object-cover nx-photo-hover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-forest-deep)]/90 via-[var(--color-forest)]/15 to-transparent" />
                    </div>
                    <span className="nx-industry-icon absolute right-3 top-3 z-10 w-11 h-11 rounded-full bg-[var(--color-canvas)] flex items-center justify-center text-[var(--color-forest)] transition-colors">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="relative z-10 p-3 pr-8 text-left text-xs sm:text-sm font-semibold text-white leading-snug">{ind.name}</span>
                    <ArrowRight className="nx-industry-arrow absolute right-3 bottom-3 w-4 h-4 text-[var(--color-emerald)] opacity-0" aria-hidden="true" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Export Map + Capabilities Callout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-8">
              <WorldTradeMap />
            </div>
            <div className="lg:col-span-4 rounded-[var(--radius-md)] bg-[var(--color-forest)] text-[var(--color-on-dark)] p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold text-[var(--color-emerald-soft)]">
                  Export & Logistics
                </p>
                <h2 className="font-display text-2xl sm:text-[1.75rem] font-semibold text-white leading-snug">
                  {exportCms.title}
                </h2>
                <p className="text-sm text-[var(--color-on-dark-muted)] leading-relaxed">
                  {exportCms.subtitle}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(exportCms.content.regions ?? []).map((region) => (
                  <span
                    key={region}
                    className="px-2.5 py-1 text-xs rounded-full bg-[var(--color-forest-muted)] border border-[var(--color-forest-border)] text-[var(--color-on-dark)]"
                  >
                    {region}
                  </span>
                ))}
              </div>
              <div>
                <Link
                  href={exportCms.content.ctaHref || '/export-logistics'}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[var(--color-emerald)] hover:bg-[var(--color-emerald-hover)] text-white text-sm font-medium transition-colors"
                >
                  <span>{exportCms.content.ctaLabel || 'Learn More'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Why Choose Nexora */}
      <section className="nx-scroll-reveal py-16 lg:py-20 bg-[var(--color-surface)] border-b border-[var(--color-border)]">
        <div className="nx-container space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-semibold text-[var(--color-emerald)]">Why Choose Nexora</p>
            <h2 className="font-display text-3xl font-semibold text-[var(--color-forest)]">
              {whyCms.title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-ink-secondary)]">
              {whyCms.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {(whyCms.content.pillars ?? []).map((pillar, idx) => {
              const Icons = [Award, Sparkles, ClipboardCheck, Globe2];
              const Icon = Icons[idx % Icons.length];
              return (
                <Link
                  key={pillar.title}
                  href={['/capabilities', '/custom-manufacturing', '/quality-assurance', '/export-logistics'][idx]}
                  className={`nx-why-card nx-why-card-${idx + 1} group relative min-h-[390px] p-4 rounded-[var(--radius-md)] bg-[var(--color-canvas)] border border-[var(--color-border)] flex flex-col overflow-hidden`}
                >
                  <div className="nx-why-visual relative aspect-[16/9] mb-5 flex items-center justify-center rounded-[var(--radius-sm)] overflow-hidden" aria-hidden="true">
                    <Image src={WHY_IMAGES[idx % WHY_IMAGES.length]} alt="" fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover nx-photo-hover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-forest-deep)]/65 to-transparent" />
                    <span className="nx-why-icon relative z-10 w-14 h-14 rounded-full bg-[var(--color-canvas)]/95 text-[var(--color-forest)] flex items-center justify-center"><Icon className="w-6 h-6" strokeWidth={1.7} /></span>
                  </div>
                  <h3 className="text-base font-semibold text-[var(--color-ink)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--color-ink-secondary)] leading-relaxed flex-1">
                    {pillar.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-forest)]">Explore capability <ArrowRight className="w-4 h-4 nx-why-arrow" /></span>
                </Link>
              );
            })}
          </div>

          {whyCms.content.note && (
            <p className="text-xs text-[var(--color-ink-muted)]">
              {whyCms.content.note}
            </p>
          )}
        </div>
      </section>

      {/* 11. Inquiry / Request a Quote Banner */}
      <section className="relative bg-[var(--color-forest-deep)] text-[var(--color-on-dark)] overflow-hidden">
        <Image
          src={ctaCms.content.imageUrl || '/images/hero-factory.jpg'}
          alt="Start a garment manufacturing inquiry with Nexora"
          fill
          sizes="100vw"
          className="object-cover opacity-20"
        />
        <div className="nx-container relative z-10 py-14 lg:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
              {ctaCms.title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-on-dark-muted)]">
              {ctaCms.subtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Link href={ctaCms.content.ctaHref || '/request-quote'} className="nx-btn-primary">
              <span>{ctaCms.content.ctaLabel || 'Start Your Inquiry'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full border border-[var(--color-on-dark-muted)]/60 text-white text-sm font-medium hover:bg-white/10 transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

