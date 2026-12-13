'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Save } from 'lucide-react';

type CmsSection = { id: string; key: string; title: string; subtitle: string | null; contentJson: unknown };
type Settings = {
  companyName: string; tagline: string; businessEmail: string; whatsappNumber: string;
  phoneDisplay: string; addressLine: string; cityState: string; country: string;
  linkedinUrl: string; instagramUrl: string; youtubeUrl: string; facebookUrl: string;
  notificationEmailsJson: unknown; ga4MeasurementId: string; gscVerificationCode: string; turnstileSiteKey: string;
};
type SettingsDraft = {
  companyName: string; tagline: string; businessEmail: string; whatsappNumber: string;
  phoneDisplay: string; addressLine: string; cityState: string; country: string;
  linkedinUrl: string; instagramUrl: string; youtubeUrl: string; facebookUrl: string;
  notificationEmails: string; ga4MeasurementId: string; gscVerificationCode: string; turnstileSiteKey: string;
};
const inputClass = 'nx-admin-input min-h-11 w-full rounded-xl border border-[var(--color-border-strong)] bg-white px-3 py-2 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]';

function settingsDraft(value: Settings): SettingsDraft {
  const emails = Array.isArray(value.notificationEmailsJson) ? value.notificationEmailsJson : [];
  return {
    companyName: value.companyName, tagline: value.tagline, businessEmail: value.businessEmail,
    whatsappNumber: value.whatsappNumber, phoneDisplay: value.phoneDisplay,
    addressLine: value.addressLine, cityState: value.cityState, country: value.country,
    linkedinUrl: value.linkedinUrl || '', instagramUrl: value.instagramUrl || '',
    youtubeUrl: value.youtubeUrl || '', facebookUrl: value.facebookUrl || '',
    notificationEmails: emails.filter((entry): entry is string => typeof entry === 'string').join(', '),
    ga4MeasurementId: value.ga4MeasurementId || '', gscVerificationCode: value.gscVerificationCode || '',
    turnstileSiteKey: value.turnstileSiteKey || '',
  };
}

