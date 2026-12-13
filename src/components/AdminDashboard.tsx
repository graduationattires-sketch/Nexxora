'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Boxes,
  FolderTree,
  LayoutDashboard,
  MessageSquareText,
  PanelsTopLeft,
  Settings2,
} from 'lucide-react';
import { AdminInquiries } from '@/components/AdminInquiries';
import { AdminSignOut } from '@/components/AdminSignOut';
import { AdminCatalog } from '@/components/AdminCatalog';
import { AdminSiteContent } from '@/components/AdminSiteContent';

type Section = 'overview' | 'inquiries' | 'products' | 'categories' | 'content' | 'settings';
type Counts = { inquiries: number; products: number; categories: number; sections: number };

const navItems: { id: Section; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'inquiries', label: 'Inquiries', icon: MessageSquareText },
  { id: 'products', label: 'Products', icon: Boxes },
  { id: 'categories', label: 'Categories', icon: FolderTree },
  { id: 'content', label: 'Site content', icon: PanelsTopLeft },
  { id: 'settings', label: 'Settings', icon: Settings2 },
];

const initialCounts: Counts = { inquiries: 0, products: 0, categories: 0, sections: 0 };

export function AdminDashboard({ adminName }: { adminName: string }) {
  const [section, setSection] = useState<Section>('overview');
  const [counts, setCounts] = useState(initialCounts);
  const [newCount, setNewCount] = useState(0);

  useEffect(() => {
    let active = true;
    async function loadSummary() {
      const [inquiries, products, categories, content] = await Promise.all([
        fetch('/api/admin/inquiries', { cache: 'no-store' }),
        fetch('/api/admin/products', { cache: 'no-store' }),
        fetch('/api/admin/categories', { cache: 'no-store' }),
        fetch('/api/admin/content', { cache: 'no-store' }),
      ]);
      if ([inquiries, products, categories, content].some((response) => response.status === 401)) {
        window.location.assign('/admin/login');
        return;
      }
      const [inquiryData, productData, categoryData, contentData] = await Promise.all([
        inquiries.json(), products.json(), categories.json(), content.json(),
      ]);
      if (!active) return;
      const rows = Array.isArray(inquiryData.inquiries) ? inquiryData.inquiries : [];
      setCounts({
        inquiries: rows.length,
        products: Array.isArray(productData.products) ? productData.products.length : 0,
        categories: Array.isArray(categoryData.categories) ? categoryData.categories.length : 0,
        sections: Array.isArray(contentData.sections) ? contentData.sections.length : 0,
      });
      setNewCount(rows.filter((row: { status?: string }) => row.status === 'NEW').length);
    }
    void loadSummary().catch(() => {});
    return () => { active = false; };
  }, []);

  const current = navItems.find((item) => item.id === section) ?? navItems[0];

  return (
    <main className="nx-admin min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <header className="sticky top-0 z-30 border-b border-[var(--color-border)] bg-white/95 backdrop-blur-sm">
        <div className="nx-container flex min-h-[72px] items-center justify-between gap-4 py-3">
          <Link href="/" className="flex min-w-0 items-center gap-3" aria-label="Nexora website home">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-forest)] text-sm font-semibold text-white">N</span>
            <span className="min-w-0">
              <span className="block truncate font-display text-lg leading-tight text-[var(--color-forest)]">NEXORA</span>
              <span className="block text-[11px] text-[var(--color-ink-muted)]">Operations workspace</span>
            </span>
          </Link>
          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            <span className="hidden max-w-40 truncate text-sm text-[var(--color-ink-secondary)] sm:block">{adminName}</span>
            <Link href="/" className="hidden items-center gap-1 text-sm font-medium text-[var(--color-forest)] hover:text-[var(--color-emerald)] md:inline-flex">
              View site <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <AdminSignOut />
          </div>
        </div>
        <nav aria-label="Admin sections" className="nx-container -mb-px flex gap-1 overflow-x-auto pb-0 [scrollbar-width:thin]">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              aria-current={section === id ? 'page' : undefined}
              onClick={() => setSection(id)}
              className={`inline-flex min-h-12 shrink-0 items-center gap-2 border-b-2 px-3 text-sm font-medium transition-colors sm:px-4 ${section === id ? 'border-[var(--color-emerald)] text-[var(--color-forest)]' : 'border-transparent text-[var(--color-ink-muted)] hover:text-[var(--color-forest)]'}`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />{label}
              {id === 'inquiries' && newCount > 0 && <span className="rounded-full bg-[var(--color-emerald-soft)] px-2 py-0.5 text-xs tabular-nums text-[var(--color-forest)]">{newCount}</span>}
            </button>
          ))}
        </nav>
      </header>

      <div className="nx-container py-6 sm:py-9 lg:py-11">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
          <div>
            <p className="text-sm font-medium text-[var(--color-emerald)]">Nexora International Exports</p>
            <h1 className="mt-1 font-display text-3xl leading-tight text-[var(--color-forest)] sm:text-4xl">{section === 'overview' ? 'Workspace overview' : current.label}</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--color-ink-secondary)]">
              {section === 'overview' ? 'Manage buyer requests, garment catalogue, and the content shown across your website.' : `Manage ${current.label.toLowerCase()} for your public website.`}
            </p>
          </div>
          {section === 'inquiries' && <a href="/api/admin/inquiries/export" className="nx-btn-secondary">Export inquiries</a>}
        </div>

        {section === 'overview' && <Overview counts={counts} newCount={newCount} onOpen={setSection} />}
        {section === 'inquiries' && <AdminInquiries />}
        {section === 'products' && <AdminCatalog initialTab="products" onCountsChange={(next) => setCounts((old) => ({ ...old, ...next }))} />}
        {section === 'categories' && <AdminCatalog initialTab="categories" onCountsChange={(next) => setCounts((old) => ({ ...old, ...next }))} />}
        {section === 'content' && <AdminSiteContent mode="content" />}
        {section === 'settings' && <AdminSiteContent mode="settings" />}
      </div>
    </main>
  );
}

