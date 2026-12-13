'use client';

import { useRouter } from 'next/navigation';

export function AdminSignOut() {
  const router = useRouter();
  async function signOut() {
    await fetch('/api/admin/auth/logout', { method: 'POST' });
    router.replace('/admin/login');
    router.refresh();
  }
  return <button type="button" onClick={() => void signOut()} className="px-4 min-h-10 rounded-full border border-white/40 text-sm hover:bg-white/10">Sign out</button>;
}