export function AdminSiteContent({ mode }: { mode: 'content' | 'settings' }) {
  const [sections, setSections] = useState<CmsSection[]>([]);
  const [selectedKey, setSelectedKey] = useState('');
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [content, setContent] = useState('{}');
  const [settings, setSettings] = useState<SettingsDraft | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true); setError('');
      try {
        const response = await fetch('/api/admin/content', { cache: 'no-store' });
        if (response.status === 401) { window.location.assign('/admin/login'); return; }
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Could not load site settings.');
        if (!active) return;
        const cmsSections: CmsSection[] = Array.isArray(data.sections) ? data.sections : [];
        setSections(cmsSections);
        if (cmsSections[0]) selectSection(cmsSections[0]);
        if (data.settings) setSettings(settingsDraft(data.settings));
      } catch (reason) { if (active) setError(reason instanceof Error ? reason.message : 'Could not load website content.'); }
      finally { if (active) setLoading(false); }
    }
    void load();
    return () => { active = false; };
  }, []);

  function selectSection(section: CmsSection) {
    setSelectedKey(section.key);
    setTitle(section.title);
    setSubtitle(section.subtitle ?? '');
    setContent(JSON.stringify(section.contentJson ?? {}, null, 2));
  }

  const selected = useMemo(() => sections.find((section) => section.key === selectedKey) ?? null, [sections, selectedKey]);

  async function saveContent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSaving(true); setError(''); setNotice('');
    let contentJson: unknown;
    try { contentJson = JSON.parse(content); }
    catch { setError('Content must be valid JSON. Check commas, quotes, and brackets.'); setSaving(false); return; }
    if (!contentJson || Array.isArray(contentJson) || typeof contentJson !== 'object') {
      setError('Content must be a JSON object.'); setSaving(false); return;
    }
    try {
      const response = await fetch('/api/admin/content', {
        method: 'PUT', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sectionKey: selectedKey, title, subtitle: subtitle || null, contentJson }),
      });
      if (response.status === 401) { window.location.assign('/admin/login'); return; }
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not save this section.');
      setSections((current) => current.map((section) => section.key === selectedKey ? data.section : section));
      setNotice('Website section saved.');
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Could not save this section.'); }
    finally { setSaving(false); }
  }

  async function saveSettings(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!settings) return;
    setSaving(true); setError(''); setNotice('');
    const body = {
      ...settings,
      notificationEmails: settings.notificationEmails.split(',').map((email) => email.trim()).filter(Boolean),
      linkedinUrl: settings.linkedinUrl || null, instagramUrl: settings.instagramUrl || null,
      youtubeUrl: settings.youtubeUrl || null, facebookUrl: settings.facebookUrl || null,
      ga4MeasurementId: settings.ga4MeasurementId || null,
      gscVerificationCode: settings.gscVerificationCode || null,
      turnstileSiteKey: settings.turnstileSiteKey || null,
    };
    try {
      const response = await fetch('/api/admin/content', {
        method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
      });
      if (response.status === 401) { window.location.assign('/admin/login'); return; }
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not save company settings.');
      setSettings(settingsDraft(data.settings)); setNotice('Company settings saved.');
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Could not save company settings.'); }
    finally { setSaving(false); }
  }

  function updateSetting(key: keyof SettingsDraft, value: string) {
    setSettings((current) => current ? { ...current, [key]: value } : current);
  }

  if (loading) return <p className="rounded-2xl border border-[var(--color-border)] bg-white p-8 text-sm text-[var(--color-ink-secondary)]">Loading website controls…</p>;

  return <section className="space-y-5">
    {error && <p role="alert" className="rounded-xl border border-[var(--color-danger)]/20 bg-[var(--color-danger-bg)] p-4 text-sm text-[var(--color-danger)]">{error}</p>}
    {notice && <p role="status" className="rounded-xl border border-[var(--color-success)]/20 bg-[var(--color-success-bg)] p-4 text-sm text-[var(--color-success)]">{notice}</p>}
    {mode === 'content' ? (
      <div className="grid gap-5 lg:grid-cols-[minmax(220px,.62fr)_minmax(0,1.38fr)]">
        <aside className="h-fit rounded-2xl border border-[var(--color-border)] bg-white p-3">
          <h2 className="px-3 py-2 text-xs font-semibold uppercase tracking-[.12em] text-[var(--color-ink-muted)]">Homepage sections</h2>
          <nav aria-label="Website sections" className="grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
            {sections.map((section) => <button key={section.key} type="button" onClick={() => { selectSection(section); setError(''); setNotice(''); }} className={`min-h-11 rounded-xl px-3 text-left text-sm transition-colors ${selectedKey === section.key ? 'bg-[var(--color-emerald-soft)] font-medium text-[var(--color-forest)]' : 'text-[var(--color-ink-secondary)] hover:bg-[var(--color-stone)]'}`}>{section.title}</button>)}
          </nav>
        </aside>
        {selected ? <form onSubmit={saveContent} className="min-w-0 rounded-2xl border border-[var(--color-border)] bg-white p-4 sm:p-6">
          <div className="mb-5"><h2 className="font-display text-2xl text-[var(--color-forest)]">Edit section</h2><p className="mt-1 break-all text-xs text-[var(--color-ink-muted)]">Section key: {selected.key}</p></div>
          <div className="grid gap-4">
            <Field label="Heading"><input required maxLength={240} value={title} onChange={(event) => setTitle(event.target.value)} className={inputClass} /></Field>
            <Field label="Supporting text"><textarea rows={3} maxLength={1000} value={subtitle} onChange={(event) => setSubtitle(event.target.value)} className={`${inputClass} min-h-24`} /></Field>
            <Field label="Section details (JSON)"><textarea required rows={15} spellCheck={false} value={content} onChange={(event) => setContent(event.target.value)} className={`${inputClass} min-h-[300px] font-mono text-xs leading-5`} /><span className="mt-1 block text-xs text-[var(--color-ink-muted)]">Structured values such as slide images, buttons, feature lists, and steps are stored here.</span></Field>
          </div>
          <div className="mt-5 border-t border-[var(--color-border)] pt-5"><button disabled={saving} className="nx-btn-primary disabled:cursor-wait disabled:opacity-60"><Save className="h-4 w-4" aria-hidden="true" />{saving ? 'Saving…' : 'Save website section'}</button></div>
        </form> : <div className="rounded-2xl border border-dashed border-[var(--color-border-strong)] bg-white p-8 text-center text-sm text-[var(--color-ink-secondary)]">No website sections were returned.</div>}
      </div>
    ) : settings ? (
      <form onSubmit={saveSettings} className="rounded-2xl border border-[var(--color-border)] bg-white p-4 sm:p-6">
        <div className="mb-5"><h2 className="font-display text-2xl text-[var(--color-forest)]">Company details</h2><p className="mt-1 text-sm text-[var(--color-ink-secondary)]">These details appear in the site header, footer, and inquiry contact points.</p></div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <Field label="Company name"><input required value={settings.companyName} onChange={(e) => updateSetting('companyName', e.target.value)} className={inputClass} /></Field>
          <Field label="Tagline"><input required value={settings.tagline} onChange={(e) => updateSetting('tagline', e.target.value)} className={inputClass} /></Field>
          <Field label="Business email"><input required type="email" value={settings.businessEmail} onChange={(e) => updateSetting('businessEmail', e.target.value)} className={inputClass} /></Field>
          <Field label="WhatsApp number"><input required value={settings.whatsappNumber} onChange={(e) => updateSetting('whatsappNumber', e.target.value)} className={inputClass} /></Field>
          <Field label="Phone display"><input required value={settings.phoneDisplay} onChange={(e) => updateSetting('phoneDisplay', e.target.value)} className={inputClass} /></Field>
          <Field label="Address"><input required value={settings.addressLine} onChange={(e) => updateSetting('addressLine', e.target.value)} className={inputClass} /></Field>
          <Field label="City / state"><input required value={settings.cityState} onChange={(e) => updateSetting('cityState', e.target.value)} className={inputClass} /></Field>
          <Field label="Country"><input required value={settings.country} onChange={(e) => updateSetting('country', e.target.value)} className={inputClass} /></Field>
          <Field label="Inquiry notification emails (comma separated)"><input value={settings.notificationEmails} onChange={(e) => updateSetting('notificationEmails', e.target.value)} className={inputClass} placeholder="team@example.com" /></Field>
          <Field label="LinkedIn URL"><input type="url" value={settings.linkedinUrl} onChange={(e) => updateSetting('linkedinUrl', e.target.value)} className={inputClass} /></Field>
          <Field label="Instagram URL"><input type="url" value={settings.instagramUrl} onChange={(e) => updateSetting('instagramUrl', e.target.value)} className={inputClass} /></Field>
          <Field label="YouTube URL"><input type="url" value={settings.youtubeUrl} onChange={(e) => updateSetting('youtubeUrl', e.target.value)} className={inputClass} /></Field>
          <Field label="Facebook URL"><input type="url" value={settings.facebookUrl} onChange={(e) => updateSetting('facebookUrl', e.target.value)} className={inputClass} /></Field>
          <Field label="Google Analytics measurement ID"><input value={settings.ga4MeasurementId} onChange={(e) => updateSetting('ga4MeasurementId', e.target.value)} className={inputClass} /></Field>
          <Field label="Search Console verification code"><input value={settings.gscVerificationCode} onChange={(e) => updateSetting('gscVerificationCode', e.target.value)} className={inputClass} /></Field>
          <Field label="Turnstile site key"><input value={settings.turnstileSiteKey} onChange={(e) => updateSetting('turnstileSiteKey', e.target.value)} className={inputClass} /></Field>
        </div>
        <div className="mt-5 border-t border-[var(--color-border)] pt-5"><button disabled={saving} className="nx-btn-primary disabled:cursor-wait disabled:opacity-60"><Save className="h-4 w-4" aria-hidden="true" />{saving ? 'Saving…' : 'Save company settings'}</button></div>
      </form>
    ) : <p className="rounded-2xl border border-[var(--color-border)] bg-white p-8 text-sm text-[var(--color-ink-secondary)]">No settings were returned.</p>}
  </section>;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block"><span className="mb-1.5 block text-sm font-medium text-[var(--color-forest)]">{label}</span>{children}</label>;
}
