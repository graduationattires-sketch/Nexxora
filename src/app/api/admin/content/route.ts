import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getAuthenticatedAdmin, verifySameOriginRequest } from '@/lib/auth';
import { prisma, isDatabaseConfigured } from '@/lib/prisma';
import { companySettingsSchema } from '@/lib/validation';

export const dynamic = 'force-dynamic';

const cmsPatchSchema = z.object({
  sectionKey: z.string().trim().min(1).max(80),
  title: z.string().trim().min(1).max(240),
  subtitle: z.string().trim().max(1000).optional().nullable(),
  contentJson: z.record(z.unknown()),
});

export async function GET() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  if (!isDatabaseConfigured()) return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });

  const [sections, settings] = await Promise.all([
    prisma.cmsSection.findMany({ orderBy: { key: 'asc' } }),
    prisma.companySettings.findUnique({ where: { id: 'default' } }),
  ]);
  return NextResponse.json({ sections, settings });
}

export async function PUT(request: Request) {
  if (!verifySameOriginRequest(request)) {
    return NextResponse.json({ error: 'Invalid request origin' }, { status: 403 });
  }
  const admin = await getAuthenticatedAdmin();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  if (!isDatabaseConfigured()) return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }

  if ('sectionKey' in body) {
    const parsed = cmsPatchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', issues: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }
    const updated = await prisma.cmsSection.upsert({
      where: { key: parsed.data.sectionKey },
      update: {
        title: parsed.data.title,
        subtitle: parsed.data.subtitle ?? null,
        contentJson: parsed.data.contentJson as object,
      },
      create: {
        key: parsed.data.sectionKey,
        title: parsed.data.title,
        subtitle: parsed.data.subtitle ?? null,
        contentJson: parsed.data.contentJson as object,
      },
    });
    return NextResponse.json({ section: updated });
  }

  const parsed = companySettingsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Settings validation failed', issues: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }
  const d = parsed.data;
  const settings = await prisma.companySettings.upsert({
    where: { id: 'default' },
    update: {
      companyName: d.companyName,
      tagline: d.tagline,
      businessEmail: d.businessEmail,
      whatsappNumber: d.whatsappNumber,
      phoneDisplay: d.phoneDisplay,
      addressLine: d.addressLine,
      cityState: d.cityState,
      country: d.country,
      linkedinUrl: d.linkedinUrl || null,
      instagramUrl: d.instagramUrl || null,
      youtubeUrl: d.youtubeUrl || null,
      facebookUrl: d.facebookUrl || null,
      notificationEmailsJson: d.notificationEmails,
      ga4MeasurementId: d.ga4MeasurementId || null,
      gscVerificationCode: d.gscVerificationCode || null,
      turnstileSiteKey: d.turnstileSiteKey || null,
    },
    create: {
      id: 'default',
      companyName: d.companyName,
      tagline: d.tagline,
      businessEmail: d.businessEmail,
      whatsappNumber: d.whatsappNumber,
      phoneDisplay: d.phoneDisplay,
      addressLine: d.addressLine,
      cityState: d.cityState,
      country: d.country,
      linkedinUrl: d.linkedinUrl || null,
      instagramUrl: d.instagramUrl || null,
      youtubeUrl: d.youtubeUrl || null,
      facebookUrl: d.facebookUrl || null,
      notificationEmailsJson: d.notificationEmails,
      ga4MeasurementId: d.ga4MeasurementId || null,
      gscVerificationCode: d.gscVerificationCode || null,
      turnstileSiteKey: d.turnstileSiteKey || null,
    },
  });

  return NextResponse.json({ settings });
}
