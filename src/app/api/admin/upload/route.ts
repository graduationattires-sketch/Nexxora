import { NextResponse } from 'next/server';
import { getAuthenticatedAdmin, verifySameOriginRequest } from '@/lib/auth';
import { prisma, isDatabaseConfigured } from '@/lib/prisma';
import { validateUploadFile } from '@/lib/security';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  if (!verifySameOriginRequest(request)) {
    return NextResponse.json({ error: 'Invalid request origin' }, { status: 403 });
  }
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });
  }

  const formData = await request.formData().catch(() => null);
  if (!formData) {
    return NextResponse.json({ error: 'Invalid multipart upload' }, { status: 400 });
  }

  const file = formData.get('file');
  const purposeRaw = String(formData.get('purpose') || 'PRODUCT_IMAGE');
  const purpose =
    purposeRaw === 'CATEGORY_IMAGE' || purposeRaw === 'BANNER_IMAGE'
      ? purposeRaw
      : 'PRODUCT_IMAGE';

  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'No image file provided' }, { status: 400 });
  }

  const validation = validateUploadFile(file, true);
  if (!validation.valid) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  const bytes = Buffer.from(await file.arrayBuffer());
  const stored = await prisma.storedFile.create({
    data: {
      filename: file.name.slice(0, 180),
      mimeType: file.type,
      sizeBytes: bytes.length,
      data: bytes,
      purpose,
    },
    select: { id: true, filename: true, mimeType: true, sizeBytes: true },
  });

  return NextResponse.json(
    {
      ok: true,
      file: {
        id: stored.id,
        url: `/api/files/${stored.id}`,
        filename: stored.filename,
        mimeType: stored.mimeType,
        sizeBytes: stored.sizeBytes,
      },
    },
    { status: 201 }
  );
}
