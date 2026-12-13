'use client';

import { useEffect, useState } from 'react';
import { Download, RefreshCw } from 'lucide-react';

type Inquiry = {
  id: string; referenceCode: string; createdAt: string; type: string; status: string;
  buyerName: string; companyName: string; businessEmail: string; country: string;
  phoneWhatsapp: string; productCategory: string | null; productName: string | null;
  estimatedQuantity: string | null; customizationRequirements: string | null;
  targetDeliveryDate: string | null; additionalInfo: string | null; attachmentName: string | null; attachmentFileId: string | null;
};

const statuses = ['NEW', 'CONTACTED', 'QUOTED', 'NEGOTIATION', 'WON', 'LOST'];

export function AdminInquiries() {
  const [rows, setRows] = useState<Inquiry[]>([]);
  const [filter, setFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load() {
    setLoading(true); setError('');
    try {
      const response = await fetch('/api/admin/inquiries', { cache: 'no-store' });
      if (response.status === 401) { window.location.assign('/admin/login'); return; }
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not load inquiries.');
      setRows(data.inquiries);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Could not load inquiries.');
    } finally { setLoading(false); }
  }

  useEffect(() => { void load(); }, []);

  async function updateStatus(id: string, status: string) {
    setError('');
    try {
      const response = await fetch(`/api/admin/inquiries/${encodeURIComponent(id)}`, {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not update inquiry.');
      setRows((current) => current.map((row) => row.id === id ? { ...row, status } : row));
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Could not update inquiry.'); }
  }

  const visible = rows.filter((row) => filter === 'ALL' || row.status === filter);
  return <div className="space-y-5"><div className="flex flex-wrap items-center justify-between gap-3"><div className="flex flex-wrap gap-2">{['ALL', ...statuses].map((status) => <button key={status} onClick={() => setFilter(status)} className={`px-3 min-h-10 rounded-full border text-xs font-medium ${filter === status ? 'bg-[var(--color-forest)] text-white border-[var(--color-forest)]' : 'bg-white border-[var(--color-border)] hover:border-[var(--color-emerald)]'}`}>{status === 'ALL' ? `All (${rows.length})` : `${status} (${rows.filter((r) => r.status === status).length})`}</button>)}</div><button onClick={() => void load()} className="inline-flex items-center gap-2 text-sm text-[var(--color-forest)]"><RefreshCw className="w-4 h-4" />Refresh</button></div>{error && <p role="alert" className="p-4 rounded-md bg-[var(--color-danger-bg)] text-sm text-[var(--color-danger)]">{error}</p>}{loading ? <div className="bg-white border border-[var(--color-border)] rounded-md p-8 text-sm text-[var(--color-ink-secondary)]">Loading inquiries…</div> : visible.length === 0 ? <div className="bg-white border border-[var(--color-border)] rounded-md p-10 text-center"><h2 className="font-display text-2xl text-[var(--color-forest)]">No inquiries here yet</h2><p className="text-sm text-[var(--color-ink-secondary)] mt-2">New buyer requests will appear in this list.</p></div> : <div className="space-y-4">{visible.map((row) => <article key={row.id} className="bg-white border border-[var(--color-border)] rounded-[var(--radius-md)] p-5 sm:p-6"><div className="flex flex-wrap items-start justify-between gap-4"><div><p className="font-semibold text-[var(--color-forest)]">{row.companyName} <span className="font-normal text-[var(--color-ink-muted)]">· {row.buyerName}</span></p><p className="text-xs text-[var(--color-ink-muted)] mt-1">{row.referenceCode} · {new Date(row.createdAt).toLocaleString()}</p></div><label className="flex items-center gap-2 text-xs text-[var(--color-ink-secondary)]">Status<select value={row.status} onChange={(e) => void updateStatus(row.id, e.target.value)} className="min-h-10 px-3 rounded-md border border-[var(--color-border-strong)] bg-white text-sm text-[var(--color-ink)]">{statuses.map((status) => <option key={status} value={status}>{status}</option>)}</select></label></div><div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3 text-sm"><p><span className="text-[var(--color-ink-muted)]">Email </span><a className="text-[var(--color-emerald)] hover:underline" href={`mailto:${row.businessEmail}`}>{row.businessEmail}</a></p><p><span className="text-[var(--color-ink-muted)]">Country </span>{row.country}</p><p><span className="text-[var(--color-ink-muted)]">Phone </span>{row.phoneWhatsapp}</p><p><span className="text-[var(--color-ink-muted)]">Product </span>{row.productName || row.productCategory || 'Custom requirement'}</p><p><span className="text-[var(--color-ink-muted)]">Quantity </span>{row.estimatedQuantity || 'Not specified'}</p><p><span className="text-[var(--color-ink-muted)]">Target date </span>{row.targetDeliveryDate || 'Not specified'}</p></div>{row.customizationRequirements && <p className="mt-4 text-sm"><span className="font-medium">Customization: </span>{row.customizationRequirements}</p>}{row.additionalInfo && <p className="mt-2 text-sm text-[var(--color-ink-secondary)]">{row.additionalInfo}</p>}{row.attachmentName && <a className="mt-4 inline-flex items-center gap-2 text-sm text-[var(--color-emerald)] hover:underline" href={`/api/files/${encodeURIComponent(row.attachmentFileId || row.id)}`}><Download className="w-4 h-4" />{row.attachmentName}</a>}</article>)}</div>}</div>;
}

