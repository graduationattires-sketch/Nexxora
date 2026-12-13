import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ClipboardCheck, Globe2, Layers3, PackageCheck, Shirt, Tag, Ruler, Boxes, MessageSquareText } from 'lucide-react';
import { InquiryForm } from '@/components/InquiryForm';
import { PageBanner } from '@/components/PageBanner';
import { WorldTradeMap } from '@/components/WorldTradeMap';
import { getActiveCategories, getCompanySettings } from '@/lib/data';

const pages = {
  capabilities: {
    title: 'Manufacturing Capabilities',
    subtitle: 'From product brief to finished apparel, coordinate development, production, quality checks, and export preparation with one India-based team.',
    intro: 'A dependable garment program starts with clear specifications and practical communication. Nexora works with buyers to shape requirements, align samples and materials, and prepare production around the agreed brief.',
    image: '/images/capabilities-floor.jpg',
    imageAlt: 'Garment manufacturing production floor',
    points: ['Product brief and specification review', 'Fabric and trim coordination', 'Sampling and product development', 'Bulk garment manufacturing', 'In-line and final quality checks', 'Packing and export coordination'],
    cta: 'Discuss your production requirements',
  },
  'custom-manufacturing': {
    title: 'Custom Garment Manufacturing',
    subtitle: 'Develop apparel around your designs, technical packs, reference samples, and market requirements.',
    intro: 'Bring a concept, tech pack, or physical reference. We can discuss construction, fabric, fit, trims, branding, and packing so the production brief is clear before bulk manufacturing begins.',
    image: '/images/about-shirts-rack.jpg',
    imageAlt: 'Garment samples prepared for product development',
    points: ['Design and tech-pack review', 'Fabric, colour, and trim selection', 'Fit and construction discussions', 'Sample development coordination', 'Custom branding and finishing', 'Bulk production planning'],
    cta: 'Share your custom brief',
  },
  'private-label': {
    title: 'Private Label Manufacturing',
    subtitle: 'Build your apparel range with product specifications and brand details considered from the start.',
    intro: 'Nexora supports private-label garment programs with configurable styles, materials, labels, and finishing. Share your brand requirements and intended assortment to begin a production discussion.',
    image: '/images/private-label-tags.jpg',
    imageAlt: 'Private label garment tags and brand labels',
    points: ['Woven labels and printed labels', 'Hangtags and packaging details', 'Custom colour and trim selection', 'Style and assortment development', 'Buyer-provided artwork coordination', 'Production-ready specification review'],
    cta: 'Plan a private-label range',
  },
  'quality-assurance': {
    title: 'Quality Assurance',
    subtitle: 'Clear specifications and inspection checkpoints help keep garment production aligned with the approved requirements.',
    intro: 'Quality expectations are specific to each product and buyer. We discuss workmanship, measurements, materials, and inspection requirements as part of the order brief and production coordination.',
    image: '/images/quality-inspection.jpg',
    imageAlt: 'Garment measurement during quality inspection',
    points: ['Specification and measurement review', 'Material and trim checks', 'Production-stage workmanship review', 'Measurement and finishing inspection', 'Packing review against order details', 'Buyer-defined requirements documented'],
    cta: 'Discuss your quality requirements',
  },
  'export-logistics': {
    title: 'Export & Logistics',
    subtitle: 'Coordinate order preparation and international shipment requirements with your Nexora contact.',
    intro: 'Export arrangements depend on destination, order details, and agreed delivery terms. Share your destination market and shipping expectations so the requirements can be reviewed early in the discussion.',
    image: '/images/hero-factory.jpg',
    imageAlt: 'Garment export production team preparing international orders',
    points: ['Export documentation coordination', 'Packing and carton requirements', 'Destination and delivery term discussion', 'Shipment readiness coordination', 'Buyer and logistics partner communication', 'Order updates through agreed milestones'],
    cta: 'Discuss an export requirement',
  },
  industries: {
    title: 'Industries We Serve',
    subtitle: 'Garment programs for brands, distributors, and organizations sourcing apparel in bulk.',
    intro: 'Product requirements vary by use, audience, and distribution model. Tell us how your garments will be used and we can discuss the right category, construction, branding, and order details.',
    image: '/images/cat-shirts-casual.jpg',
    imageAlt: 'Garments for retail and institutional programs',
    points: ['Retail and fashion brands', 'Uniform suppliers and distributors', 'Schools and educational institutions', 'Hospitality and service businesses', 'Corporate buyers', 'Sports and activewear programs'],
    cta: 'Tell us about your apparel program',
  },
  'our-process': {
    title: 'A Clear Path from Brief to Delivery',
    subtitle: 'A straightforward process keeps decisions, specifications, and production updates visible.',
    intro: 'Each program is shaped around the product and order requirements. These stages provide a shared framework for discussing a project; timing and specifics are confirmed for each inquiry.',
    image: '/images/capabilities-floor.jpg',
    imageAlt: 'Production team coordinating garment manufacturing',
    points: ['1. Share your requirements and references', '2. Review product details, materials, and sampling needs', '3. Confirm specifications and order scope', '4. Coordinate production and quality checkpoints', '5. Prepare packing and export arrangements'],
    cta: 'Start with your requirements',
  },
  contact: {
    title: 'Contact Nexora',
    subtitle: 'Tell our India product team what you are looking to manufacture or source in bulk.',
    intro: 'Use the form to share your company, destination market, product category, and requirements. For a product-specific discussion, include quantities, specifications, and any reference files.',
    image: '/images/hero-factory.jpg',
    imageAlt: 'Nexora garment manufacturing team in India',
    points: ['Business email: info@nexoraexports.com', 'WhatsApp: +91 98765 43210', 'India-based garment manufacturing and export partner'],
    cta: 'Send a business inquiry',
  },
} as const;

