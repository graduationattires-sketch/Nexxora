import { prisma, isDatabaseConfigured } from '@/lib/prisma';
import {
  DEFAULT_COMPANY_SETTINGS,
  SEED_CATEGORIES,
  SEED_CMS_SECTIONS,
  SEED_PRODUCTS,
} from '@/lib/seed-data';

export interface PublicCategory {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  imageUrl: string | null;
  illustrationKey: string;
  displayOrder: number;
  isFeatured: boolean;
  seoTitle: string | null;
  seoDescription: string | null;
  productCount?: number;
}

export interface PublicProduct {
  id: string;
  slug: string;
  categoryId: string;
  categorySlug: string;
  categoryName: string;
  name: string;
  skuCode: string | null;
  shortDescription: string;
  description: string;
  images: Array<{ url: string; alt: string }>;
  fabricOptions: string[];
  colors: Array<{ name: string; hex: string }>;
  sizes: string[];
  customizationOptions: string[];
  brandingOptions: string[];
  moq: number | null;
  moqUnit: string;
  moqNote: string | null;
  manufacturingSpecs: Record<string, string>;
  isFeatured: boolean;
  displayOrder: number;
  seoTitle: string | null;
  seoDescription: string | null;
}

export interface PublicCompanySettings {
  companyName: string;
  tagline: string;
  businessEmail: string;
  whatsappNumber: string;
  phoneDisplay: string;
  addressLine: string;
  cityState: string;
  country: string;
  linkedinUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  facebookUrl: string;
  ga4MeasurementId: string;
  gscVerificationCode: string;
  turnstileSiteKey: string;
}

const ILLUSTRATION_BY_SLUG = new Map(
  SEED_CATEGORIES.map((c) => [c.slug, c.illustrationKey])
);

function parseJsonArray<T>(val: unknown, fallback: T[]): T[] {
  return Array.isArray(val) ? (val as T[]) : fallback;
}

function parseJsonRecord(val: unknown): Record<string, string> {
  if (!val || typeof val !== 'object' || Array.isArray(val)) return {};
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(val)) {
    if (typeof v === 'string') out[k] = v;
  }
  return out;
}

export async function getCompanySettings(): Promise<PublicCompanySettings> {
  if (!isDatabaseConfigured()) {
    return { ...DEFAULT_COMPANY_SETTINGS };
  }
  try {
    const row = await prisma.companySettings.findUnique({ where: { id: 'default' } });
    if (!row) return { ...DEFAULT_COMPANY_SETTINGS };
    return {
      companyName: row.companyName,
      tagline: row.tagline,
      businessEmail: row.businessEmail,
      whatsappNumber: row.whatsappNumber,
      phoneDisplay: row.phoneDisplay,
      addressLine: row.addressLine,
      cityState: row.cityState,
      country: row.country,
      linkedinUrl: row.linkedinUrl ?? '',
      instagramUrl: row.instagramUrl ?? '',
      youtubeUrl: row.youtubeUrl ?? '',
      facebookUrl: row.facebookUrl ?? '',
      ga4MeasurementId: row.ga4MeasurementId ?? process.env.NEXT_PUBLIC_GA4_ID ?? '',
      gscVerificationCode:
        row.gscVerificationCode ?? process.env.NEXT_PUBLIC_GSC_VERIFICATION ?? '',
      turnstileSiteKey:
        row.turnstileSiteKey ?? process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? '',
    };
  } catch {
    return { ...DEFAULT_COMPANY_SETTINGS };
  }
}

