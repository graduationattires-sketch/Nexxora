import { cookies, headers } from 'next/headers';
import { prisma, isDatabaseConfigured } from '@/lib/prisma';
import { generateSessionToken, hashToken, verifyPassword } from '@/lib/security';

export const ADMIN_SESSION_COOKIE = 'nexora_admin_session';
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

export interface AuthenticatedAdmin {
  id: string;
  email: string;
  name: string;
  role: 'ADMIN' | 'EDITOR';
}

export async function createAdminSession(adminUserId: string): Promise<string> {
  const rawToken = generateSessionToken();
  const tokenHash = hashToken(rawToken);
  const hdrs = await headers();
  const userAgent = hdrs.get('user-agent')?.slice(0, 240) ?? null;
  const ipAddress =
    hdrs.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    hdrs.get('x-real-ip') ||
    null;

  await prisma.adminSession.create({
    data: {
      tokenHash,
      adminUserId,
      userAgent,
      ipAddress,
      expiresAt: new Date(Date.now() + SESSION_TTL_MS),
    },
  });

  const cookieStore = await cookies();
  cookieStore.set(ADMIN_SESSION_COOKIE, rawToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
  });

  return rawToken;
}

export async function getAuthenticatedAdmin(): Promise<AuthenticatedAdmin | null> {
  if (!isDatabaseConfigured()) return null;

  const cookieStore = await cookies();
  const rawToken = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  if (!rawToken) return null;

  const tokenHash = hashToken(rawToken);
  try {
    const session = await prisma.adminSession.findUnique({
      where: { tokenHash },
      include: {
        adminUser: {
          select: {
            id: true,
            email: true,
            name: true,
            role: true,
            isActive: true,
          },
        },
      },
    });

    if (!session || !session.adminUser.isActive || session.expiresAt < new Date()) {
      return null;
    }

    return {
      id: session.adminUser.id,
      email: session.adminUser.email,
      name: session.adminUser.name,
      role: session.adminUser.role,
    };
  } catch {
    return null;
  }
}

export async function revokeAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  if (rawToken && isDatabaseConfigured()) {
    const tokenHash = hashToken(rawToken);
    await prisma.adminSession.deleteMany({ where: { tokenHash } }).catch(() => {});
  }
  cookieStore.delete(ADMIN_SESSION_COOKIE);
}

export async function authenticateAdminCredentials(
  email: string,
  password: string
): Promise<AuthenticatedAdmin | null> {
  if (!isDatabaseConfigured()) return null;

  const user = await prisma.adminUser.findUnique({
    where: { email: email.toLowerCase().trim() },
  });
  if (!user || !user.isActive) {
    return null;
  }
  const ok = await verifyPassword(password, user.passwordHash);
  if (!ok) return null;

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
  };
}

export function verifySameOriginRequest(request: Request): boolean {
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (!origin || !host) {
    // Allow non-browser server-side calls only when origin is absent and referer matches or in dev
    return process.env.NODE_ENV !== 'production';
  }
  try {
    const originHost = new URL(origin).host;
    return originHost === host;
  } catch {
    return false;
  }
}
