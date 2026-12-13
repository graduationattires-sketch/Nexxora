import React from 'react';
import { getActiveCategories, getCompanySettings } from '@/lib/data';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { ScrollMotion } from '@/components/ScrollMotion';

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [categories, settings] = await Promise.all([
    getActiveCategories(),
    getCompanySettings(),
  ]);

  return (
    <div id="top" className="min-h-screen flex flex-col">
      <ScrollMotion />
      <SiteHeader categories={categories} settings={settings} />
      <main id="main-content" className="flex-1 nx-page-open">
        {children}
      </main>
      <SiteFooter settings={settings} />
    </div>
  );
}
