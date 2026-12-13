import { NextRequest, NextResponse } from 'next/server';
import { getActiveCategories, getActiveProducts } from '@/lib/data';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const query = (request.nextUrl.searchParams.get('q') ?? '').trim().slice(0, 80);
  if (query.length < 2) {
    return NextResponse.json({ products: [], categories: [] });
  }

  const [products, allCategories] = await Promise.all([
    getActiveProducts({ query }),
    getActiveCategories(),
  ]);
  const normalized = query.toLocaleLowerCase();
  const categories = allCategories.filter((category) =>
    [category.name, category.shortDescription, category.description]
      .some((value) => value.toLocaleLowerCase().includes(normalized))
  ).slice(0, 4).map(({ slug, name, shortDescription, imageUrl }) => ({
    slug, name, description: shortDescription, imageUrl,
  }));

  return NextResponse.json({
    products: products.slice(0, 5).map((product) => ({
      slug: product.slug,
      categorySlug: product.categorySlug,
      categoryName: product.categoryName,
      name: product.name,
      description: product.shortDescription,
      imageUrl: product.images[0]?.url ?? null,
    })),
    categories,
  }, { headers: { 'Cache-Control': 'no-store' } });
}