type Slug = keyof typeof pages | 'request-quote' | 'privacy-policy' | 'terms-conditions';

const legalPages: Record<'privacy-policy' | 'terms-conditions', { title: string; subtitle: string; paragraphs: string[] }> = {
  'privacy-policy': {
    title: 'Privacy Policy',
    subtitle: 'How information submitted through this website is used.',
    paragraphs: [
      'When you submit an inquiry, Nexora International Exports receives the business and contact details you provide, along with any product requirements or reference files you choose to share. This information is used to review and respond to your request and to coordinate a potential business relationship.',
      'Please do not submit confidential information or personal information unrelated to your business inquiry. Inquiry information may be stored in the company inquiry system and shared with service providers who support website hosting, email delivery, or business operations.',
      'For questions about information submitted through this website, contact info@nexoraexports.com. This policy may be updated as the website and business processes change.',
    ],
  },
  'terms-conditions': {
    title: 'Terms & Conditions',
    subtitle: 'Terms for using this website and submitting a business inquiry.',
    paragraphs: [
      'This website provides general information about Nexora International Exports and its garment manufacturing and export services. Product details and website content are for inquiry and discussion purposes; an order is subject to separate written specifications and commercial terms agreed by the parties.',
      'Submitting a form does not constitute an order acceptance, manufacturing commitment, price quotation, or delivery guarantee. Product availability, minimum quantities, specifications, timelines, shipping terms, and other commercial details must be confirmed directly for each inquiry.',
      'You are responsible for ensuring that information and files you submit are accurate and that you have the right to share them. For questions, contact info@nexoraexports.com.',
    ],
  },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = pages[slug as keyof typeof pages] ?? legalPages[slug as keyof typeof legalPages];
  if (!page) return { title: 'Page Not Found' };
  return { title: page.title, description: page.subtitle };
}

