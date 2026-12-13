import { NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '@/lib/auth';
import { prisma, isDatabaseConfigured } from '@/lib/prisma';
import { sanitizeCsvCell } from '@/lib/security';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  if (!isDatabaseConfigured()) return NextResponse.json({ error: 'Database unavailable' }, { status: 503 });

  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');

  const rows = await prisma.inquiry.findMany({
    where:
      status &&
      ['NEW', 'CONTACTED', 'QUOTED', 'NEGOTIATION', 'WON', 'LOST'].includes(status)
        ? { status: status as 'NEW' | 'CONTACTED' | 'QUOTED' | 'NEGOTIATION' | 'WON' | 'LOST' }
        : undefined,
    orderBy: { createdAt: 'desc' },
  });

  const headers = [
    'Reference Code',
    'Created At (UTC)',
    'Type',
    'Status',
    'Buyer Name',
    'Company Name',
    'Business Email',
    'Country',
    'Phone / WhatsApp',
    'Product Category',
    'Product Name',
    'Estimated Quantity',
    'Customization Requirements',
    'Target Delivery Date',
    'Additional Info',
    'Attachment',
    'Email Notification',
    'Internal Notes',
  ];

  const lines = [headers.map(sanitizeCsvCell).join(',')];
  for (const r of rows) {
    lines.push(
      [
        r.referenceCode,
        r.createdAt.toISOString(),
        r.type,
        r.status,
        r.buyerName,
        r.companyName,
        r.businessEmail,
        r.country,
        r.phoneWhatsapp,
        r.productCategory,
        r.productName,
        r.estimatedQuantity,
        r.customizationRequirements,
        r.targetDeliveryDate,
        r.additionalInfo,
        r.attachmentName,
        r.emailNotificationStatus,
        r.internalNotes,
      ]
        .map(sanitizeCsvCell)
        .join(',')
    );
  }

  return new NextResponse(lines.join('\r\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="nexora-inquiries-${new Date().toISOString().slice(0, 10)}.csv"`,
      'Cache-Control': 'no-store',
    },
  });
}
