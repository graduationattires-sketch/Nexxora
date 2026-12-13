import { redirect } from 'next/navigation';
import Link from 'next/link';
import { getAuthenticatedAdmin } from '@/lib/auth';
import { AdminInquiries } from '@/components/AdminInquiries';
import { AdminSignOut } from '@/components/AdminSignOut';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) redirect('/admin/login');
  return <main className="min-h-screen bg-[var(--color-canvas)]"><header className="bg-[var(--color-forest)] text-white"><div className="nx-container py-5 flex items-center justify-between"><div><p className="font-display text-xl">NEXORA <span className="font-sans text-xs text-[var(--color-on-dark-muted)]">ADMIN</span></p><p className="text-xs text-[var(--color-on-dark-muted)] mt-1">Signed in as {admin.name}</p></div><div className="flex items-center gap-4"><Link href="/" className="text-sm hover:underline">View website</Link><AdminSignOut /></div></div></header><section className="nx-container py-10"><div className="flex flex-wrap items-end justify-between gap-4 mb-7"><div><p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-emerald)]">Buyer pipeline</p><h1 className="font-display text-3xl sm:text-4xl text-[var(--color-forest)] mt-1">Inquiries</h1><p className="text-sm text-[var(--color-ink-secondary)] mt-2">Review requests and update their follow-up status.</p></div><a href="/api/admin/inquiries/export" className="nx-btn-secondary">Export CSV</a></div><AdminInquiries /></section></main>;
}
