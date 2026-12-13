import { NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '@/lib/auth';
import { prisma, isDatabaseConfigured } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  if (!isDatabaseConfigured()) return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });

  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');

  const inquiries = await prisma.inquiry.findMany({
    where:
      status &&
      ['NEW', 'CONTACTED', 'QUOTED', 'NEGOTIATION', 'WON', 'LOST'].includes(status)
        ? { status: status as 'NEW' | 'CONTACTED' | 'QUOTED' | 'NEGOTIATION' | 'WON' | 'LOST' }
        : undefined,
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json({ inquiries });
}
