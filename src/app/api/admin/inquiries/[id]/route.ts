import { NextResponse } from 'next/server';
import { getAuthenticatedAdmin, verifySameOriginRequest } from '@/lib/auth';
import { prisma, isDatabaseConfigured } from '@/lib/prisma';
import { inquiryUpdateSchema } from '@/lib/validation';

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
  const parsed = inquiryUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid inquiry update' }, { status: 400 });
  }

  const updated = await prisma.inquiry.update({
    where: { id },
    data: {
      status: parsed.data.status,
      ...(parsed.data.internalNotes !== undefined
        ? { internalNotes: parsed.data.internalNotes }
        : {}),
    },
  });

  return NextResponse.json({ inquiry: updated });
}
