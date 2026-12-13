import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Check, MessageCircle, ShieldCheck, Tag } from 'lucide-react';
import { PageBanner } from '@/components/PageBanner';
import { GarmentIllustration } from '@/components/GarmentIllustration';
import { buildWhatsAppHref } from '@/components/SiteFooter';
import { ProductSpecificationSelector } from '@/components/ProductSpecificationSelector';
import { getCategoryBySlug, getCompanySettings, getProductBySlugs } from '@/lib/data';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categorySlug: string; productSlug: string }>;
}): Promise<Metadata> {
  const { categorySlug, productSlug } = await params;
  const product = await getProductBySlugs(categorySlug, productSlug);
  if (!product) return { title: 'Product Not Found' };

  return {
    title: product.seoTitle || `${product.name} — ${product.categoryName}`,
    description: product.seoDescription || product.shortDescription,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ categorySlug: string; productSlug: string }>;
}) {
  const { categorySlug, productSlug } = await params;
  const [category, product, settings] = await Promise.all([
    getCategoryBySlug(categorySlug),
    getProductBySlugs(categorySlug, productSlug),
    getCompanySettings(),
  ]);

  if (!category || !product) {
    notFound();
  }

  const quoteHref = `/request-quote?category=${encodeURIComponent(
    category.name
  )}&product=${encodeURIComponent(product.name)}&productId=${encodeURIComponent(product.id)}`;

  const whatsappHref = buildWhatsAppHref(
    settings.whatsappNumber,
    `Hello Nexora International Exports, we would like a B2B quote for ${product.name} (${category.name}).`
  );

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    category: category.name,
    sku: product.skuCode || undefined,
    description: product.description,
    brand: {
      '@type': 'Brand',
      name: settings.companyName,
    },
  };

  return (
    <>
      <PageBanner
        title={product.name}
        subtitle={product.shortDescription}
        breadcrumbs={[
          { label: 'Products', href: '/products' },
          { label: category.name, href: `/products/${category.slug}` },
          { label: product.name },
        ]}
      />

      <section className="py-12 lg:py-16 bg-[var(--color-canvas)]">
        <div className="nx-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Product Imagery */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative aspect-[4/3] rounded-[var(--radius-md)] overflow-hidden border border-[var(--color-border)] bg-[var(--color-stone)]">
              {product.images[0]?.url ? (
                <Image
                  src={product.images[0].url}
                  alt={product.images[0].alt || product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              ) : (
                <GarmentIllustration variant={category.illustrationKey} />
              )}
            </div>

            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((img, i) => (
                  <div
                    key={`${img.url}-${i}`}
                    className="relative aspect-square rounded-lg overflow-hidden border border-[var(--color-border)] bg-[var(--color-stone)]"
                  >
                    <Image
                      src={img.url}
                      alt={img.alt || `${product.name} view ${i + 1}`}
                      fill
                      sizes="120px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}

            <div className="p-5 rounded-[var(--radius-md)] bg-[var(--color-surface)] border border-[var(--color-border)] space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--color-forest)]">
                <ShieldCheck className="w-4 h-4 text-[var(--color-emerald)]" aria-hidden="true" />
                <span>Direct India B2B Manufacturing</span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                This is an inquiry-based B2B specification sheet. Fabrics, GSM weights, sizing
                blocks, and custom packaging are tailored to your order requirements.
              </p>
            </div>
          </div>

          {/* Right: Complete B2B Specifications & Quote CTA */}
          <div className="lg:col-span-7 space-y-6">
            <div className="nx-card p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--color-border)] pb-5">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[var(--color-emerald)]">
                    {category.name}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--color-forest)]">
                    {product.name}
                  </h2>
                  {product.skuCode && (
                    <p className="text-xs text-[var(--color-ink-muted)]">
                      Reference Code: {product.skuCode}
                    </p>
                  )}
                </div>

                <div className="px-4 py-2.5 rounded-lg bg-[var(--color-stone)] border border-[var(--color-border)] text-left sm:text-right">
                  <p className="text-[11px] font-medium text-[var(--color-ink-muted)]">
                    Minimum Order Quantity (MOQ)
                  </p>
                  <p className="text-sm font-semibold text-[var(--color-forest)]">
                    {product.moq
                      ? `${product.moq} ${product.moqUnit}`
                      : product.moqNote || 'Configurable per order'}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-[var(--color-ink)]">
                  Product Overview
                </h3>
                <p className="text-sm sm:text-base text-[var(--color-ink-secondary)] leading-relaxed">
                  {product.description}
                </p>
              </div>

              <ProductSpecificationSelector
                categoryName={category.name}
                categorySlug={category.slug}
                productId={product.id}
                productName={product.name}
                fabrics={product.fabricOptions}
                colors={product.colors}
                sizes={product.sizes}
              />

              {/* Customization & Logo/Branding Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                {product.customizationOptions.length > 0 && (
                  <div className="p-4 rounded-lg bg-[var(--color-canvas)] border border-[var(--color-border)] space-y-2.5">
                    <h3 className="text-sm font-semibold text-[var(--color-forest)]">
                      Customization Options
                    </h3>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--color-ink-secondary)]">
                      {product.customizationOptions.map((opt) => (
                        <li key={opt} className="flex items-start gap-2">
                          <Check
                            className="w-4 h-4 text-[var(--color-emerald)] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{opt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {product.brandingOptions.length > 0 && (
                  <div className="p-4 rounded-lg bg-[var(--color-canvas)] border border-[var(--color-border)] space-y-2.5">
                    <h3 className="text-sm font-semibold text-[var(--color-forest)] inline-flex items-center gap-1.5">
                      <Tag className="w-4 h-4 text-[var(--color-emerald)]" aria-hidden="true" />
                      <span>Logo & Branding Options</span>
                    </h3>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--color-ink-secondary)]">
                      {product.brandingOptions.map((opt) => (
                        <li key={opt} className="flex items-start gap-2">
                          <Check
                            className="w-4 h-4 text-[var(--color-emerald)] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{opt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Manufacturing Specs Table */}
              {Object.keys(product.manufacturingSpecs).length > 0 && (
                <div className="space-y-2.5">
                  <h3 className="text-sm font-semibold text-[var(--color-ink)]">
                    Manufacturing Details
                  </h3>
                  <div className="rounded-lg border border-[var(--color-border)] overflow-hidden">
                    <table className="w-full table-fixed text-sm">
                      <tbody>
                        {Object.entries(product.manufacturingSpecs).map(([k, v]) => (
                          <tr key={k} className="border-b last:border-b-0 border-[var(--color-border)]">
                            <th className="w-[38%] break-words text-left px-3 py-2.5 bg-[var(--color-stone)] font-medium text-[var(--color-ink)] sm:w-44 sm:px-4">
                              {k}
                            </th>
                            <td className="break-words px-3 py-2.5 text-[var(--color-ink-secondary)] sm:px-4">{v}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Primary B2B CTA */}
              <div className="pt-4 border-t border-[var(--color-border)] flex flex-wrap items-center gap-3.5">
                <Link href={quoteHref} className="nx-btn-primary">
                  <span>Request a Quote</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nx-btn-secondary"
                >
                  <MessageCircle className="w-4 h-4 text-[var(--color-emerald)]" aria-hidden="true" />
                  <span>Discuss via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
    </>
  );
}
