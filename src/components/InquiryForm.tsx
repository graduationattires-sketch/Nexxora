'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, FileUp, Loader2, MessageCircle, Send } from 'lucide-react';
import { buildWhatsAppHref } from '@/components/SiteFooter';

interface InquiryFormProps {
  mode: 'QUOTE' | 'CONTACT';
  categories: Array<{ slug: string; name: string }>;
  defaultCategory?: string;
  defaultProductName?: string;
  defaultProductId?: string;
  defaultCustomizationRequirements?: string;
  whatsappNumber: string;
  turnstileSiteKey?: string;
}

export function InquiryForm({
  mode,
  categories,
  defaultCategory = '',
  defaultProductName = '',
  defaultProductId = '',
  defaultCustomizationRequirements = '',
  whatsappNumber,
  turnstileSiteKey,
}: InquiryFormProps) {
  const [buyerName, setBuyerName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [country, setCountry] = useState('');
  const [phoneWhatsapp, setPhoneWhatsapp] = useState('');
  const [productCategory, setProductCategory] = useState(defaultCategory);
  const [productName, setProductName] = useState(defaultProductName);
  const [estimatedQuantity, setEstimatedQuantity] = useState('');
  const [customizationRequirements, setCustomizationRequirements] = useState(defaultCustomizationRequirements);
  const [targetDeliveryDate, setTargetDeliveryDate] = useState('');
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot
  const [file, setFile] = useState<File | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');
    setFieldErrors({});

    try {
      const formData = new FormData();
      formData.append('type', mode);
      formData.append('buyerName', buyerName);
      formData.append('companyName', companyName);
      formData.append('businessEmail', businessEmail);
      formData.append('country', country);
      formData.append('phoneWhatsapp', phoneWhatsapp);
      if (productCategory) formData.append('productCategory', productCategory);
      if (productName) formData.append('productName', productName);
      if (defaultProductId) formData.append('productId', defaultProductId);
      if (estimatedQuantity) formData.append('estimatedQuantity', estimatedQuantity);
      if (customizationRequirements) {
        formData.append('customizationRequirements', customizationRequirements);
      }
      if (targetDeliveryDate) formData.append('targetDeliveryDate', targetDeliveryDate);
      if (additionalInfo) formData.append('additionalInfo', additionalInfo);
      formData.append('website', website);
      if (file) formData.append('referenceFile', file);

      const res = await fetch('/api/inquiries', {
        method: 'POST',
        body: formData,
      });

      const payload = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        referenceCode?: string;
        error?: string;
        issues?: Record<string, string[]>;
      };

      if (!res.ok) {
        setErrorMsg(payload.error || 'Could not submit inquiry. Please verify your entries.');
        if (payload.issues) setFieldErrors(payload.issues);
        return;
      }

      setSubmittedRef(payload.referenceCode || 'NX-SUBMITTED');
    } catch {
      setErrorMsg('Network error while submitting inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    const waHref = buildWhatsAppHref(
      whatsappNumber,
      `Hello Nexora International Exports, we just submitted inquiry ${submittedRef} for ${companyName || 'our company'}.`
    );

    return (
      <div className="nx-card p-8 sm:p-10 space-y-5 bg-[var(--color-surface)]">
        <div className="w-12 h-12 rounded-full bg-[var(--color-success-bg)] text-[var(--color-success)] flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
        </div>
        <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--color-forest)]">
          Inquiry Received
        </h3>
        <p className="text-[var(--color-ink-secondary)] leading-relaxed">
          Thank you, <strong>{buyerName}</strong>. Your inquiry has been logged for review by our
          India product and export team.
        </p>
        <div className="p-4 rounded-lg bg-[var(--color-stone)] border border-[var(--color-border)] flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs text-[var(--color-ink-muted)]">Reference Number</p>
            <p className="text-lg font-semibold text-[var(--color-forest)] tabular-nums">
              {submittedRef}
            </p>
          </div>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="nx-btn-primary text-sm"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Follow Up on WhatsApp</span>
          </a>
        </div>
        <div className="pt-2 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setSubmittedRef(null);
              setAdditionalInfo('');
              setFile(null);
            }}
            className="nx-btn-secondary text-sm"
          >
            Submit Another Inquiry
          </button>
          <Link href="/products" className="nx-btn-secondary text-sm">
            Browse Product Catalogue
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="nx-card p-6 sm:p-8 lg:p-10 space-y-6 bg-[var(--color-surface)]"
    >
      {errorMsg && (
        <div
          role="alert"
          className="p-4 rounded-lg bg-[var(--color-danger-bg)] border border-[var(--color-danger)]/30 text-sm text-[var(--color-danger)]"
        >
          {errorMsg}
        </div>
      )}

      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="rfq-website">Website</label>
        <input
          id="rfq-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="buyerName" className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
            Buyer Name <span className="text-[var(--color-danger)]">*</span>
          </label>
          <input
            id="buyerName"
            name="buyerName"
            type="text"
            required
            value={buyerName}
            onChange={(e) => setBuyerName(e.target.value)}
            placeholder="Full name"
            className="w-full min-h-[44px] px-3.5 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-sm text-[var(--color-ink)]"
          />
          {fieldErrors.buyerName && (
            <p className="mt-1 text-xs text-[var(--color-danger)]">{fieldErrors.buyerName[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="companyName" className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
            Company / Brand Name <span className="text-[var(--color-danger)]">*</span>
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            required
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Organization or apparel label"
            className="w-full min-h-[44px] px-3.5 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-sm text-[var(--color-ink)]"
          />
          {fieldErrors.companyName && (
            <p className="mt-1 text-xs text-[var(--color-danger)]">{fieldErrors.companyName[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="businessEmail" className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
            Business Email <span className="text-[var(--color-danger)]">*</span>
          </label>
          <input
            id="businessEmail"
            name="businessEmail"
            type="email"
            required
            value={businessEmail}
            onChange={(e) => setBusinessEmail(e.target.value)}
            placeholder="procurement@company.com"
            className="w-full min-h-[44px] px-3.5 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-sm text-[var(--color-ink)]"
          />
          {fieldErrors.businessEmail && (
            <p className="mt-1 text-xs text-[var(--color-danger)]">{fieldErrors.businessEmail[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="country" className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
            Destination Country <span className="text-[var(--color-danger)]">*</span>
          </label>
          <input
            id="country"
            name="country"
            type="text"
            required
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="e.g. United Kingdom, USA, UAE, Germany"
            className="w-full min-h-[44px] px-3.5 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-sm text-[var(--color-ink)]"
          />
          {fieldErrors.country && (
            <p className="mt-1 text-xs text-[var(--color-danger)]">{fieldErrors.country[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="phoneWhatsapp" className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
            Phone / WhatsApp <span className="text-[var(--color-danger)]">*</span>
          </label>
          <input
            id="phoneWhatsapp"
            name="phoneWhatsapp"
            type="tel"
            required
            value={phoneWhatsapp}
            onChange={(e) => setPhoneWhatsapp(e.target.value)}
            placeholder="+1 / +44 / +971 ..."
            className="w-full min-h-[44px] px-3.5 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-sm text-[var(--color-ink)]"
          />
          {fieldErrors.phoneWhatsapp && (
            <p className="mt-1 text-xs text-[var(--color-danger)]">{fieldErrors.phoneWhatsapp[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="productCategory" className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
            Product Category
          </label>
          <select
            id="productCategory"
            name="productCategory"
            value={productCategory}
            onChange={(e) => setProductCategory(e.target.value)}
            className="w-full min-h-[44px] px-3.5 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-sm text-[var(--color-ink)]"
          >
            <option value="">Select a garment category</option>
            {categories.map((cat) => (
              <option key={cat.slug} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {mode === 'QUOTE' && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label htmlFor="productName" className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
                Product / Style Name
              </label>
              <input
                id="productName"
                name="productName"
                type="text"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                placeholder="e.g. Heavyweight Pique Polo"
                className="w-full min-h-[44px] px-3.5 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-sm text-[var(--color-ink)]"
              />
            </div>

            <div>
              <label
                htmlFor="estimatedQuantity"
                className="block text-sm font-medium text-[var(--color-ink)] mb-1.5"
              >
                Estimated Order Quantity
              </label>
              <input
                id="estimatedQuantity"
                name="estimatedQuantity"
                type="text"
                value={estimatedQuantity}
                onChange={(e) => setEstimatedQuantity(e.target.value)}
                placeholder="e.g. 1,000 pcs across 4 sizes"
                className="w-full min-h-[44px] px-3.5 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-sm text-[var(--color-ink)]"
              />
            </div>

            <div>
              <label
                htmlFor="targetDeliveryDate"
                className="block text-sm font-medium text-[var(--color-ink)] mb-1.5"
              >
                Target Delivery Date
              </label>
              <input
                id="targetDeliveryDate"
                name="targetDeliveryDate"
                type="date"
                value={targetDeliveryDate}
                onChange={(e) => setTargetDeliveryDate(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-sm text-[var(--color-ink)]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="customizationRequirements"
              className="block text-sm font-medium text-[var(--color-ink)] mb-1.5"
            >
              Customization & Branding Requirements
            </label>
            <textarea
              id="customizationRequirements"
              name="customizationRequirements"
              rows={3}
              value={customizationRequirements}
              onChange={(e) => setCustomizationRequirements(e.target.value)}
              placeholder="Fabric GSM, Pantone colors, logo embroidery/printing, custom neck labels, hangtags, or packaging specifications..."
              className="w-full p-3.5 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-sm text-[var(--color-ink)]"
            />
          </div>

          <div>
            <label htmlFor="referenceFile" className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
              Reference Image or Tech Pack (Optional — JPG, PNG, WebP, or PDF up to 5 MB)
            </label>
            <label
              htmlFor="referenceFile"
              className="flex items-center justify-between gap-4 p-4 rounded-lg border border-dashed border-[var(--color-border-strong)] bg-[var(--color-canvas)] hover:bg-[var(--color-stone)] transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-3 text-sm text-[var(--color-ink-secondary)]">
                <FileUp className="w-5 h-5 text-[var(--color-emerald)] shrink-0" aria-hidden="true" />
                <span>{file ? `${file.name} (${(file.size / 1024).toFixed(0)} KB)` : 'Choose reference image, logo artwork, or PDF tech pack'}</span>
              </span>
              <span className="text-xs font-medium px-3 py-1.5 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-ink)]">
                Browse
              </span>
              <input
                id="referenceFile"
                name="referenceFile"
                type="file"
                accept=".jpg,.jpeg,.png,.webp,.pdf"
                className="sr-only"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              />
            </label>
          </div>
        </>
      )}

      <div>
        <label htmlFor="additionalInfo" className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
          {mode === 'QUOTE' ? 'Additional Information / Shipping Terms' : 'Message & Requirements'}
        </label>
        <textarea
          id="additionalInfo"
          name="additionalInfo"
          rows={4}
          value={additionalInfo}
          onChange={(e) => setAdditionalInfo(e.target.value)}
          placeholder={
            mode === 'QUOTE'
              ? 'Preferred Incoterms (FOB, CIF, DDP), destination port, or sampling questions...'
              : 'Tell us about your bulk garment manufacturing or export partnership requirements...'
          }
          className="w-full p-3.5 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-sm text-[var(--color-ink)]"
        />
      </div>

      {turnstileSiteKey ? (
        <div
          className="cf-turnstile"
          data-sitekey={turnstileSiteKey}
          data-theme="light"
        />
      ) : null}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <p className="text-xs text-[var(--color-ink-muted)]">
          For bulk B2B inquiries only. Your specifications are kept confidential.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="nx-btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>Submitting...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>{mode === 'QUOTE' ? 'Submit Quote Request' : 'Send Inquiry'}</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
