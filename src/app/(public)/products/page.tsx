import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import { PageBanner } from '@/components/PageBanner';
import { GarmentIllustration } from '@/components/GarmentIllustration';
import { getActiveCategories, getActiveProducts } from '@/lib/data';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Product Catalogue — Garment Categories',
  description:
    'Browse Nexora International Exports B2B garment categories including T-shirts, polos, shirts, hoodies, jackets, trousers, sportswear, uniforms, and private label lines.',
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = q?.trim() || '';

  const [categories, products] = await Promise.all([
    getActiveCategories(),
    getActiveProducts(query ? { query } : undefined),
  ]);

  return (
    <>
      <PageBanner
        title="B2B Garment Catalogue"
        subtitle="Explore our customizable ready-made apparel lines manufactured in India for bulk wholesale, private-label brands, and institutional uniform buyers."
        breadcrumbs={[{ label: 'Products' }]}
      />

      {/* Search & Filter Bar */}
      <section className="bg-[var(--color-surface)] border-b border-[var(--color-border)] py-5">
        <div className="nx-container flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <form action="/products" method="get" className="flex items-center gap-2 flex-1 max-w-xl">
            <label htmlFor="catalogue-search" className="sr-only">
              Search garment catalogue
            </label>
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[var(--color-ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="catalogue-search"
                name="q"
                type="search"
                defaultValue={query}
                placeholder="Search by garment, fabric, or uniform type..."
                className="w-full min-h-[44px] pl-10 pr-4 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-canvas)] text-sm text-[var(--color-ink)]"
              />
            </div>
            <button type="submit" className="nx-btn-primary text-sm">
              Filter
            </button>
            {query && (
              <Link href="/products" className="nx-btn-secondary text-sm">
                Clear
              </Link>
            )}
          </form>

          <Link href="/request-quote" className="nx-btn-secondary text-sm shrink-0">
            Custom Tech-Pack Inquiry
          </Link>
        </div>
      </section>

      {/* Search Matches (when filtering) */}
      {query && (
        <section className="py-12 bg-[var(--color-canvas)] border-b border-[var(--color-border)]">
          <div className="nx-container space-y-6">
            <h2 className="font-display text-2xl font-semibold text-[var(--color-forest)]">
              Matching Styles for “{query}” ({products.length})
            </h2>
            {products.length === 0 ? (
              <div className="nx-card p-8 text-center space-y-3">
                <p className="text-[var(--color-ink-secondary)]">
                  No catalog styles matched that keyword. We also manufacture bespoke styles from
                  buyer tech packs and reference samples.
                </p>
                <Link href="/request-quote" className="nx-btn-primary text-sm">
                  Submit Custom Requirement
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((prod) => (
                  <Link
                    key={prod.id}
                    href={`/products/${prod.categorySlug}/${prod.slug}`}
                    className="nx-card overflow-hidden hover:border-[var(--color-emerald)] transition-colors flex flex-col"
                  >
                    <div className="relative aspect-[4/3] bg-[var(--color-stone)]">
                      {prod.images[0]?.url ? (
                        <Image
                          src={prod.images[0].url}
                          alt={prod.images[0].alt || prod.name}
                          fill
                          sizes="(max-width: 1024px) 50vw, 33vw"
                          className="object-cover"
                        />
                      ) : (
                        <GarmentIllustration variant="custom-spec" />
                      )}
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                      <div className="space-y-1.5">
                        <p className="text-xs font-medium text-[var(--color-emerald)]">
                          {prod.categoryName}
                        </p>
                        <h3 className="font-display text-xl font-semibold text-[var(--color-forest)]">
                          {prod.name}
                        </h3>
                        <p className="text-sm text-[var(--color-ink-secondary)] line-clamp-2">
                          {prod.shortDescription}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-[var(--color-border)] flex items-center justify-between text-xs font-medium text-[var(--color-ink)]">
                        <span>
                          {prod.moq ? `MOQ: ${prod.moq} ${prod.moqUnit}` : 'MOQ: Configurable'}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[var(--color-emerald)]">
                          View Specs <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* All 12+ Categories Grid */}
      <section className="py-16 bg-[var(--color-canvas)]">
        <div className="nx-container space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--color-forest)]">
              Garment Manufacturing Categories ({categories.length})
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-ink-secondary)]">
              Select a category to inspect fabric options, sizing blocks, branding methods, and
              request bulk quotations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/products/${cat.slug}`}
                className="group nx-card overflow-hidden hover:border-[var(--color-emerald)] transition-colors flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-[var(--color-stone)] overflow-hidden">
                  {cat.imageUrl ? (
                    <Image
                      src={cat.imageUrl}
                      alt={cat.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  ) : (
                    <GarmentIllustration variant={cat.illustrationKey} />
                  )}
                </div>
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <h3 className="font-display text-xl font-semibold text-[var(--color-forest)] group-hover:text-[var(--color-emerald)] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                      {cat.shortDescription}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[var(--color-border)] flex items-center justify-between text-xs font-semibold text-[var(--color-forest)]">
                    <span>
                      {cat.productCount && cat.productCount > 0
                        ? `${cat.productCount} Reference ${cat.productCount === 1 ? 'Style' : 'Styles'}`
                        : 'Custom Specifications'}
                    </span>
                    <span className="inline-flex items-center gap-1.5 group-hover:translate-x-0.5 transition-transform">
                      Explore <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
