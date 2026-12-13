'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Ruler } from 'lucide-react';

type ProductSpecificationSelectorProps = {
  categoryName: string;
  categorySlug: string;
  productId: string;
  productName: string;
  fabrics: string[];
  colors: Array<{ name: string; hex: string }>;
  sizes: string[];
};

export function ProductSpecificationSelector({
  categoryName,
  categorySlug,
  productId,
  productName,
  fabrics,
  colors,
  sizes,
}: ProductSpecificationSelectorProps) {
  const [fabric, setFabric] = useState('');
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);

  const specifications = useMemo(() => [
    fabric && `Fabric: ${fabric}`,
    selectedColors.length > 0 && `Colours: ${selectedColors.join(', ')}`,
    selectedSizes.length > 0 && `Sizes: ${selectedSizes.join(', ')}`,
  ].filter(Boolean).join('; '), [fabric, selectedColors, selectedSizes]);

  const quoteHref = useMemo(() => {
    const query = new URLSearchParams({ category: categoryName, categorySlug, product: productName, productId });
    if (specifications) query.set('specifications', specifications);
    return `/request-quote?${query.toString()}`;
  }, [categoryName, categorySlug, productId, productName, specifications]);

  function toggleValue(current: string[], value: string, update: (values: string[]) => void) {
    update(current.includes(value) ? current.filter((item) => item !== value) : [...current, value]);
  }

  return (
    <div className="space-y-5 border-y border-[var(--color-border)] py-5">
      {fabrics.length > 0 && <fieldset className="space-y-2.5">
        <legend className="text-sm font-semibold text-[var(--color-ink)]">Select Fabric</legend>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Fabric options">
          {fabrics.map((option) => <button key={option} type="button" aria-pressed={fabric === option} onClick={() => setFabric(fabric === option ? '' : option)} className={`nx-spec-button ${fabric === option ? 'is-selected' : ''}`}>{option}</button>)}
        </div>
      </fieldset>}

      {colors.length > 0 && <fieldset className="space-y-2.5">
        <legend className="text-sm font-semibold text-[var(--color-ink)]">Select Colour(s)</legend>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Colour options">
          {colors.map((color) => {
            const selected = selectedColors.includes(color.name);
            return <button key={color.name} type="button" aria-pressed={selected} onClick={() => toggleValue(selectedColors, color.name, setSelectedColors)} className={`nx-spec-button ${selected ? 'is-selected' : ''}`}><span className="w-4 h-4 rounded-full border border-black/15" style={{ backgroundColor: color.hex }} aria-hidden="true" />{color.name}</button>;
          })}
        </div>
      </fieldset>}

      {sizes.length > 0 && <fieldset className="space-y-2.5">
        <legend className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-ink)]"><Ruler className="w-4 h-4 text-[var(--color-emerald)]" aria-hidden="true" />Select Size(s)</legend>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Size options">
          {sizes.map((size) => {
            const selected = selectedSizes.includes(size);
            return <button key={size} type="button" aria-pressed={selected} onClick={() => toggleValue(selectedSizes, size, setSelectedSizes)} className={`nx-spec-button nx-spec-size ${selected ? 'is-selected' : ''}`}>{size}</button>;
          })}
        </div>
      </fieldset>}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <p className="text-xs text-[var(--color-ink-muted)]">Custom fabric, colour, grading, or construction? Contact our product team.</p>
        <div className="flex flex-wrap gap-2">
          <Link href={quoteHref} className="nx-btn-primary text-sm">Request selected specs <ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
          <Link href={`/request-quote?category=${encodeURIComponent(categoryName)}&categorySlug=${encodeURIComponent(categorySlug)}&product=${encodeURIComponent(productName)}&productId=${encodeURIComponent(productId)}&customSpecification=1`} className="nx-btn-secondary text-sm">Ask for custom specs</Link>
        </div>
      </div>
    </div>
  );
}
