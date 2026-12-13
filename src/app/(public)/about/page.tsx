import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageBanner } from '@/components/PageBanner';
import { getCmsSection } from '@/lib/data';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'About Nexora International Exports',
  description:
    'Learn about Nexora International Exports — your direct India-based ready-made garment manufacturing and export partner for global B2B buyers.',
};

export default async function AboutPage() {
  const aboutCms = await getCmsSection<{
    imageUrl: string;
    highlights: string[];
  }>('about_intro');

  return (
    <>
      <PageBanner
        title="Your Product Team in India."
        subtitle="Nexora International Exports is built to serve overseas importers, wholesalers, uniform distributors, and private-label brands with direct Indian garment manufacturing accountability."
        breadcrumbs={[{ label: 'About Nexora' }]}
      />

      <section className="py-16 lg:py-20 bg-[var(--color-canvas)]">
        <div className="nx-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-3xl font-semibold text-[var(--color-forest)] leading-snug">
              {aboutCms.title}
            </h2>
            <p className="text-[var(--color-ink-secondary)] leading-relaxed">
              International apparel buyers frequently struggle with fragmented trading agents,
              unclear quality controls, and inconsistent communication across time zones. Nexora
              International Exports operates as your unified product development, manufacturing,
              quality assurance, and export desk in India.
            </p>
            <p className="text-[var(--color-ink-secondary)] leading-relaxed">
              From knitwear polos, tees, and heavyweight fleece to woven shirts, outerwear,
              chinos, and multi-category institutional uniform programs, every order follows a
              structured sample-to-dispatch workflow tailored to your specifications.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                'Direct manufacturing & production oversight',
                'Transparent sampling & lab-dip approvals',
                'Configurable MOQs confirmed per style',
                'Export packaging & customs documentation',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--color-ink)]">
                  <CheckCircle2
                    className="w-4 h-4 text-[var(--color-emerald)] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 flex flex-wrap gap-3">
              <Link href="/request-quote" className="nx-btn-primary">
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link href="/capabilities" className="nx-btn-secondary">
                Explore Capabilities
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative aspect-[4/3] rounded-[var(--radius-md)] overflow-hidden border border-[var(--color-border)] bg-[var(--color-stone)]">
            <Image
              src={aboutCms.content.imageUrl || '/images/about-shirts-rack.jpg'}
              alt="Tailored garments manufactured for export by Nexora"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-14 bg-[var(--color-surface)] border-t border-[var(--color-border)]">
        <div className="nx-container">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--color-forest)] mb-8">
            Our Core Manufacturing Pillars
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: 'Product Development',
                body: 'Pattern engineering, tech-pack interpretation, fabric sourcing, and pre-production sampling.',
              },
              {
                title: 'Custom & Private Label',
                body: 'Pantone dyeing, embroidery, printing, custom woven labels, hangtags, and retail packaging.',
              },
              {
                title: 'Quality Control',
                body: 'Fabric inspection, in-line sewing checks, measurement verification, and final pre-shipment audits.',
              },
              {
                title: 'Export Fulfilment',
                body: 'Export carton sorting, commercial paperwork, and sea or air freight coordination from India.',
              },
            ].map((card) => (
              <div
                key={card.title}
                className="p-6 rounded-[var(--radius-md)] bg-[var(--color-canvas)] border border-[var(--color-border)] space-y-2.5"
              >
                <h3 className="text-base font-semibold text-[var(--color-ink)]">{card.title}</h3>
                <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
