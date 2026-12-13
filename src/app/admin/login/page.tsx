'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Unable to sign in.');
      router.replace('/admin');
      router.refresh();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Unable to sign in. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return <main className="min-h-screen bg-[var(--color-canvas)] grid place-items-center p-5"><section className="w-full max-w-md bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-md)] p-7 sm:p-9"><Link href="/" className="text-sm text-[var(--color-emerald)] hover:underline">← Back to website</Link><p className="mt-8 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-emerald)]">Nexora Admin</p><h1 className="font-display text-3xl text-[var(--color-forest)] mt-2">Sign in</h1><p className="text-sm text-[var(--color-ink-secondary)] mt-2">Manage buyer inquiries and product information.</p><form onSubmit={submit} className="mt-7 space-y-5">{error && <p role="alert" className="p-3 rounded-md bg-[var(--color-danger-bg)] text-sm text-[var(--color-danger)]">{error}</p>}<div><label htmlFor="admin-email" className="block text-sm font-medium mb-1.5">Email</label><input id="admin-email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full min-h-11 px-3 rounded-md border border-[var(--color-border-strong)] bg-white" /></div><div><label htmlFor="admin-password" className="block text-sm font-medium mb-1.5">Password</label><input id="admin-password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full min-h-11 px-3 rounded-md border border-[var(--color-border-strong)] bg-white" /></div><button disabled={busy} className="nx-btn-primary w-full disabled:opacity-60">{busy ? 'Signing in…' : 'Sign in to admin'}</button></form></section></main>;
}
