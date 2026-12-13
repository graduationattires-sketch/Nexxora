import { PrismaClient } from '@prisma/client';
import { hashPassword } from '../src/lib/security';
import {
  DEFAULT_COMPANY_SETTINGS,
  SEED_CATEGORIES,
  SEED_CMS_SECTIONS,
  SEED_PRODUCTS,
} from '../src/lib/seed-data';

const prisma = new PrismaClient();

async function main() {
  const configuredEmail = process.env.ADMIN_SEED_EMAIL?.trim();
  const configuredPassword = process.env.ADMIN_SEED_PASSWORD;
  if (!configuredEmail || !configuredPassword || configuredPassword.length < 16) {
    throw new Error(
      'Seeding requires ADMIN_SEED_EMAIL and an ADMIN_SEED_PASSWORD of at least 16 characters.'
    );
  }
  const seedEmail = configuredEmail.toLowerCase();
  const seedPassword = configuredPassword;
  const seedName = process.env.ADMIN_SEED_NAME || 'Nexora Admin';

  const existingAdmin = await prisma.adminUser.findUnique({ where: { email: seedEmail } });
  if (!existingAdmin) {
    const passwordHash = await hashPassword(seedPassword);
    await prisma.adminUser.create({
      data: {
        email: seedEmail,
        name: seedName,
        passwordHash,
        role: 'ADMIN',
      },
    });
    console.log(`Seeded admin user: ${seedEmail}`);
  }

  await prisma.companySettings.upsert({
    where: { id: 'default' },
    update: {},
    create: {
      id: 'default',
      companyName: DEFAULT_COMPANY_SETTINGS.companyName,
      tagline: DEFAULT_COMPANY_SETTINGS.tagline,
      businessEmail: DEFAULT_COMPANY_SETTINGS.businessEmail,
      whatsappNumber: DEFAULT_COMPANY_SETTINGS.whatsappNumber,
      phoneDisplay: DEFAULT_COMPANY_SETTINGS.phoneDisplay,
      addressLine: DEFAULT_COMPANY_SETTINGS.addressLine,
      cityState: DEFAULT_COMPANY_SETTINGS.cityState,
      country: DEFAULT_COMPANY_SETTINGS.country,
      notificationEmailsJson: DEFAULT_COMPANY_SETTINGS.notificationEmails,
    },
  });

  for (const [key, section] of Object.entries(SEED_CMS_SECTIONS)) {
    await prisma.cmsSection.upsert({
      where: { key },
      update: {},
      create: {
        key,
        title: section.title,
        subtitle: section.subtitle ?? null,
        contentJson: section.content as object,
      },
    });
  }

  const categoryIdBySlug = new Map<string, string>();
  for (const cat of SEED_CATEGORIES) {
    const upserted = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: {
        slug: cat.slug,
        name: cat.name,
        shortDescription: cat.shortDescription,
        description: cat.description,
        imageUrl: cat.imageUrl,
        displayOrder: cat.displayOrder,
        isFeatured: cat.isFeatured,
        isActive: true,
        seoTitle: cat.seoTitle,
        seoDescription: cat.seoDescription,
      },
    });
    categoryIdBySlug.set(cat.slug, upserted.id);
  }

  for (const prod of SEED_PRODUCTS) {
    const categoryId = categoryIdBySlug.get(prod.categorySlug);
    if (!categoryId) continue;

    await prisma.product.upsert({
      where: { slug: prod.slug },
      update: {},
      create: {
        slug: prod.slug,
        categoryId,
        name: prod.name,
        skuCode: prod.skuCode,
        shortDescription: prod.shortDescription,
        description: prod.description,
        imagesJson: prod.images,
        fabricOptionsJson: prod.fabricOptions,
        colorsJson: prod.colors,
        sizesJson: prod.sizes,
        customizationOptionsJson: prod.customizationOptions,
        brandingOptionsJson: prod.brandingOptions,
        moq: prod.moq,
        moqUnit: prod.moqUnit,
        moqNote: prod.moqNote,
        manufacturingSpecsJson: prod.manufacturingSpecs,
        isFeatured: prod.isFeatured,
        isActive: true,
        displayOrder: prod.displayOrder,
      },
    });
  }

  console.log('Seeded Nexora categories, products, CMS sections, and settings.');
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