export async function getCmsSection<T extends Record<string, unknown>>(
  key: string
): Promise<{ title: string; subtitle: string; content: T }> {
  const fallback = SEED_CMS_SECTIONS[key] ?? {
    title: '',
    subtitle: '',
    content: {},
  };

  if (!isDatabaseConfigured()) {
    return {
      title: fallback.title,
      subtitle: fallback.subtitle ?? '',
      content: fallback.content as T,
    };
  }

  try {
    const row = await prisma.cmsSection.findUnique({ where: { key } });
    if (!row) {
      return {
        title: fallback.title,
        subtitle: fallback.subtitle ?? '',
        content: fallback.content as T,
      };
    }
    const contentObj =
      row.contentJson && typeof row.contentJson === 'object' && !Array.isArray(row.contentJson)
        ? (row.contentJson as T)
        : (fallback.content as T);

    return {
      title: row.title,
      subtitle: row.subtitle ?? fallback.subtitle ?? '',
      content: contentObj,
    };
  } catch {
    return {
      title: fallback.title,
      subtitle: fallback.subtitle ?? '',
      content: fallback.content as T,
    };
  }
}

export async function getActiveCategories(): Promise<PublicCategory[]> {
  if (!isDatabaseConfigured()) {
    return SEED_CATEGORIES.map((c, idx) => ({
      id: `seed-cat-${idx + 1}`,
      slug: c.slug,
      name: c.name,
      shortDescription: c.shortDescription,
      description: c.description,
      imageUrl: c.imageUrl,
      illustrationKey: c.illustrationKey,
      displayOrder: c.displayOrder,
      isFeatured: c.isFeatured,
      seoTitle: c.seoTitle,
      seoDescription: c.seoDescription,
      productCount: SEED_PRODUCTS.filter((p) => p.categorySlug === c.slug).length,
    }));
  }

  try {
    const rows = await prisma.category.findMany({
      where: { isActive: true },
      orderBy: [{ displayOrder: 'asc' }, { name: 'asc' }],
      include: {
        _count: {
          select: { products: { where: { isActive: true } } },
        },
      },
    });
    if (rows.length === 0) {
      return SEED_CATEGORIES.map((c, idx) => ({
        id: `seed-cat-${idx + 1}`,
        slug: c.slug,
        name: c.name,
        shortDescription: c.shortDescription,
        description: c.description,
        imageUrl: c.imageUrl,
        illustrationKey: c.illustrationKey,
        displayOrder: c.displayOrder,
        isFeatured: c.isFeatured,
        seoTitle: c.seoTitle,
        seoDescription: c.seoDescription,
        productCount: SEED_PRODUCTS.filter((p) => p.categorySlug === c.slug).length,
      }));
    }
    return rows.map((r) => ({
      id: r.id,
      slug: r.slug,
      name: r.name,
      shortDescription: r.shortDescription,
      description: r.description,
      imageUrl: r.imageUrl,
      illustrationKey: ILLUSTRATION_BY_SLUG.get(r.slug) ?? 'custom-spec',
      displayOrder: r.displayOrder,
      isFeatured: r.isFeatured,
      seoTitle: r.seoTitle,
      seoDescription: r.seoDescription,
      productCount: r._count.products,
    }));
  } catch {
    return SEED_CATEGORIES.map((c, idx) => ({
      id: `seed-cat-${idx + 1}`,
      slug: c.slug,
      name: c.name,
      shortDescription: c.shortDescription,
      description: c.description,
      imageUrl: c.imageUrl,
      illustrationKey: c.illustrationKey,
      displayOrder: c.displayOrder,
      isFeatured: c.isFeatured,
      seoTitle: c.seoTitle,
      seoDescription: c.seoDescription,
      productCount: SEED_PRODUCTS.filter((p) => p.categorySlug === c.slug).length,
    }));
  }
}

