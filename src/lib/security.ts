import crypto from 'node:crypto';

const SCRYPT_KEYLEN = 64;
const SCRYPT_COST = 16384;
const SCRYPT_BLOCK_SIZE = 8;
const SCRYPT_PARALLEL = 1;

function getSecuritySecret(): string {
  const configured = process.env.SESSION_SECRET;
  if (process.env.NODE_ENV === 'production') {
    if (!configured || configured.length < 32) {
      throw new Error('SESSION_SECRET must be configured with at least 32 characters in production.');
    }
    return configured;
  }
  return configured || 'nexora-dev-fallback-secret-change-in-prod';
}

export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = await new Promise<Buffer>((resolve, reject) => {
    crypto.scrypt(
      password,
      salt,
      SCRYPT_KEYLEN,
      { N: SCRYPT_COST, r: SCRYPT_BLOCK_SIZE, p: SCRYPT_PARALLEL },
      (err, key) => {
        if (err) reject(err);
        else resolve(key);
      }
    );
  });
  return `scrypt$${salt}$${derived.toString('hex')}`;
}

export async function verifyPassword(password: string, storedHash: string): Promise<boolean> {
  const parts = storedHash.split('$');
  if (parts.length !== 3 || parts[0] !== 'scrypt') {
    return false;
  }
  const [, salt, expectedHex] = parts;
  const expectedBuf = Buffer.from(expectedHex, 'hex');
  const derived = await new Promise<Buffer>((resolve, reject) => {
    crypto.scrypt(
      password,
      salt,
      expectedBuf.length,
      { N: SCRYPT_COST, r: SCRYPT_BLOCK_SIZE, p: SCRYPT_PARALLEL },
      (err, key) => {
        if (err) reject(err);
        else resolve(key);
      }
    );
  });
  if (derived.length !== expectedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(derived, expectedBuf);
}

export function generateSessionToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

export function hashToken(token: string): string {
  const secret = getSecuritySecret();
  return crypto.createHmac('sha256', secret).update(token).digest('hex');
}

export function hashIp(ip: string): string {
  const salt = getSecuritySecret();
  return crypto.createHmac('sha256', salt).update(ip).digest('hex').slice(0, 24);
}

export const ALLOWED_UPLOAD_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
]);

export const ALLOWED_UPLOAD_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.pdf']);

export const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
]);

export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

export function validateUploadFile(
  file: { name: string; type: string; size: number },
  imagesOnly = false
): { valid: true } | { valid: false; error: string } {
  if (file.size <= 0) {
    return { valid: false, error: 'Uploaded file is empty.' };
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return { valid: false, error: 'File exceeds the 5 MB size limit.' };
  }
  const allowedMimes = imagesOnly ? ALLOWED_IMAGE_MIME_TYPES : ALLOWED_UPLOAD_MIME_TYPES;
  if (!allowedMimes.has(file.type)) {
    return {
      valid: false,
      error: imagesOnly
        ? 'Only JPG, PNG, and WebP images are allowed.'
        : 'Only JPG, PNG, WebP, or PDF reference files are allowed.',
    };
  }
  const match = file.name.toLowerCase().match(/\.[^.]+$/);
  const ext = match ? match[0] : '';
  const allowedExts = imagesOnly
    ? new Set(['.jpg', '.jpeg', '.png', '.webp'])
    : ALLOWED_UPLOAD_EXTENSIONS;
  if (!ext || !allowedExts.has(ext)) {
    return { valid: false, error: 'File extension is not permitted.' };
  }
  return { valid: true };
}

// Simple in-memory sliding window rate limiter (serverless-friendly per-instance defense;
// pairs with Turnstile & honeypot for layered B2B inquiry anti-spam).
const rateWindowMap = new Map<string, number[]>();

export function checkRateLimit(
  key: string,
  maxRequests = 8,
  windowMs = 15 * 60 * 1000
): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const timestamps = (rateWindowMap.get(key) ?? []).filter((ts) => now - ts < windowMs);
  if (timestamps.length >= maxRequests) {
    const oldest = timestamps[0];
    const retryAfterSeconds = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
    rateWindowMap.set(key, timestamps);
    return { allowed: false, retryAfterSeconds };
  }
  timestamps.push(now);
  rateWindowMap.set(key, timestamps);
  return { allowed: true, retryAfterSeconds: 0 };
}

export function sanitizeCsvCell(value: string | null | undefined): string {
  const raw = (value ?? '').replace(/\r?\n/g, ' ').trim();
  // Prevent CSV formula injection (=, +, -, @, tab, CR)
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${safe.replace(/"/g, '""')}"`;
}
