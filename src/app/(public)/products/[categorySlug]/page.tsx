import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { PageBanner } from '@/components/PageBanner';
import { GarmentIllustration } from '@/components/GarmentIllustration';
import { getActiveCategories, getActiveProducts, getCategoryBySlug } from '@/lib/data';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categorySlug: string }>;
}): Promise<Metadata> {
  const { categorySlug } = await params;
  const category = await getCategoryBySlug(categorySlug);
  if (!category) return { title: 'Category Not Found' };

  return {
    title: category.seoTitle || `${category.name} Manufacturer & Exporter India`,
    description: category.seoDescription || category.shortDescription,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ categorySlug: string }>;
}) {
  const { categorySlug } = await params;
  const [category, products, allCategories] = await Promise.all([
    getCategoryBySlug(categorySlug),
    getActiveProducts({ categorySlug }),
    getActiveCategories(),
  ]);

  if (!category) {
    notFound();
  }

  return (
    <>
      <PageBanner
        title={category.name}
        subtitle={category.description}
        breadcrumbs={[
          { label: 'Products', href: '/products' },
          { label: category.name },
        ]}
      />

      <section className="py-14 lg:py-16 bg-[var(--color-canvas)]">
        <div className="nx-container grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Category Sidebar */}
          <aside className="lg:col-span-3 space-y-5">
            <div className="nx-card p-5 space-y-3">
              <h2 className="text-sm font-semibold text-[var(--color-forest)]">
                All Garment Categories
              </h2>
              <ul className="space-y-1">
                {allCategories.map((c) => {
                  const active = c.slug === category.slug;
                  return (
                    <li key={c.slug}>
                      <Link
                        href={`/products/${c.slug}`}
                        className={`block px-3 py-2 rounded-md text-sm transition-colors ${
                          active
                            ? 'bg-[var(--color-forest)] text-white font-medium'
                            : 'text-[var(--color-ink-secondary)] hover:bg-[var(--color-stone)] hover:text-[var(--color-ink)]'
                        }`}
                      >
                        {c.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="p-5 rounded-[var(--radius-md)] bg-[var(--color-forest)] text-white space-y-3">
              <h3 className="font-display text-xl font-semibold">Custom {category.name}?</h3>
              <p className="text-xs sm:text-sm text-[var(--color-on-dark-muted)] leading-relaxed">
                Send your tech pack, GSM target, or physical sample specification to receive a
                tailored B2B manufacturing quote.
              </p>
              <Link
                href={`/request-quote?category=${encodeURIComponent(category.name)}`}
                className="nx-btn-primary w-full justify-center text-sm"
              >
                Request a Quote
              </Link>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-2xl font-semibold text-[var(--color-forest)]">
                Reference Styles & Specifications ({products.length})
              </h2>
              <Link
                href={`/request-quote?category=${encodeURIComponent(category.name)}`}
                className="text-sm font-semibold text-[var(--color-emerald)] hover:underline inline-flex items-center gap-1"
              >
                <span>Inquire for {category.name}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            {products.length === 0 ? (
              <div className="nx-card p-8 space-y-4">
                <h3 className="font-display text-xl font-semibold text-[var(--color-forest)]">
                  Custom Manufacturing Available for {category.name}
                </h3>
                <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                  We manufacture {category.name.toLowerCase()} directly to buyer specifications,
                  fabric weights, and custom branding requirements. Share your brief to begin
                  sampling.
                </p>
                <Link
                  href={`/request-quote?category=${encodeURIComponent(category.name)}`}
                  className="nx-btn-primary text-sm"
                >
                  Request a Custom Quote
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {products.map((prod) => (
                  <article
                    key={prod.id}
                    className="nx-card overflow-hidden flex flex-col justify-between"
                  >
                    <Link
                      href={`/products/${category.slug}/${prod.slug}`}
                      className="block relative aspect-[4/3] bg-[var(--color-stone)] overflow-hidden"
                    >
                      {prod.images[0]?.url ? (
                        <Image
                          src={prod.images[0].url}
                          alt={prod.images[0].alt || prod.name}
                          fill
                          sizes="(max-width: 768px) 100vw, 40vw"
                          className="object-cover hover:scale-[1.02] transition-transform duration-300"
                        />
                      ) : (
                        <GarmentIllustration variant={category.illustrationKey} />
                      )}
                    </Link>

                    <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-2">
                        {prod.skuCode && (
                          <p className="text-xs font-medium text-[var(--color-ink-muted)]">
                            Ref: {prod.skuCode}
                          </p>
                        )}
                        <h3 className="font-display text-xl font-semibold text-[var(--color-forest)]">
                          <Link
                            href={`/products/${category.slug}/${prod.slug}`}
                            className="hover:text-[var(--color-emerald)] transition-colors"
                          >
                            {prod.name}
                          </Link>
                        </h3>
                        <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                          {prod.shortDescription}
                        </p>
                        <div className="pt-2 flex flex-wrap gap-1.5">
                          {prod.fabricOptions.slice(0, 2).map((fab) => (
                            <span
                              key={fab}
                              className="px-2.5 py-1 rounded-full text-xs bg-[var(--color-stone)] text-[var(--color-ink)]"
                            >
                              {fab}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[var(--color-border)] flex flex-wrap items-center justify-between gap-3">
                        <span className="text-xs font-medium text-[var(--color-ink-secondary)]">
                          {prod.moq ? `MOQ: ${prod.moq} ${prod.moqUnit}` : 'MOQ: Configurable'}
                        </span>
                        <div className="flex items-center gap-2">
                          <Link
                            href={`/products/${category.slug}/${prod.slug}`}
                            className="nx-btn-secondary text-xs min-h-[38px] px-3.5 py-1.5"
                          >
                            Specifications
                          </Link>
                          <Link
                            href={`/request-quote?category=${encodeURIComponent(
                              category.name
                            )}&product=${encodeURIComponent(prod.name)}&productId=${encodeURIComponent(
                              prod.id
                            )}`}
                            className="nx-btn-primary text-xs min-h-[38px] px-3.5 py-1.5"
                          >
                            Quote
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