export default async function InformationPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | undefined>> }) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const [categories, settings] = await Promise.all([getActiveCategories(), getCompanySettings()]);

  if (slug === 'request-quote') {
    const defaultCustomizationRequirements = query.customSpecification === '1'
      ? 'I would like to discuss a custom specification for this product.'
      : query.specifications
        ? `Selected specifications: ${query.specifications}`
        : '';
    return <>
      <PageBanner title="Request a Garment Manufacturing Quote" subtitle="Share your product and order requirements. Our India team will review the details and follow up." breadcrumbs={[{ label: 'Request a Quote' }]} />
      <section className="py-12 lg:py-16 bg-[var(--color-canvas)]"><div className="nx-container grid lg:grid-cols-[minmax(0,1fr)_340px] gap-8 items-start"><div><InquiryForm
        mode="QUOTE"
        categories={categories.map(({ slug: categorySlug, name }) => ({ slug: categorySlug, name }))}
        defaultCategory={query.categorySlug || ''}
        defaultProductName={query.product || ''}
        defaultProductId={query.productId || ''}
        defaultCustomizationRequirements={defaultCustomizationRequirements}
        whatsappNumber={settings.whatsappNumber}
        turnstileSiteKey={settings.turnstileSiteKey}
      /></div><aside className="lg:sticky lg:top-32 bg-[var(--color-forest)] text-[var(--color-on-dark)] p-7 rounded-[var(--radius-md)]"><p className="text-xs font-semibold text-[var(--color-emerald-soft)]">A useful starting point</p><h2 className="font-display text-2xl font-semibold mt-3">The more detail, the better.</h2><p className="text-sm text-[var(--color-on-dark-muted)] mt-3">Include garment type, estimated quantity, destination, materials, branding, and target delivery window. You can attach a reference image or PDF.</p><div className="mt-6 flex items-start gap-3 text-sm"><CheckCircle2 className="w-5 h-5 shrink-0 text-[var(--color-emerald-soft)]" /><span>Product-specific MOQ and production details are confirmed during inquiry review.</span></div></aside></div></section>
    </>;
  }

  if (slug === 'privacy-policy' || slug === 'terms-conditions') {
    const legal = legalPages[slug];
    return <><PageBanner title={legal.title} subtitle={legal.subtitle} breadcrumbs={[{ label: legal.title }]} /><section className="py-12 lg:py-16"><article className="nx-container max-w-3xl space-y-6">{legal.paragraphs.map((paragraph) => <p key={paragraph} className="text-[var(--color-ink-secondary)] leading-8">{paragraph}</p>)}</article></section></>;
  }

  const page = pages[slug as keyof typeof pages];
  if (!page) return <><PageBanner title="Page Not Found" subtitle="The page may have moved. Browse our product catalogue or send us a business inquiry." /><section className="nx-container py-12 flex gap-3"><Link href="/products" className="nx-btn-primary">Browse Products <ArrowRight className="w-4 h-4" /></Link><Link href="/request-quote" className="nx-btn-secondary">Request a Quote</Link></section></>;

  const img = (className: string) => <div className={`relative overflow-hidden ${className}`}><Image src={page.image} alt={page.imageAlt} fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover" /></div>;
  const action = <Link href="/request-quote" className="nx-btn-primary">{page.cta}<ArrowRight className="w-4 h-4" /></Link>;

  if (slug === 'contact') return <>
    <PageBanner title={page.title} subtitle={page.subtitle} breadcrumbs={[{ label: page.title }]} />
    <section className="bg-[var(--color-canvas)] py-10 lg:py-16"><div className="nx-container grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
      <div className="space-y-7"><div className="relative aspect-[4/3] overflow-hidden rounded-2xl">{img('absolute inset-0')}</div><div><p className="text-xs font-semibold uppercase tracking-[.16em] text-[var(--color-emerald)]">India product team</p><h2 className="mt-2 font-display text-3xl text-[var(--color-forest)]">Let’s talk through your brief.</h2><p className="mt-3 leading-7 text-[var(--color-ink-secondary)]">{page.intro}</p></div><div className="grid gap-3 sm:grid-cols-2"><a className="nx-card p-4 text-sm hover:border-[var(--color-emerald)]" href={`mailto:${settings.businessEmail}`}><span className="block text-xs text-[var(--color-ink-muted)]">Email</span><span className="mt-1 block font-semibold">{settings.businessEmail}</span></a><a className="nx-card p-4 text-sm hover:border-[var(--color-emerald)]" href={`tel:${settings.phoneDisplay.replace(/[^+\d]/g, '')}`}><span className="block text-xs text-[var(--color-ink-muted)]">Call</span><span className="mt-1 block font-semibold">{settings.phoneDisplay}</span></a></div><p className="text-sm text-[var(--color-ink-muted)]">{settings.cityState}, {settings.country}</p></div>
      <InquiryForm mode="CONTACT" categories={categories.map(({ slug: categorySlug, name }) => ({ slug: categorySlug, name }))} whatsappNumber={settings.whatsappNumber} turnstileSiteKey={settings.turnstileSiteKey} />
    </div></section>
  </>;

  if (slug === 'export-logistics') return <>
    <PageBanner title={page.title} subtitle={page.subtitle} breadcrumbs={[{ label: page.title }]} />
    <section className="bg-[var(--color-forest)] py-10 text-white"><div className="nx-container"><p className="mb-4 text-xs font-semibold uppercase tracking-[.18em] text-[var(--color-emerald-soft)]">From India to your market</p><WorldTradeMap className="aspect-[21/9] min-h-[230px] rounded-xl" /><div className="mt-8 grid gap-4 md:grid-cols-[1.2fr_1fr] md:items-end"><div><h2 className="font-display text-3xl">Shipment planning begins with your destination.</h2><p className="mt-3 max-w-2xl leading-7 text-white/70">{page.intro}</p></div>{action}</div><div className="mt-9 grid gap-px overflow-hidden rounded-xl bg-white/15 sm:grid-cols-3">{['Packing requirements', 'Export documents', 'Delivery terms'].map((item, i) => <div className="bg-[var(--color-forest)] p-5" key={item}><span className="text-xs text-white/50">0{i + 1}</span><h3 className="mt-2 font-semibold">{item}</h3><p className="mt-2 text-sm leading-6 text-white/65">{page.points[i]}</p></div>)}</div></div></section>
  </>;

  if (slug === 'our-process') return <>
    <PageBanner title={page.title} subtitle={page.subtitle} breadcrumbs={[{ label: page.title }]} />
    <section className="py-12 lg:py-20"><div className="nx-container grid gap-10 lg:grid-cols-[.8fr_1.2fr]"><div>{img('aspect-[4/5] rounded-2xl')}<p className="mt-5 max-w-lg text-lg leading-8 text-[var(--color-ink-secondary)]">{page.intro}</p>{action}</div><div className="relative"><div className="absolute bottom-8 left-7 top-8 w-px bg-[var(--color-border-strong)] sm:left-9" />{page.points.map((point, i) => { const Icon = [MessageSquareText, Shirt, ClipboardCheck, PackageCheck, Globe2][i]; return <article key={point} className="relative grid grid-cols-[56px_1fr] gap-4 pb-9 last:pb-0 sm:grid-cols-[72px_1fr] sm:gap-5"><span className="z-10 flex h-14 w-14 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-canvas)] text-[var(--color-emerald)] sm:h-[72px] sm:w-[72px]"><Icon className="h-6 w-6" /></span><div className="pt-1"><span className="text-xs font-semibold uppercase tracking-[.14em] text-[var(--color-emerald)]">Milestone 0{i + 1}</span><h3 className="mt-1 font-display text-xl text-[var(--color-forest)]">{point.replace(/^\d\.\s*/, '')}</h3><p className="mt-2 max-w-xl text-sm leading-6 text-[var(--color-ink-secondary)]">{['Align the product, target quantity, destination, and reference materials.', 'Discuss fabric, fit, construction, trims, and sample requirements.', 'Confirm the approved product brief and order scope before production.', 'Coordinate production updates and agreed quality checkpoints.', 'Prepare packing details and shipment arrangements for the destination.'][i]}</p></div></article>; })}</div></div></section>
  </>;

  if (slug === 'industries') return <>
    <PageBanner title={page.title} subtitle={page.subtitle} breadcrumbs={[{ label: page.title }]} />
    <section className="bg-[var(--color-canvas)] py-12 lg:py-16"><div className="nx-container"><div className="mb-8 grid gap-4 md:grid-cols-[1fr_.8fr] md:items-end"><p className="max-w-3xl font-display text-2xl leading-snug text-[var(--color-forest)]">{page.intro}</p><p className="text-sm leading-6 text-[var(--color-ink-secondary)]">Tell us the wear context and distribution model. We’ll use that to discuss suitable garment categories and branding details.</p></div><div className="grid gap-4 md:grid-cols-12 md:auto-rows-[190px]"><div className="relative min-h-[230px] overflow-hidden rounded-2xl md:col-span-7 md:row-span-2">{img('absolute inset-0')}<div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-white"><p className="text-xs uppercase tracking-[.15em]">Apparel programs</p><h2 className="mt-1 font-display text-2xl">Made for different buying needs</h2></div></div>{page.points.map((point, i) => <article key={point} className={`flex flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 md:col-span-5 ${i === 0 ? 'md:row-span-1' : 'md:row-span-1'}`}><span className="font-display text-3xl text-[var(--color-emerald)]">0{i + 1}</span><div><h3 className="font-semibold text-[var(--color-forest)]">{point}</h3><p className="mt-2 text-sm text-[var(--color-ink-secondary)]">{['Product selection, fabric, and finishing aligned to your assortment.', 'Bulk garment requirements coordinated for your distribution needs.', 'Uniform styles discussed around use, wear, and branding.', 'Apparel programs shaped around your organization’s brief.', 'Custom requirements reviewed with your buying team.', 'Active styles and performance details discussed per specification.'][i]}</p></div></article>)}</div><div className="mt-8">{action}</div></div></section>
  </>;

  if (slug === 'custom-manufacturing') return <>
    <PageBanner title={page.title} subtitle={page.subtitle} breadcrumbs={[{ label: page.title }]} />
    <section className="py-10 lg:py-16"><div className="nx-container grid gap-8 lg:grid-cols-2 lg:items-center">{img('aspect-[5/4] rounded-2xl')}<div className="lg:pl-8"><p className="text-xs font-semibold uppercase tracking-[.16em] text-[var(--color-emerald)]">Build from your brief</p><h2 className="mt-3 font-display text-3xl leading-tight text-[var(--color-forest)]">A garment takes shape through the details.</h2><p className="mt-4 leading-7 text-[var(--color-ink-secondary)]">{page.intro}</p><div className="mt-7 grid grid-cols-2 gap-3">{page.points.map((point, i) => { const Icon = [ClipboardCheck, Layers3, Ruler, Shirt, Tag, Boxes][i]; return <div key={point} className="border-t border-[var(--color-border)] py-4"><Icon className="h-5 w-5 text-[var(--color-emerald)]" /><p className="mt-2 text-sm font-medium">{point}</p></div>; })}</div>{action}</div></div></section>
  </>;

  if (slug === 'private-label') return <>
    <PageBanner title={page.title} subtitle={page.subtitle} breadcrumbs={[{ label: page.title }]} />
    <section className="bg-[var(--color-canvas)] py-10 lg:py-16"><div className="nx-container grid gap-0 overflow-hidden rounded-2xl bg-[var(--color-forest)] text-white lg:grid-cols-2">{img('min-h-[300px] lg:min-h-[530px]')}<div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14"><p className="text-xs font-semibold uppercase tracking-[.16em] text-[var(--color-emerald-soft)]">Brand details, built in</p><h2 className="mt-3 font-display text-3xl">Your label belongs in the product brief.</h2><p className="mt-4 leading-7 text-white/70">{page.intro}</p><div className="my-7 flex flex-wrap gap-2">{['Woven labels', 'Hangtags', 'Branded buttons', 'Packaging', 'Custom trims'].map((item) => <span key={item} className="rounded-full border border-white/20 px-3 py-2 text-xs">{item}</span>)}</div><ul className="space-y-3">{page.points.map((point) => <li key={point} className="flex gap-3 text-sm text-white/85"><CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--color-emerald-soft)]" />{point}</li>)}</ul><div className="mt-8">{action}</div></div></div></section>
  </>;

  if (slug === 'quality-assurance') return <>
    <PageBanner title={page.title} subtitle={page.subtitle} breadcrumbs={[{ label: page.title }]} />
    <section className="py-10 lg:py-16"><div className="nx-container"><div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-center"><div><p className="text-xs font-semibold uppercase tracking-[.16em] text-[var(--color-emerald)]">Quality checkpoints</p><h2 className="mt-3 max-w-xl font-display text-3xl leading-tight text-[var(--color-forest)]">Review the garment at the stages that matter.</h2><p className="mt-4 max-w-2xl leading-7 text-[var(--color-ink-secondary)]">{page.intro}</p><div className="mt-7 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">{page.points.map((point, i) => <div key={point} className="flex items-center gap-4 py-4"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-stone)] text-sm font-semibold text-[var(--color-emerald)]">0{i + 1}</span><p className="font-medium">{point}</p><CheckCircle2 className="ml-auto h-5 w-5 text-[var(--color-emerald)]" /></div>)}</div><div className="mt-7">{action}</div></div>{img('aspect-[4/5] rounded-2xl')}</div></div></section>
  </>;

  // Manufacturing capabilities uses a visual production-floor feature rather than the shared text-and-card template.
  return <>
    <PageBanner title={page.title} subtitle={page.subtitle} breadcrumbs={[{ label: page.title }]} />
    <section className="bg-[var(--color-forest)] py-10 text-white lg:py-16"><div className="nx-container grid gap-8 lg:grid-cols-[.78fr_1.22fr] lg:items-center"><div><p className="text-xs font-semibold uppercase tracking-[.16em] text-[var(--color-emerald-soft)]">One coordinated team</p><h2 className="mt-3 font-display text-3xl leading-tight">From product idea to export preparation.</h2><p className="mt-4 leading-7 text-white/70">{page.intro}</p><div className="mt-7">{action}</div></div>{img('aspect-[16/10] rounded-xl')}</div><div className="nx-container mt-10 grid gap-px overflow-hidden rounded-xl bg-white/20 sm:grid-cols-2 lg:grid-cols-3">{page.points.map((point, i) => <div key={point} className="bg-[var(--color-forest)] p-5"><span className="text-xs font-semibold text-[var(--color-emerald-soft)]">CAPABILITY 0{i + 1}</span><p className="mt-2 font-medium">{point}</p></div>)}</div></section>
  </>;
}
