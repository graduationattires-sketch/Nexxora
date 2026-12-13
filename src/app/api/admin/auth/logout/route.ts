import { NextResponse } from 'next/server';
import { revokeAdminSession, verifySameOriginRequest } from '@/lib/auth';

export async function POST(request: Request) {
  if (!verifySameOriginRequest(request)) {
    return NextResponse.json({ error: 'Invalid request origin' }, { status: 403 });
  }
  await revokeAdminSession();
  return NextResponse.json({ ok: true });
}
