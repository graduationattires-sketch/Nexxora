'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, ChevronDown, Globe, Menu, Search, X } from 'lucide-react';
import type { PublicCategory, PublicCompanySettings } from '@/lib/data';

interface SiteHeaderProps {
  categories: PublicCategory[];
  settings: PublicCompanySettings;
}

export function SiteHeader({ categories, settings }: SiteHeaderProps) {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<{
    products: Array<{ slug: string; categorySlug: string; categoryName: string; name: string; description: string; imageUrl: string | null }>;
    categories: Array<{ slug: string; name: string; description: string; imageUrl: string | null }>;
  }>({ products: [], categories: [] });
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchFailed, setSearchFailed] = useState(false);
  const [activeResult, setActiveResult] = useState(-1);
  const [openMenu, setOpenMenu] = useState<'products' | 'capabilities' | null>(null);
  const searchableResults = useMemo(() => [
    ...searchResults.products.map((item) => ({ href: `/products/${item.categorySlug}/${item.slug}`, label: item.name, detail: item.categoryName, imageUrl: item.imageUrl })),
    ...searchResults.categories.map((item) => ({ href: `/products/${item.slug}`, label: item.name, detail: item.description, imageUrl: item.imageUrl })),
  ], [searchResults]);

  useEffect(() => {
    const query = searchQuery.trim();
    if (!searchOpen || query.length < 2) {
      setSearchResults({ products: [], categories: [] });
      setSearchLoading(false);
      setSearchFailed(false);
      setActiveResult(-1);
      return;
    }
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setSearchLoading(true);
      setSearchFailed(false);
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`, { signal: controller.signal });
        if (!response.ok) throw new Error('Search request failed');
        setSearchResults(await response.json());
      } catch (error) {
        if (!controller.signal.aborted) setSearchFailed(true);
      } finally {
        if (!controller.signal.aborted) setSearchLoading(false);
      }
    }, 180);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [searchOpen, searchQuery]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setSearchOpen(false);
        setOpenMenu(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    router.push(q ? `/products?q=${encodeURIComponent(q)}` : '/products');
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown' && searchableResults.length) {
      e.preventDefault();
      setActiveResult((current) => (current + 1) % searchableResults.length);
    } else if (e.key === 'ArrowUp' && searchableResults.length) {
      e.preventDefault();
      setActiveResult((current) => current <= 0 ? searchableResults.length - 1 : current - 1);
    } else if (e.key === 'Enter' && activeResult >= 0 && searchableResults[activeResult]) {
      e.preventDefault();
      router.push(searchableResults[activeResult].href);
      setSearchOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[var(--color-surface)] border-b border-[var(--color-border)]">
      {/* Top Utility Bar */}
      <div className="bg-[var(--color-forest)] text-[var(--color-on-dark)] text-xs sm:text-sm">
        <div className="nx-container flex items-center justify-between py-2 gap-4">
          <p className="font-normal text-[var(--color-on-dark-muted)] truncate">
            {settings.tagline}
          </p>
          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[var(--color-on-dark-muted)]">
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              Global B2B Partner
            </span>
            <Link
              href="/request-quote"
              className="inline-flex items-center gap-1.5 font-medium text-[var(--color-on-dark)] hover:text-white transition-colors"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="nx-container flex items-center justify-between h-[72px] gap-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0 focus-visible:outline-2"
          aria-label={`${settings.companyName} Home`}
        >
          <span className="w-9 h-9 rounded-md bg-[var(--color-forest)] text-[var(--color-on-dark)] flex items-center justify-center shrink-0">
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
              <path
                d="M5 18V6l7 8 7-8v12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-xl font-semibold tracking-tight text-[var(--color-forest)]">
              NEXORA
            </span>
            <span className="text-[11px] font-medium text-[var(--color-ink-muted)]">
              International Exports
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-1" aria-label="Primary navigation">
          <Link
            href="/"
            className="px-3 py-2 text-sm font-medium text-[var(--color-ink)] hover:text-[var(--color-emerald)] rounded-md transition-colors"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="px-3 py-2 text-sm font-medium text-[var(--color-ink)] hover:text-[var(--color-emerald)] rounded-md transition-colors"
          >
            About
          </Link>

          {/* Products Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('products')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'products' ? null : 'products')}
              aria-expanded={openMenu === 'products'}
              className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-[var(--color-ink)] hover:text-[var(--color-emerald)] rounded-md transition-colors cursor-pointer"
            >
              <span>Products</span>
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            {openMenu === 'products' && (
              <div className="absolute left-0 top-full pt-1 w-[480px] z-50">
                <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-md)] shadow-[var(--shadow-elevated)] p-4">
                  <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-[var(--color-border)]">
                    <span className="text-xs font-semibold text-[var(--color-ink-secondary)]">
                      Garment Categories ({categories.length})
                    </span>
                    <Link
                      href="/products"
                      onClick={() => setOpenMenu(null)}
                      className="text-xs font-medium text-[var(--color-emerald)] hover:underline"
                    >
                      View all products
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    {categories.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/products/${cat.slug}`}
                        onClick={() => setOpenMenu(null)}
                        className="px-2.5 py-2 text-sm text-[var(--color-ink)] hover:bg-[var(--color-stone)] hover:text-[var(--color-forest)] rounded-md transition-colors"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Capabilities Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('capabilities')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'capabilities' ? null : 'capabilities')}
              aria-expanded={openMenu === 'capabilities'}
              className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-[var(--color-ink)] hover:text-[var(--color-emerald)] rounded-md transition-colors cursor-pointer"
            >
              <span>Capabilities</span>
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            {openMenu === 'capabilities' && (
              <div className="absolute left-0 top-full pt-1 w-64 z-50">
                <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-md)] shadow-[var(--shadow-elevated)] p-2 flex flex-col gap-0.5">
                  <Link
                    href="/capabilities"
                    onClick={() => setOpenMenu(null)}
                    className="px-3 py-2 text-sm text-[var(--color-ink)] hover:bg-[var(--color-stone)] rounded-md"
                  >
                    Manufacturing Capabilities
                  </Link>
                  <Link
                    href="/custom-manufacturing"
                    onClick={() => setOpenMenu(null)}
                    className="px-3 py-2 text-sm text-[var(--color-ink)] hover:bg-[var(--color-stone)] rounded-md"
                  >
                    Custom Manufacturing
                  </Link>
                  <Link
                    href="/private-label"
                    onClick={() => setOpenMenu(null)}
                    className="px-3 py-2 text-sm text-[var(--color-ink)] hover:bg-[var(--color-stone)] rounded-md"
                  >
                    Private Label Manufacturing
                  </Link>
                  <Link
                    href="/export-logistics"
                    onClick={() => setOpenMenu(null)}
                    className="px-3 py-2 text-sm text-[var(--color-ink)] hover:bg-[var(--color-stone)] rounded-md"
                  >
                    Export & Logistics
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/industries"
            className="px-3 py-2 text-sm font-medium text-[var(--color-ink)] hover:text-[var(--color-emerald)] rounded-md transition-colors"
          >
            Industries
          </Link>
          <Link
            href="/quality-assurance"
            className="px-3 py-2 text-sm font-medium text-[var(--color-ink)] hover:text-[var(--color-emerald)] rounded-md transition-colors"
          >
            Quality
          </Link>
          <Link
            href="/our-process"
            className="px-3 py-2 text-sm font-medium text-[var(--color-ink)] hover:text-[var(--color-emerald)] rounded-md transition-colors"
          >
            Our Process
          </Link>
          <Link
            href="/contact"
            className="px-3 py-2 text-sm font-medium text-[var(--color-ink)] hover:text-[var(--color-emerald)] rounded-md transition-colors"
          >
            Contact
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Search garment catalogue"
            aria-expanded={searchOpen}
            className="w-11 h-11 inline-flex items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-ink)] hover:bg-[var(--color-stone)] transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
          </button>

          <Link href="/request-quote" className="hidden sm:inline-flex nx-btn-primary text-sm">
            Request a Quote
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="xl:hidden w-11 h-11 inline-flex items-center justify-center rounded-md border border-[var(--color-border)] text-[var(--color-ink)] hover:bg-[var(--color-stone)] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Search Bar Drawer */}
      {searchOpen && (
        <div className="border-t border-[var(--color-border)] bg-[var(--color-canvas)] py-3">
          <form onSubmit={handleSearchSubmit} className="nx-container flex items-center gap-2">
            <label htmlFor="header-catalog-search" className="sr-only">
              Search garment categories and products
            </label>
            <input
              id="header-catalog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={searchQuery.trim().length >= 2}
              aria-controls="catalog-search-results"
              placeholder="Search garment styles, fabrics, or categories (e.g. Oxford, Polo, Fleece)..."
              className="flex-1 min-h-[44px] px-4 rounded-full bg-[var(--color-surface)] border border-[var(--color-border-strong)] text-sm text-[var(--color-ink)]"
              autoFocus
            />
            <button type="submit" className="nx-btn-primary text-sm">
              Search
            </button>
          </form>
          {searchQuery.trim().length >= 2 && (
            <div id="catalog-search-results" role="listbox" aria-label="Catalogue search suggestions" className="nx-container mt-3 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-elevated)]">
              {searchLoading ? <p className="px-5 py-4 text-sm text-[var(--color-ink-muted)]">Searching products and categories…</p> : searchFailed ? <p className="px-5 py-4 text-sm text-[var(--color-ink-secondary)]">Search is temporarily unavailable. Press Enter to search the catalogue.</p> : searchableResults.length ? <>
                {searchResults.products.length > 0 && <div className="px-4 pt-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-ink-muted)]">Matching products</div>}
                {searchableResults.map((item, index) => (
                  <Link key={item.href} href={item.href} role="option" aria-selected={activeResult === index} onClick={() => setSearchOpen(false)} className={`flex items-center gap-3 px-4 py-3 transition-colors ${activeResult === index ? 'bg-[var(--color-stone)]' : 'hover:bg-[var(--color-stone)]'}`}>
                    <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-[var(--color-stone)]">
                      {item.imageUrl ? <img src={item.imageUrl} alt="" className="h-full w-full object-cover" /> : <span className="flex h-full w-full items-center justify-center"><Search className="h-4 w-4 text-[var(--color-emerald)]" /></span>}
                    </span>
                    <span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold text-[var(--color-ink)]">{item.label}</span><span className="block truncate text-xs text-[var(--color-ink-muted)]">{item.detail}</span></span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[var(--color-emerald)]" aria-hidden="true" />
                  </Link>
                ))}
                <div className="border-t border-[var(--color-border)] px-4 py-3"><button type="submit" className="text-sm font-semibold text-[var(--color-forest)] hover:text-[var(--color-emerald)]">See all results for “{searchQuery.trim()}” <span aria-hidden="true">→</span></button></div>
              </> : <p className="px-5 py-4 text-sm text-[var(--color-ink-secondary)]">No exact matches. Press Enter to search the full catalogue.</p>}
            </div>
          )}
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-[var(--color-border)] bg-[var(--color-surface)] max-h-[calc(100dvh-110px)] overflow-y-auto overscroll-contain">
          <nav className="nx-container py-4 flex flex-col gap-1" aria-label="Mobile navigation">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 text-base font-medium text-[var(--color-ink)] rounded-md hover:bg-[var(--color-stone)]"
            >
              Home
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 text-base font-medium text-[var(--color-ink)] rounded-md hover:bg-[var(--color-stone)]"
            >
              About Nexora
            </Link>
            <Link
              href="/products"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 text-base font-medium text-[var(--color-ink)] rounded-md hover:bg-[var(--color-stone)]"
            >
              All Product Categories ({categories.length})
            </Link>
            <Link
              href="/capabilities"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 text-base font-medium text-[var(--color-ink)] rounded-md hover:bg-[var(--color-stone)]"
            >
              Manufacturing Capabilities
            </Link>
            <Link
              href="/custom-manufacturing"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 text-base font-medium text-[var(--color-ink)] rounded-md hover:bg-[var(--color-stone)]"
            >
              Custom Manufacturing
            </Link>
            <Link
              href="/private-label"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 text-base font-medium text-[var(--color-ink)] rounded-md hover:bg-[var(--color-stone)]"
            >
              Private Label Manufacturing
            </Link>
            <Link
              href="/quality-assurance"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 text-base font-medium text-[var(--color-ink)] rounded-md hover:bg-[var(--color-stone)]"
            >
              Quality Assurance
            </Link>
            <Link
              href="/export-logistics"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 text-base font-medium text-[var(--color-ink)] rounded-md hover:bg-[var(--color-stone)]"
            >
              Export & Logistics
            </Link>
            <Link
              href="/industries"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 text-base font-medium text-[var(--color-ink)] rounded-md hover:bg-[var(--color-stone)]"
            >
              Industries We Serve
            </Link>
            <Link
              href="/our-process"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 text-base font-medium text-[var(--color-ink)] rounded-md hover:bg-[var(--color-stone)]"
            >
              Our Process
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 text-base font-medium text-[var(--color-ink)] rounded-md hover:bg-[var(--color-stone)]"
            >
              Contact Us
            </Link>
            <div className="pt-3 mt-2 border-t border-[var(--color-border)]">
              <Link
                href="/request-quote"
                onClick={() => setMobileOpen(false)}
                className="nx-btn-primary w-full justify-center"
              >
                Request a Quote
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
