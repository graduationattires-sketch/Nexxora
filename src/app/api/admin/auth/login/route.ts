import { NextResponse } from 'next/server';
import { z } from 'zod';
import {
  authenticateAdminCredentials,
  createAdminSession,
  verifySameOriginRequest,
} from '@/lib/auth';
import { isDatabaseConfigured } from '@/lib/prisma';
import { checkRateLimit, hashIp } from '@/lib/security';

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1).max(200),
});

export async function POST(request: Request) {
  if (!verifySameOriginRequest(request)) {
    return NextResponse.json({ error: 'Invalid request origin' }, { status: 403 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: 'Database is not configured. Configure DATABASE_URL to sign in.' },
      { status: 503 }
    );
  }

  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown';
  const rate = checkRateLimit(`admin-login:${hashIp(ip)}`, 10, 15 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: 'Too many login attempts. Please wait and try again.' },
      { status: 429, headers: { 'Retry-After': String(rate.retryAfterSeconds) } }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Please enter a valid email and password.' }, { status: 400 });
  }

  const admin = await authenticateAdminCredentials(parsed.data.email, parsed.data.password);
  if (!admin) {
    return NextResponse.json({ error: 'Invalid credentials.' }, { status: 401 });
  }

  await createAdminSession(admin.id);

  return NextResponse.json({
    ok: true,
    user: { id: admin.id, email: admin.email, name: admin.name, role: admin.role },
  });
}
