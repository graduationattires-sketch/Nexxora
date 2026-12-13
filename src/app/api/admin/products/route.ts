import { NextResponse } from 'next/server';
import { getAuthenticatedAdmin, verifySameOriginRequest } from '@/lib/auth';
import { prisma, isDatabaseConfigured } from '@/lib/prisma';
import { productMutationSchema } from '@/lib/validation';

export const dynamic = 'force-dynamic';

export async function GET() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  if (!isDatabaseConfigured()) return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });

  const products = await prisma.product.findMany({
    orderBy: [{ displayOrder: 'asc' }, { name: 'asc' }],
    include: { category: { select: { id: true, name: true, slug: true } } },
  });
  return NextResponse.json({ products });
}

export async function POST(request: Request) {
  if (!verifySameOriginRequest(request)) {
    return NextResponse.json({ error: 'Invalid request origin' }, { status: 403 });
  }
  const admin = await getAuthenticatedAdmin();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  if (!isDatabaseConfigured()) return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });

  const body = await request.json().catch(() => null);
  const parsed = productMutationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Validation failed', issues: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const dup = await prisma.product.findUnique({ where: { slug: parsed.data.slug } });
  if (dup) {
    return NextResponse.json({ error: 'A product with this slug already exists.' }, { status: 409 });
  }

  const d = parsed.data;
  const product = await prisma.product.create({
    data: {
      categoryId: d.categoryId,
      name: d.name,
      slug: d.slug,
      skuCode: d.skuCode || null,
      shortDescription: d.shortDescription,
      description: d.description,
      imagesJson: d.images,
      fabricOptionsJson: d.fabricOptions,
      colorsJson: d.colors,
      sizesJson: d.sizes,
      customizationOptionsJson: d.customizationOptions,
      brandingOptionsJson: d.brandingOptions,
      moq: d.moq ?? null,
      moqUnit: d.moqUnit,
      moqNote: d.moqNote || null,
      manufacturingSpecsJson: d.manufacturingSpecs,
      isFeatured: d.isFeatured,
      isActive: d.isActive,
      displayOrder: d.displayOrder,
      seoTitle: d.seoTitle || null,
      seoDescription: d.seoDescription || null,
    },
    include: { category: { select: { id: true, name: true, slug: true } } },
  });

  return NextResponse.json({ product }, { status: 201 });
}
