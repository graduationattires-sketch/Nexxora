import type { MetadataRoute } from 'next';
import { getActiveCategories, getActiveProducts } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.nexoraexports.com').replace(
    /\/$/,
    ''
  );
  const now = new Date();

  const staticRoutes = [
    '',
    '/about',
    '/products',
    '/capabilities',
    '/custom-manufacturing',
    '/private-label',
    '/quality-assurance',
    '/export-logistics',
    '/industries',
    '/our-process',
    '/contact',
    '/request-quote',
    '/privacy-policy',
    '/terms-conditions',
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: (path === '' ? 'weekly' : 'monthly') as 'weekly' | 'monthly',
    priority: path === '' ? 1.0 : path === '/products' || path === '/request-quote' ? 0.9 : 0.8,
  }));

  const [categories, products] = await Promise.all([
    getActiveCategories(),
    getActiveProducts(),
  ]);

  const categoryRoutes = categories.map((cat) => ({
    url: `${baseUrl}/products/${cat.slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }));

  const productRoutes = products.map((prod) => ({
    url: `${baseUrl}/products/${prod.categorySlug}/${prod.slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}
