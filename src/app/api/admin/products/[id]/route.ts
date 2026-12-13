import { NextResponse } from 'next/server';
import { getAuthenticatedAdmin, verifySameOriginRequest } from '@/lib/auth';
import { prisma, isDatabaseConfigured } from '@/lib/prisma';
import { productMutationSchema } from '@/lib/validation';

export const dynamic = 'force-dynamic';

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifySameOriginRequest(request)) {
    return NextResponse.json({ error: 'Invalid request origin' }, { status: 403 });
  }
  const admin = await getAuthenticatedAdmin();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  if (!isDatabaseConfigured()) return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });

  const { id } = await context.params;
  const body = await request.json().catch(() => null);
  const parsed = productMutationSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Validation failed', issues: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const existing = await prisma.product.findUnique({ where: { id } });
  if (!existing) return NextResponse.json({ error: 'Product not found' }, { status: 404 });

  const d = parsed.data;
  const product = await prisma.product.update({
    where: { id },
    data: {
      ...(d.categoryId !== undefined ? { categoryId: d.categoryId } : {}),
      ...(d.name !== undefined ? { name: d.name } : {}),
      ...(d.slug !== undefined ? { slug: d.slug } : {}),
      ...(d.skuCode !== undefined ? { skuCode: d.skuCode || null } : {}),
      ...(d.shortDescription !== undefined ? { shortDescription: d.shortDescription } : {}),
      ...(d.description !== undefined ? { description: d.description } : {}),
      ...(d.images !== undefined ? { imagesJson: d.images } : {}),
      ...(d.fabricOptions !== undefined ? { fabricOptionsJson: d.fabricOptions } : {}),
      ...(d.colors !== undefined ? { colorsJson: d.colors } : {}),
      ...(d.sizes !== undefined ? { sizesJson: d.sizes } : {}),
      ...(d.customizationOptions !== undefined
        ? { customizationOptionsJson: d.customizationOptions }
        : {}),
      ...(d.brandingOptions !== undefined ? { brandingOptionsJson: d.brandingOptions } : {}),
      ...(d.moq !== undefined ? { moq: d.moq } : {}),
      ...(d.moqUnit !== undefined ? { moqUnit: d.moqUnit } : {}),
      ...(d.moqNote !== undefined ? { moqNote: d.moqNote || null } : {}),
      ...(d.manufacturingSpecs !== undefined
        ? { manufacturingSpecsJson: d.manufacturingSpecs }
        : {}),
      ...(d.isFeatured !== undefined ? { isFeatured: d.isFeatured } : {}),
      ...(d.isActive !== undefined ? { isActive: d.isActive } : {}),
      ...(d.displayOrder !== undefined ? { displayOrder: d.displayOrder } : {}),
      ...(d.seoTitle !== undefined ? { seoTitle: d.seoTitle || null } : {}),
      ...(d.seoDescription !== undefined ? { seoDescription: d.seoDescription || null } : {}),
    },
    include: { category: { select: { id: true, name: true, slug: true } } },
  });

  return NextResponse.json({ product });
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifySameOriginRequest(request)) {
    return NextResponse.json({ error: 'Invalid request origin' }, { status: 403 });
  }
  const admin = await getAuthenticatedAdmin();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  if (!isDatabaseConfigured()) return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });

  const { id } = await context.params;
  await prisma.product.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
