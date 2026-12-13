import { z } from 'zod';

export const inquirySchema = z.object({
  type: z.enum(['QUOTE', 'CONTACT']).default('QUOTE'),
  buyerName: z.string().trim().min(2, 'Buyer name is required').max(120),
  companyName: z.string().trim().min(2, 'Company name is required').max(160),
  businessEmail: z.string().trim().email('Valid business email is required').max(180),
  country: z.string().trim().min(2, 'Country is required').max(100),
  phoneWhatsapp: z.string().trim().min(6, 'Phone or WhatsApp number is required').max(60),
  productCategory: z.string().trim().max(140).optional().nullable(),
  productName: z.string().trim().max(180).optional().nullable(),
  productId: z.string().trim().max(64).optional().nullable(),
  estimatedQuantity: z.string().trim().max(120).optional().nullable(),
  customizationRequirements: z.string().trim().max(1500).optional().nullable(),
  targetDeliveryDate: z.string().trim().max(80).optional().nullable(),
  additionalInfo: z.string().trim().max(3000).optional().nullable(),
  website: z.string().max(100).optional(), // Honeypot field — must stay empty
  turnstileToken: z.string().optional(),
});

export const categoryMutationSchema = z.object({
  name: z.string().trim().min(2).max(120),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/, 'Slug may only contain lowercase letters, numbers, and hyphens'),
  shortDescription: z.string().trim().min(8).max(260),
  description: z.string().trim().min(10).max(3000),
  imageUrl: z.string().trim().max(500).optional().nullable(),
  displayOrder: z.coerce.number().int().min(0).max(9999).default(0),
  isFeatured: z.boolean().default(true),
  isActive: z.boolean().default(true),
  seoTitle: z.string().trim().max(120).optional().nullable(),
  seoDescription: z.string().trim().max(260).optional().nullable(),
});

export const productMutationSchema = z.object({
  categoryId: z.string().trim().min(1),
  name: z.string().trim().min(2).max(160),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(160)
    .regex(/^[a-z0-9-]+$/, 'Slug may only contain lowercase letters, numbers, and hyphens'),
  skuCode: z.string().trim().max(60).optional().nullable(),
  shortDescription: z.string().trim().min(8).max(320),
  description: z.string().trim().min(10).max(5000),
  images: z
    .array(
      z.object({
        url: z.string().trim().min(1).max(500),
        alt: z.string().trim().max(200).default(''),
      })
    )
    .default([]),
  fabricOptions: z.array(z.string().trim().min(1).max(120)).default([]),
  colors: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(60),
        hex: z
          .string()
          .trim()
          .regex(/^#[0-9A-Fa-f]{6}$/, 'Color hex must be #RRGGBB'),
      })
    )
    .default([]),
  sizes: z.array(z.string().trim().min(1).max(40)).default([]),
  customizationOptions: z.array(z.string().trim().min(1).max(120)).default([]),
  brandingOptions: z.array(z.string().trim().min(1).max(120)).default([]),
  moq: z.coerce.number().int().min(1).max(1000000).nullable().optional(),
  moqUnit: z.string().trim().min(1).max(40).default('pieces'),
  moqNote: z.string().trim().max(240).optional().nullable(),
  manufacturingSpecs: z.record(z.string().trim().min(1).max(100), z.string().trim().max(240)).default({}),
  isFeatured: z.boolean().default(false),
  isActive: z.boolean().default(true),
  displayOrder: z.coerce.number().int().min(0).max(9999).default(0),
  seoTitle: z.string().trim().max(120).optional().nullable(),
  seoDescription: z.string().trim().max(260).optional().nullable(),
});

export const inquiryUpdateSchema = z.object({
  status: z.enum(['NEW', 'CONTACTED', 'QUOTED', 'NEGOTIATION', 'WON', 'LOST']),
  internalNotes: z.string().trim().max(4000).optional().nullable(),
});

export const companySettingsSchema = z.object({
  companyName: z.string().trim().min(2).max(160),
  tagline: z.string().trim().min(2).max(200),
  businessEmail: z.string().trim().email().max(180),
  whatsappNumber: z.string().trim().min(6).max(60),
  phoneDisplay: z.string().trim().min(6).max(60),
  addressLine: z.string().trim().min(2).max(300),
  cityState: z.string().trim().min(2).max(120),
  country: z.string().trim().min(2).max(100),
  linkedinUrl: z.string().trim().max(300).optional().nullable(),
  instagramUrl: z.string().trim().max(300).optional().nullable(),
  youtubeUrl: z.string().trim().max(300).optional().nullable(),
  facebookUrl: z.string().trim().max(300).optional().nullable(),
  notificationEmails: z.array(z.string().trim().email()).default([]),
  ga4MeasurementId: z.string().trim().max(40).optional().nullable(),
  gscVerificationCode: z.string().trim().max(120).optional().nullable(),
  turnstileSiteKey: z.string().trim().max(120).optional().nullable(),
});
