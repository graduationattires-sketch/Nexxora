import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { prisma, isDatabaseConfigured } from '@/lib/prisma';
import { inquirySchema } from '@/lib/validation';
import { checkRateLimit, hashIp, validateUploadFile } from '@/lib/security';
import { dispatchInquiryNotification } from '@/lib/email';

export const dynamic = 'force-dynamic';

function getClientIp(request: Request): string {
  const fwd = request.headers.get('x-forwarded-for');
  if (fwd) return fwd.split(',')[0].trim();
  return request.headers.get('x-real-ip') || 'unknown';
}

async function verifyTurnstileIfConfigured(token: string | undefined, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  try {
    const body = new URLSearchParams({
      secret,
      response: token,
      remoteip: ip,
    });
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    });
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: 'Inquiry database is not configured yet. Please configure DATABASE_URL.' },
      { status: 503 }
    );
  }

  const clientIp = getClientIp(request);
  const ipDigest = hashIp(clientIp);
  const limit = checkRateLimit(`inquiry:${ipDigest}`, 8, 15 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Too many submissions. Please wait a few minutes and try again.' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSeconds) } }
    );
  }

  let rawFields: Record<string, unknown> = {};
  let uploadedFile: File | null = null;

  const contentType = request.headers.get('content-type') || '';
  if (contentType.includes('multipart/form-data')) {
    const formData = await request.formData();
    const entries: Record<string, unknown> = {};
    for (const [key, value] of formData.entries()) {
      if (value instanceof File) {
        if (key === 'referenceFile' && value.size > 0) {
          uploadedFile = value;
        }
      } else {
        entries[key] = value;
      }
    }
    rawFields = entries;
  } else {
    rawFields = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  }

  const parsed = inquirySchema.safeParse(rawFields);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: 'Please review the highlighted form fields.',
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Honeypot anti-spam trap (bots fill hidden "website" field)
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json(
      {
        ok: true,
        referenceCode: 'NX-RECEIVED',
        message: 'Thank you. Your inquiry has been recorded.',
      },
      { status: 201 }
    );
  }

  const turnstileOk = await verifyTurnstileIfConfigured(data.turnstileToken, clientIp);
  if (!turnstileOk) {
    return NextResponse.json(
      { error: 'Spam verification failed. Please complete the verification check and retry.' },
      { status: 400 }
    );
  }

  let attachmentFileId: string | null = null;
  let attachmentName: string | null = null;

  if (uploadedFile) {
    const validation = validateUploadFile(uploadedFile, false);
    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }
    const bytes = Buffer.from(await uploadedFile.arrayBuffer());
    const stored = await prisma.storedFile.create({
      data: {
        filename: uploadedFile.name.slice(0, 180),
        mimeType: uploadedFile.type,
        sizeBytes: bytes.length,
        data: bytes,
        purpose: 'INQUIRY_ATTACHMENT',
      },
      select: { id: true, filename: true },
    });
    attachmentFileId = stored.id;
    attachmentName = stored.filename;
  }

  const year = new Date().getUTCFullYear();
  const suffix = crypto.randomBytes(3).toString('hex').toUpperCase();
  const referenceCode = `NX-${year}-${suffix}`;

  const created = await prisma.inquiry.create({
    data: {
      referenceCode,
      type: data.type,
      buyerName: data.buyerName,
      companyName: data.companyName,
      businessEmail: data.businessEmail,
      country: data.country,
      phoneWhatsapp: data.phoneWhatsapp,
      productCategory: data.productCategory || null,
      productName: data.productName || null,
      productId: data.productId || null,
      estimatedQuantity: data.estimatedQuantity || null,
      customizationRequirements: data.customizationRequirements || null,
      targetDeliveryDate: data.targetDeliveryDate || null,
      additionalInfo: data.additionalInfo || null,
      attachmentFileId,
      attachmentName,
      status: 'NEW',
      ipHash: ipDigest,
    },
  });

  const settings = await prisma.companySettings
    .findUnique({ where: { id: 'default' } })
    .catch(() => null);

  const configuredRecipients = Array.isArray(settings?.notificationEmailsJson)
    ? (settings?.notificationEmailsJson as string[])
    : [];

  const emailResult = await dispatchInquiryNotification({
    referenceCode: created.referenceCode,
    type: created.type,
    buyerName: created.buyerName,
    companyName: created.companyName,
    businessEmail: created.businessEmail,
    country: created.country,
    phoneWhatsapp: created.phoneWhatsapp,
    productCategory: created.productCategory,
    productName: created.productName,
    estimatedQuantity: created.estimatedQuantity,
    customizationRequirements: created.customizationRequirements,
    targetDeliveryDate: created.targetDeliveryDate,
    additionalInfo: created.additionalInfo,
    attachmentName: created.attachmentName,
    recipients: configuredRecipients,
  });

  await prisma.inquiry.update({
    where: { id: created.id },
    data: {
      emailNotificationStatus: emailResult.status,
      emailNotificationDetail: emailResult.detail,
    },
  });

  return NextResponse.json(
    {
      ok: true,
      referenceCode: created.referenceCode,
      message: 'Your inquiry has been submitted. Our India product team will respond shortly.',
    },
    { status: 201 }
  );
}
