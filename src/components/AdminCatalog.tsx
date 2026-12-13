'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Check, ImagePlus, Pencil, Plus, Save, X } from 'lucide-react';

type CatalogTab = 'products' | 'categories';
type Category = {
  id: string; name: string; slug: string; shortDescription: string; description: string;
  imageUrl: string | null; displayOrder: number; isFeatured: boolean; isActive: boolean;
  _count?: { products: number };
};
type Product = {
  id: string; categoryId: string; name: string; slug: string; skuCode: string | null;
  shortDescription: string; description: string; imagesJson: unknown; fabricOptionsJson: unknown;
  colorsJson: unknown; sizesJson: unknown; customizationOptionsJson: unknown;
  brandingOptionsJson: unknown; moq: number | null; moqUnit: string; moqNote: string | null;
  manufacturingSpecsJson: unknown; isFeatured: boolean; isActive: boolean; displayOrder: number;
  category?: { name: string };
};
type ProductDraft = {
  id?: string; categoryId: string; name: string; slug: string; skuCode: string;
  shortDescription: string; description: string; images: string; fabrics: string;
  colors: string; sizes: string; customizations: string; branding: string;
  moq: string; moqUnit: string; moqNote: string; specs: string;
  isFeatured: boolean; isActive: boolean; displayOrder: string;
};
type CategoryDraft = {
  id?: string; name: string; slug: string; shortDescription: string; description: string;
  imageUrl: string; displayOrder: string; isFeatured: boolean; isActive: boolean;
};

const blankProduct = (categoryId = ''): ProductDraft => ({
  categoryId, name: '', slug: '', skuCode: '', shortDescription: '', description: '',
  images: '', fabrics: '', colors: '', sizes: '', customizations: '', branding: '',
  moq: '', moqUnit: 'pieces', moqNote: '', specs: '{}',
  isFeatured: false, isActive: true, displayOrder: '0',
});
const blankCategory = (): CategoryDraft => ({
  name: '', slug: '', shortDescription: '', description: '', imageUrl: '',
  displayOrder: '0', isFeatured: true, isActive: true,
});
const inputClass = 'nx-admin-input min-h-11 w-full rounded-xl border border-[var(--color-border-strong)] bg-white px-3 py-2 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]';
const labelClass = 'mb-1.5 block text-sm font-medium text-[var(--color-forest)]';