function Overview({ counts, newCount, onOpen }: { counts: Counts; newCount: number; onOpen: (section: Section) => void }) {
  const stats = [
    { label: 'Buyer inquiries', value: counts.inquiries, icon: MessageSquareText, section: 'inquiries' as const, note: `${newCount} need first review` },
    { label: 'Garment products', value: counts.products, icon: Boxes, section: 'products' as const, note: 'Catalogue entries' },
    { label: 'Product categories', value: counts.categories, icon: FolderTree, section: 'categories' as const, note: 'Buyer-facing collections' },
    { label: 'Website sections', value: counts.sections, icon: PanelsTopLeft, section: 'content' as const, note: 'Editable page content' },
  ];
  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, section, note }) => (
          <button key={label} type="button" onClick={() => onOpen(section)} className="nx-admin-stat group flex min-h-32 flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-white p-5 text-left transition hover:border-[var(--color-emerald)] hover:shadow-[var(--shadow-card)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-emerald)]">
            <span className="flex items-center justify-between gap-3 text-sm text-[var(--color-ink-secondary)]"><span>{label}</span><Icon className="h-5 w-5 text-[var(--color-emerald)]" aria-hidden="true" /></span>
            <span className="mt-3 flex items-end justify-between gap-2"><span className="font-display text-3xl leading-none tabular-nums text-[var(--color-forest)]">{value}</span><span className="text-xs text-[var(--color-ink-muted)]">{note}</span></span>
          </button>
        ))}
      </div>
      <section className="grid gap-6 rounded-2xl bg-[var(--color-forest)] p-6 text-white sm:p-8 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
        <div>
          <p className="text-sm text-[var(--color-on-dark-muted)]">A single place to keep your catalogue accurate and buyer follow-up moving.</p>
          <h2 className="mt-2 max-w-xl font-display text-2xl leading-tight sm:text-3xl">From first inquiry to export-ready product details.</h2>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <button type="button" onClick={() => onOpen('products')} className="nx-btn-primary bg-white !text-[var(--color-forest)] hover:!bg-[var(--color-emerald-soft)]">Manage products</button>
          <button type="button" onClick={() => onOpen('inquiries')} className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/40 px-5 text-sm font-medium text-white hover:bg-white/10">Review inquiries</button>
        </div>
      </section>
    </div>
  );
}