export async function getActiveProducts(options?: {
  categorySlug?: string;
  query?: string;
  featuredOnly?: boolean;
}): Promise<PublicProduct[]> {
  const mapSeed = (): PublicProduct[] => {
    const catMap = new Map(SEED_CATEGORIES.map((c, i) => [c.slug, { ...c, id: `seed-cat-${i + 1}` }]));
    return SEED_PRODUCTS.filter((p) => {
      if (options?.categorySlug && p.categorySlug !== options.categorySlug) return false;
      if (options?.featuredOnly && !p.isFeatured) return false;
      if (options?.query) {
        const q = options.query.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.fabricOptions.some((f) => f.toLowerCase().includes(q))
        );
      }
      return true;
    }).map((p, idx) => {
      const cat = catMap.get(p.categorySlug);
      return {
        id: `seed-prod-${idx + 1}`,
        slug: p.slug,
        categoryId: cat?.id ?? 'seed-cat-1',
        categorySlug: p.categorySlug,
        categoryName: cat?.name ?? p.categorySlug,
        name: p.name,
        skuCode: p.skuCode,
        shortDescription: p.shortDescription,
        description: p.description,
        images: p.images,
        fabricOptions: p.fabricOptions,
        colors: p.colors,
        sizes: p.sizes,
        customizationOptions: p.customizationOptions,
        brandingOptions: p.brandingOptions,
        moq: p.moq,
        moqUnit: p.moqUnit,
        moqNote: p.moqNote,
        manufacturingSpecs: p.manufacturingSpecs,
        isFeatured: p.isFeatured,
        displayOrder: p.displayOrder,
        seoTitle: null,
        seoDescription: null,
      };
    });
  };

  if (!isDatabaseConfigured()) {
    return mapSeed();
  }

  try {
    const rows = await prisma.product.findMany({
      where: {
        isActive: true,
        ...(options?.featuredOnly ? { isFeatured: true } : {}),
        ...(options?.categorySlug ? { category: { slug: options.categorySlug, isActive: true } } : {}),
        ...(options?.query
          ? {
              OR: [
                { name: { contains: options.query, mode: 'insensitive' } },
                { shortDescription: { contains: options.query, mode: 'insensitive' } },
                { description: { contains: options.query, mode: 'insensitive' } },
              ],
            }
          : {}),
      },
      include: {
        category: { select: { id: true, slug: true, name: true } },
      },
      orderBy: [{ displayOrder: 'asc' }, { name: 'asc' }],
    });

    if (rows.length === 0 && !options?.query) {
      // If DB hasn't been seeded yet, display starter catalog seamlessly
      const catCount = await prisma.category.count();
      if (catCount === 0) return mapSeed();
    }

    return rows.map((r) => ({
      id: r.id,
      slug: r.slug,
      categoryId: r.category.id,
      categorySlug: r.category.slug,
      categoryName: r.category.name,
      name: r.name,
      skuCode: r.skuCode,
      shortDescription: r.shortDescription,
      description: r.description,
      images: parseJsonArray<{ url: string; alt: string }>(r.imagesJson, []),
      fabricOptions: parseJsonArray<string>(r.fabricOptionsJson, []),
      colors: parseJsonArray<{ name: string; hex: string }>(r.colorsJson, []),
      sizes: parseJsonArray<string>(r.sizesJson, []),
      customizationOptions: parseJsonArray<string>(r.customizationOptionsJson, []),
      brandingOptions: parseJsonArray<string>(r.brandingOptionsJson, []),
      moq: r.moq,
      moqUnit: r.moqUnit,
      moqNote: r.moqNote,
      manufacturingSpecs: parseJsonRecord(r.manufacturingSpecsJson),
      isFeatured: r.isFeatured,
      displayOrder: r.displayOrder,
      seoTitle: r.seoTitle,
      seoDescription: r.seoDescription,
    }));
  } catch {
    return mapSeed();
  }
}

export async function getCategoryBySlug(slug: string): Promise<PublicCategory | null> {
  const categories = await getActiveCategories();
  return categories.find((c) => c.slug === slug) ?? null;
}

export async function getProductBySlugs(
  categorySlug: string,
  productSlug: string
): Promise<PublicProduct | null> {
  const products = await getActiveProducts({ categorySlug });
  return products.find((p) => p.slug === productSlug) ?? null;
}