function list(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((entry): entry is string => typeof entry === 'string') : [];
}
function slugify(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
function splitLines(value: string) {
  return value.split('\n').map((item) => item.trim()).filter(Boolean);
}
function formatColors(value: unknown) {
  return Array.isArray(value)
    ? value.map((item) => item && typeof item === 'object' && 'name' in item && 'hex' in item ? `${String(item.name)} | ${String(item.hex)}` : '').filter(Boolean).join('\n')
    : '';
}
function formatImages(value: unknown) {
  return Array.isArray(value)
    ? value.map((item) => item && typeof item === 'object' && 'url' in item ? String(item.url) : '').filter(Boolean).join('\n')
    : '';
}
function productDraft(product: Product): ProductDraft {
  return {
    id: product.id, categoryId: product.categoryId, name: product.name, slug: product.slug,
    skuCode: product.skuCode ?? '', shortDescription: product.shortDescription, description: product.description,
    images: formatImages(product.imagesJson), fabrics: list(product.fabricOptionsJson).join(', '),
    colors: formatColors(product.colorsJson), sizes: list(product.sizesJson).join(', '),
    customizations: list(product.customizationOptionsJson).join(', '), branding: list(product.brandingOptionsJson).join(', '),
    moq: product.moq?.toString() ?? '', moqUnit: product.moqUnit, moqNote: product.moqNote ?? '',
    specs: JSON.stringify(product.manufacturingSpecsJson ?? {}, null, 2),
    isFeatured: product.isFeatured, isActive: product.isActive, displayOrder: String(product.displayOrder),
  };
}
function categoryDraft(category: Category): CategoryDraft {
  return {
    id: category.id, name: category.name, slug: category.slug,
    shortDescription: category.shortDescription, description: category.description,
    imageUrl: category.imageUrl ?? '', displayOrder: String(category.displayOrder),
    isFeatured: category.isFeatured, isActive: category.isActive,
  };
}

export function AdminCatalog({
  initialTab,
  onCountsChange,
}: {
  initialTab: CatalogTab;
  onCountsChange: (counts: Partial<{ products: number; categories: number }>) => void;
}) {
  const [tab, setTab] = useState<CatalogTab>(initialTab);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [draftProduct, setDraftProduct] = useState<ProductDraft | null>(null);
  const [draftCategory, setDraftCategory] = useState<CategoryDraft | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [search, setSearch] = useState('');

  async function loadCatalog() {
    setLoading(true);
    setError('');
    try {
      const [productResponse, categoryResponse] = await Promise.all([
        fetch('/api/admin/products', { cache: 'no-store' }),
        fetch('/api/admin/categories', { cache: 'no-store' }),
      ]);
      if (productResponse.status === 401 || categoryResponse.status === 401) {
        window.location.assign('/admin/login'); return;
      }
      const [productData, categoryData] = await Promise.all([productResponse.json(), categoryResponse.json()]);
      if (!productResponse.ok) throw new Error(productData.error || 'Could not load products.');
      if (!categoryResponse.ok) throw new Error(categoryData.error || 'Could not load categories.');
      setProducts(productData.products);
      setCategories(categoryData.categories);
      onCountsChange({ products: productData.products.length, categories: categoryData.categories.length });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Could not load catalogue.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void loadCatalog(); }, []);

  const visibleProducts = useMemo(() => {
    const needle = search.trim().toLowerCase();
    return products.filter((product) => !needle || `${product.name} ${product.slug} ${product.category?.name ?? ''}`.toLowerCase().includes(needle));
  }, [products, search]);
  const visibleCategories = useMemo(() => {
    const needle = search.trim().toLowerCase();
    return categories.filter((category) => !needle || `${category.name} ${category.slug}`.toLowerCase().includes(needle));
  }, [categories, search]);

  async function saveProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draftProduct) return;
    setSaving(true); setError(''); setNotice('');
    try {
      const colors = splitLines(draftProduct.colors).map((row) => {
        const [name, hex] = row.split('|').map((part) => part.trim());
        if (!name || !/^#[0-9a-f]{6}$/i.test(hex ?? '')) throw new Error('Enter colours as “Name | #RRGGBB”, one per line.');
        return { name, hex };
      });
      let manufacturingSpecs: unknown;
      try { manufacturingSpecs = JSON.parse(draftProduct.specs || '{}'); }
      catch { throw new Error('Manufacturing details must be valid JSON.'); }
      if (!manufacturingSpecs || Array.isArray(manufacturingSpecs) || typeof manufacturingSpecs !== 'object') {
        throw new Error('Manufacturing details must be a JSON object.');
      }
      const body = {
        categoryId: draftProduct.categoryId,
        name: draftProduct.name,
        slug: draftProduct.slug || slugify(draftProduct.name),
        skuCode: draftProduct.skuCode || null,
        shortDescription: draftProduct.shortDescription,
        description: draftProduct.description,
        images: splitLines(draftProduct.images).map((url) => ({ url, alt: draftProduct.name })),
        fabricOptions: draftProduct.fabrics.split(',').map((x) => x.trim()).filter(Boolean),
        colors,
        sizes: draftProduct.sizes.split(',').map((x) => x.trim()).filter(Boolean),
        customizationOptions: draftProduct.customizations.split(',').map((x) => x.trim()).filter(Boolean),
        brandingOptions: draftProduct.branding.split(',').map((x) => x.trim()).filter(Boolean),
        moq: draftProduct.moq ? Number(draftProduct.moq) : null,
        moqUnit: draftProduct.moqUnit || 'pieces',
        moqNote: draftProduct.moqNote || null,
        manufacturingSpecs,
        isFeatured: draftProduct.isFeatured,
        isActive: draftProduct.isActive,
        displayOrder: Number(draftProduct.displayOrder) || 0,
      };
      const response = await fetch(draftProduct.id ? `/api/admin/products/${encodeURIComponent(draftProduct.id)}` : '/api/admin/products', {
        method: draftProduct.id ? 'PATCH' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
      });
      if (response.status === 401) { window.location.assign('/admin/login'); return; }
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not save product.');
      setDraftProduct(null); setNotice(draftProduct.id ? 'Product details saved.' : 'Product added to the catalogue.');
      await loadCatalog();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Could not save product.');
    } finally { setSaving(false); }
  }

  async function saveCategory(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draftCategory) return;
    setSaving(true); setError(''); setNotice('');
    const body = {
      name: draftCategory.name,
      slug: draftCategory.slug || slugify(draftCategory.name),
      shortDescription: draftCategory.shortDescription,
      description: draftCategory.description,
      imageUrl: draftCategory.imageUrl || null,
      displayOrder: Number(draftCategory.displayOrder) || 0,
      isFeatured: draftCategory.isFeatured,
      isActive: draftCategory.isActive,
    };
    try {
      const response = await fetch(draftCategory.id ? `/api/admin/categories/${encodeURIComponent(draftCategory.id)}` : '/api/admin/categories', {
        method: draftCategory.id ? 'PATCH' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
      });
      if (response.status === 401) { window.location.assign('/admin/login'); return; }
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not save category.');
      setDraftCategory(null); setNotice(draftCategory.id ? 'Category details saved.' : 'Category added to the catalogue.');
      await loadCatalog();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Could not save category.');
    } finally { setSaving(false); }
  }

  async function toggleProduct(product: Product) {
    setError(''); setNotice('');
    try {
      const response = await fetch(`/api/admin/products/${encodeURIComponent(product.id)}`, {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ isActive: !product.isActive }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not update product.');
      setProducts((current) => current.map((item) => item.id === product.id ? data.product : item));
      setNotice(product.isActive ? 'Product hidden from the public catalogue.' : 'Product is visible in the public catalogue.');
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Could not update product.'); }
  }

  async function toggleCategory(category: Category) {
    setError(''); setNotice('');
    try {
      const response = await fetch(`/api/admin/categories/${encodeURIComponent(category.id)}`, {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ isActive: !category.isActive }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not update category.');
      setCategories((current) => current.map((item) => item.id === category.id ? { ...item, ...data.category } : item));
      setNotice(category.isActive ? 'Category hidden from the public catalogue.' : 'Category is visible in the public catalogue.');
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Could not update category.'); }
  }

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        <div role="tablist" aria-label="Catalogue type" className="inline-flex rounded-xl border border-[var(--color-border)] bg-white p-1">
          {(['products', 'categories'] as const).map((item) => (
            <button key={item} role="tab" aria-selected={tab === item} type="button" onClick={() => { setTab(item); setSearch(''); setNotice(''); setError(''); }} className={`min-h-10 rounded-lg px-4 text-sm font-medium capitalize ${tab === item ? 'bg-[var(--color-forest)] text-white' : 'text-[var(--color-ink-secondary)] hover:bg-[var(--color-stone)]'}`}>{item}</button>
          ))}
        </div>
        <div className="flex min-w-0 flex-1 flex-wrap items-center justify-end gap-2 sm:gap-3">
          <label className="sr-only" htmlFor="admin-catalog-search">Search {tab}</label>
          <input id="admin-catalog-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={`Search ${tab}…`} className={`${inputClass} min-w-[150px] flex-1 sm:max-w-xs`} />
          <button type="button" onClick={() => tab === 'products' ? setDraftProduct(blankProduct(categories[0]?.id ?? '')) : setDraftCategory(blankCategory())} className="nx-btn-primary shrink-0"><Plus className="h-4 w-4" aria-hidden="true" /> Add {tab === 'products' ? 'product' : 'category'}</button>
        </div>
      </div>

      {error && <p role="alert" className="rounded-xl border border-[var(--color-danger)]/20 bg-[var(--color-danger-bg)] p-4 text-sm text-[var(--color-danger)]">{error}</p>}
      {notice && <p role="status" className="rounded-xl border border-[var(--color-success)]/20 bg-[var(--color-success-bg)] p-4 text-sm text-[var(--color-success)]">{notice}</p>}
      {tab === 'products' && draftProduct && <ProductForm draft={draftProduct} categories={categories} saving={saving} onChange={setDraftProduct} onSubmit={saveProduct} onCancel={() => setDraftProduct(null)} />}
      {tab === 'categories' && draftCategory && <CategoryForm draft={draftCategory} saving={saving} onChange={setDraftCategory} onSubmit={saveCategory} onCancel={() => setDraftCategory(null)} />}

      {loading ? <p className="rounded-2xl border border-[var(--color-border)] bg-white p-8 text-sm text-[var(--color-ink-secondary)]">Loading catalogue…</p> : tab === 'products' ? (
        visibleProducts.length ? <div className="grid gap-3 lg:grid-cols-2">{visibleProducts.map((product) => {
          const image = Array.isArray(product.imagesJson) ? (product.imagesJson[0] as { url?: string } | undefined)?.url : undefined;
          return <article key={product.id} className="flex min-w-0 gap-4 rounded-2xl border border-[var(--color-border)] bg-white p-4 sm:p-5">
            <div className="hidden h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-[var(--color-stone)] sm:block">{image ? <img src={image} alt="" className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center text-[var(--color-ink-muted)]"><ImagePlus className="h-6 w-6" aria-hidden="true" /></div>}</div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-start justify-between gap-3"><div className="min-w-0"><p className="text-xs text-[var(--color-ink-muted)]">{product.category?.name ?? 'Uncategorized'}{product.skuCode ? ` · ${product.skuCode}` : ''}</p><h2 className="mt-1 break-words font-semibold text-[var(--color-forest)]">{product.name}</h2><p className="mt-1 text-sm text-[var(--color-ink-secondary)]">{product.shortDescription}</p></div><span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${product.isActive ? 'bg-[var(--color-success-bg)] text-[var(--color-success)]' : 'bg-[var(--color-stone)] text-[var(--color-ink-muted)]'}`}>{product.isActive ? 'Live' : 'Hidden'}</span></div>
              <div className="mt-4 flex flex-wrap gap-2"><button type="button" onClick={() => { setDraftProduct(productDraft(product)); setError(''); setNotice(''); }} className="nx-btn-secondary min-h-10 px-3"><Pencil className="h-4 w-4" aria-hidden="true" /> Edit details</button><button type="button" onClick={() => void toggleProduct(product)} className="min-h-10 rounded-full px-3 text-sm font-medium text-[var(--color-forest)] hover:bg-[var(--color-stone)]">{product.isActive ? 'Hide product' : 'Publish product'}</button></div>
            </div>
          </article>;
        })}</div> : <EmptyState title="No products match" body="Try a different search or add a garment to the catalogue." />
      ) : visibleCategories.length ? (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{visibleCategories.map((category) => <article key={category.id} className="rounded-2xl border border-[var(--color-border)] bg-white p-4 sm:p-5"><div className="flex items-start justify-between gap-3"><div><h2 className="break-words font-semibold text-[var(--color-forest)]">{category.name}</h2><p className="mt-1 text-xs text-[var(--color-ink-muted)]">{category._count?.products ?? 0} products · /products/{category.slug}</p></div><span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${category.isActive ? 'bg-[var(--color-success-bg)] text-[var(--color-success)]' : 'bg-[var(--color-stone)] text-[var(--color-ink-muted)]'}`}>{category.isActive ? 'Live' : 'Hidden'}</span></div><p className="mt-3 line-clamp-3 text-sm leading-6 text-[var(--color-ink-secondary)]">{category.shortDescription}</p><div className="mt-4 flex flex-wrap gap-2"><button type="button" onClick={() => { setDraftCategory(categoryDraft(category)); setError(''); setNotice(''); }} className="nx-btn-secondary min-h-10 px-3"><Pencil className="h-4 w-4" aria-hidden="true" /> Edit category</button><button type="button" onClick={() => void toggleCategory(category)} className="min-h-10 rounded-full px-3 text-sm font-medium text-[var(--color-forest)] hover:bg-[var(--color-stone)]">{category.isActive ? 'Hide' : 'Publish'}</button></div></article>)}</div>
      ) : <EmptyState title="No categories match" body="Try another search or create a category for your garment range." />}
    </section>
  );
}

function EmptyState({ title, body }: { title: string; body: string }) {
  return <div className="rounded-2xl border border-dashed border-[var(--color-border-strong)] bg-white p-9 text-center"><h2 className="font-display text-2xl text-[var(--color-forest)]">{title}</h2><p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[var(--color-ink-secondary)]">{body}</p></div>;
}

function ProductForm({ draft, categories, saving, onChange, onSubmit, onCancel }: { draft: ProductDraft; categories: Category[]; saving: boolean; onChange: (draft: ProductDraft) => void; onSubmit: (event: FormEvent<HTMLFormElement>) => void; onCancel: () => void }) {
  const field = (key: keyof ProductDraft, value: string | boolean) => onChange({ ...draft, [key]: value });
  return <form onSubmit={onSubmit} className="rounded-2xl border border-[var(--color-border)] bg-white p-4 shadow-[var(--shadow-card)] sm:p-6">
    <div className="mb-5 flex flex-wrap items-start justify-between gap-3"><div><h2 className="font-display text-2xl text-[var(--color-forest)]">{draft.id ? 'Edit product' : 'Add a product'}</h2><p className="mt-1 text-sm text-[var(--color-ink-secondary)]">Set the buyer-facing details and choose what appears in the catalogue.</p></div><button type="button" aria-label="Close product editor" onClick={onCancel} className="nx-admin-icon-button"><X className="h-5 w-5" /></button></div>
    <div className="grid gap-4 md:grid-cols-2">
      <Field label="Product name"><input required minLength={2} value={draft.name} onChange={(e) => { const name = e.target.value; onChange({ ...draft, name, slug: draft.id ? draft.slug : slugify(name) }); }} className={inputClass} /></Field>
      <Field label="Category"><select required value={draft.categoryId} onChange={(e) => field('categoryId', e.target.value)} className={inputClass}><option value="">Choose a category</option>{categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></Field>
      <Field label="URL slug"><input required pattern="[a-z0-9-]+" value={draft.slug} onChange={(e) => field('slug', e.target.value)} className={inputClass} /></Field>
      <Field label="Reference / SKU"><input value={draft.skuCode} onChange={(e) => field('skuCode', e.target.value)} className={inputClass} /></Field>
      <Field label="Short description" wide><input required minLength={8} value={draft.shortDescription} onChange={(e) => field('shortDescription', e.target.value)} className={inputClass} /></Field>
      <Field label="Product overview" wide><textarea required minLength={10} rows={4} value={draft.description} onChange={(e) => field('description', e.target.value)} className={`${inputClass} min-h-28`} /></Field>
      <Field label="Image URLs (one per line)" wide><textarea rows={3} value={draft.images} onChange={(e) => field('images', e.target.value)} placeholder="/images/garment.jpg" className={`${inputClass} min-h-24`} /></Field>
      <Field label="Fabric options (comma separated)"><input value={draft.fabrics} onChange={(e) => field('fabrics', e.target.value)} className={inputClass} /></Field>
      <Field label="Sizes (comma separated)"><input value={draft.sizes} onChange={(e) => field('sizes', e.target.value)} className={inputClass} /></Field>
      <Field label="Colours (Name | #RRGGBB, one per line)" wide><textarea rows={2} value={draft.colors} onChange={(e) => field('colors', e.target.value)} placeholder={'Forest Green | #113128\nIvory | #F7F5F0'} className={`${inputClass} min-h-20`} /></Field>
      <Field label="Customization options (comma separated)"><input value={draft.customizations} onChange={(e) => field('customizations', e.target.value)} className={inputClass} /></Field>
      <Field label="Logo & branding (comma separated)"><input value={draft.branding} onChange={(e) => field('branding', e.target.value)} className={inputClass} /></Field>
      <Field label="Minimum order quantity"><input type="number" min="1" value={draft.moq} onChange={(e) => field('moq', e.target.value)} className={inputClass} /></Field>
      <Field label="MOQ unit"><input value={draft.moqUnit} onChange={(e) => field('moqUnit', e.target.value)} className={inputClass} /></Field>
      <Field label="MOQ note"><input value={draft.moqNote} onChange={(e) => field('moqNote', e.target.value)} className={inputClass} /></Field>
      <Field label="Display order"><input type="number" min="0" value={draft.displayOrder} onChange={(e) => field('displayOrder', e.target.value)} className={inputClass} /></Field>
      <Field label="Manufacturing details (JSON object)" wide><textarea rows={4} value={draft.specs} onChange={(e) => field('specs', e.target.value)} className={`${inputClass} min-h-28 font-mono text-xs`} /></Field>
    </div>
    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 border-t border-[var(--color-border)] pt-4">
      <Toggle label="Visible in catalogue" checked={draft.isActive} onChange={(checked) => field('isActive', checked)} />
      <Toggle label="Feature on homepage" checked={draft.isFeatured} onChange={(checked) => field('isFeatured', checked)} />
    </div>
    <FormActions saving={saving} onCancel={onCancel} label={draft.id ? 'Save product' : 'Add product'} />
  </form>;
}

function CategoryForm({ draft, saving, onChange, onSubmit, onCancel }: { draft: CategoryDraft; saving: boolean; onChange: (draft: CategoryDraft) => void; onSubmit: (event: FormEvent<HTMLFormElement>) => void; onCancel: () => void }) {
  const field = (key: keyof CategoryDraft, value: string | boolean) => onChange({ ...draft, [key]: value });
  return <form onSubmit={onSubmit} className="rounded-2xl border border-[var(--color-border)] bg-white p-4 shadow-[var(--shadow-card)] sm:p-6">
    <div className="mb-5 flex flex-wrap items-start justify-between gap-3"><div><h2 className="font-display text-2xl text-[var(--color-forest)]">{draft.id ? 'Edit category' : 'Add a category'}</h2><p className="mt-1 text-sm text-[var(--color-ink-secondary)]">Organize the catalogue into clear buyer-facing ranges.</p></div><button type="button" aria-label="Close category editor" onClick={onCancel} className="nx-admin-icon-button"><X className="h-5 w-5" /></button></div>
    <div className="grid gap-4 md:grid-cols-2">
      <Field label="Category name"><input required minLength={2} value={draft.name} onChange={(e) => { const name = e.target.value; onChange({ ...draft, name, slug: draft.id ? draft.slug : slugify(name) }); }} className={inputClass} /></Field>
      <Field label="URL slug"><input required pattern="[a-z0-9-]+" value={draft.slug} onChange={(e) => field('slug', e.target.value)} className={inputClass} /></Field>
      <Field label="Short description" wide><input required minLength={8} value={draft.shortDescription} onChange={(e) => field('shortDescription', e.target.value)} className={inputClass} /></Field>
      <Field label="Description" wide><textarea required minLength={10} rows={4} value={draft.description} onChange={(e) => field('description', e.target.value)} className={`${inputClass} min-h-28`} /></Field>
      <Field label="Image URL"><input value={draft.imageUrl} onChange={(e) => field('imageUrl', e.target.value)} className={inputClass} /></Field>
      <Field label="Display order"><input type="number" min="0" value={draft.displayOrder} onChange={(e) => field('displayOrder', e.target.value)} className={inputClass} /></Field>
    </div>
    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 border-t border-[var(--color-border)] pt-4"><Toggle label="Visible in catalogue" checked={draft.isActive} onChange={(checked) => field('isActive', checked)} /><Toggle label="Feature this category" checked={draft.isFeatured} onChange={(checked) => field('isFeatured', checked)} /></div>
    <FormActions saving={saving} onCancel={onCancel} label={draft.id ? 'Save category' : 'Add category'} />
  </form>;
}

function Field({ label, wide, children }: { label: string; wide?: boolean; children: React.ReactNode }) {
  return <label className={wide ? 'block md:col-span-2' : 'block'}><span className={labelClass}>{label}</span>{children}</label>;
}
function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (checked: boolean) => void }) {
  return <label className="inline-flex min-h-11 cursor-pointer items-center gap-3 text-sm text-[var(--color-ink-secondary)]"><input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="h-5 w-5 accent-[var(--color-emerald)]" />{label}</label>;
}
function FormActions({ saving, onCancel, label }: { saving: boolean; onCancel: () => void; label: string }) {
  return <div className="mt-6 flex flex-wrap gap-3 border-t border-[var(--color-border)] pt-5"><button disabled={saving} className="nx-btn-primary disabled:cursor-wait disabled:opacity-60"><Save className="h-4 w-4" aria-hidden="true" />{saving ? 'Saving…' : label}</button><button type="button" onClick={onCancel} className="nx-btn-secondary"><Check className="h-4 w-4" aria-hidden="true" />Close editor</button></div>;
}
