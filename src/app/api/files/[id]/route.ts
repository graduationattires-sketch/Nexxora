import { NextResponse } from 'next/server';
import { prisma, isDatabaseConfigured } from '@/lib/prisma';
import { getAuthenticatedAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: 'Storage unavailable' }, { status: 503 });
  }

  const { id } = await context.params;
  if (!id || id.length > 64) {
    return NextResponse.json({ error: 'Invalid file ID' }, { status: 400 });
  }

  const file = await prisma.storedFile.findUnique({ where: { id } });
  if (!file) {
    return NextResponse.json({ error: 'File not found' }, { status: 404 });
  }

  // Inquiry reference attachments are confidential buyer files (tech packs / artwork)
  // and require an authenticated admin session to download.
  if (file.purpose === 'INQUIRY_ATTACHMENT') {
    const admin = await getAuthenticatedAdmin();
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
  }

  const safeName = file.filename.replace(/[^a-zA-Z0-9._-]/g, '_');
  const disposition = file.purpose === 'INQUIRY_ATTACHMENT' ? 'attachment' : 'inline';

  return new NextResponse(Buffer.from(file.data), {
    status: 200,
    headers: {
      'Content-Type': file.mimeType,
      'Content-Length': String(file.sizeBytes),
      'Content-Disposition': `${disposition}; filename="${safeName}"`,
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control':
        file.purpose === 'INQUIRY_ATTACHMENT'
          ? 'private, no-store'
          : 'public, max-age=31536000, immutable',
    },
  });
}
