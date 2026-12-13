import nodemailer from 'nodemailer';

export interface InquiryEmailPayload {
  referenceCode: string;
  type: 'QUOTE' | 'CONTACT';
  buyerName: string;
  companyName: string;
  businessEmail: string;
  country: string;
  phoneWhatsapp: string;
  productCategory?: string | null;
  productName?: string | null;
  estimatedQuantity?: string | null;
  customizationRequirements?: string | null;
  targetDeliveryDate?: string | null;
  additionalInfo?: string | null;
  attachmentName?: string | null;
  recipients: string[];
}

export interface EmailDispatchResult {
  status: 'SENT' | 'SKIPPED_NOT_CONFIGURED' | 'FAILED';
  detail: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildInquiryHtml(payload: InquiryEmailPayload): string {
  const rows: Array<[string, string]> = [
    ['Reference Code', payload.referenceCode],
    ['Inquiry Type', payload.type === 'QUOTE' ? 'Request a Quote (RFQ)' : 'General Contact'],
    ['Buyer Name', payload.buyerName],
    ['Company Name', payload.companyName],
    ['Business Email', payload.businessEmail],
    ['Country', payload.country],
    ['Phone / WhatsApp', payload.phoneWhatsapp],
    ['Product Category', payload.productCategory || 'Not specified'],
    ['Product Name', payload.productName || 'Not specified'],
    ['Estimated Order Quantity', payload.estimatedQuantity || 'Not specified'],
    ['Target Delivery Date', payload.targetDeliveryDate || 'Not specified'],
    ['Customization Requirements', payload.customizationRequirements || 'None specified'],
    ['Additional Information', payload.additionalInfo || 'None'],
    ['Reference File', payload.attachmentName || 'No attachment'],
  ];

  const tableRows = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #ddd7cb;font-weight:600;color:#113128;width:220px;">${escapeHtml(
          label
        )}</td><td style="padding:8px 12px;border-bottom:1px solid #ddd7cb;color:#18201d;">${escapeHtml(
          value
        )}</td></tr>`
    )
    .join('');

  return `
    <div style="font-family:Arial,sans-serif;background:#f7f5f0;padding:24px;color:#18201d;">
      <div style="max-width:680px;margin:0 auto;background:#ffffff;border:1px solid #ddd7cb;border-radius:12px;overflow:hidden;">
        <div style="background:#113128;color:#f7f5f0;padding:20px 24px;">
          <h2 style="margin:0;font-size:20px;">New B2B Inquiry — ${escapeHtml(payload.referenceCode)}</h2>
          <p style="margin:6px 0 0;font-size:13px;color:#cbd5d0;">Nexora International Exports</p>
        </div>
        <div style="padding:20px 24px;">
          <table style="width:100%;border-collapse:collapse;font-size:14px;">${tableRows}</table>
        </div>
      </div>
    </div>
  `;
}

export async function dispatchInquiryNotification(
  payload: InquiryEmailPayload
): Promise<EmailDispatchResult> {
  const provider = (process.env.EMAIL_PROVIDER || '').toLowerCase();
  const recipients = payload.recipients.filter((e) => e.includes('@'));
  const targetList =
    recipients.length > 0
      ? recipients
      : process.env.INQUIRY_NOTIFY_TO
        ? process.env.INQUIRY_NOTIFY_TO.split(',').map((s) => s.trim()).filter(Boolean)
        : [];

  if (targetList.length === 0 || provider === 'none') {
    return {
      status: 'SKIPPED_NOT_CONFIGURED',
      detail: 'Email provider or recipient not configured yet; inquiry saved to Admin CRM.',
    };
  }

  const subject = `[Nexora B2B ${payload.referenceCode}] ${payload.companyName} — ${payload.productCategory || 'General Inquiry'}`;
  const html = buildInquiryHtml(payload);

  // Resend API option (when RESEND_API_KEY is supplied)
  if ((provider === 'resend' || (!provider && process.env.RESEND_API_KEY)) && process.env.RESEND_API_KEY) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.EMAIL_FROM || 'Nexora Exports <onboarding@resend.dev>',
          to: targetList,
          reply_to: payload.businessEmail,
          subject,
          html,
        }),
      });
      if (!res.ok) {
        const errText = await res.text();
        return { status: 'FAILED', detail: `Resend error (${res.status}): ${errText.slice(0, 180)}` };
      }
      return { status: 'SENT', detail: `Sent via Resend to ${targetList.join(', ')}` };
    } catch (err) {
      return {
        status: 'FAILED',
        detail: err instanceof Error ? err.message : 'Resend request failed',
      };
    }
  }

  // Standard SMTP option (when SMTP_HOST + SMTP_USER + SMTP_PASS are supplied)
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || '465'),
        secure: process.env.SMTP_SECURE !== 'false',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
      await transporter.sendMail({
        from: process.env.EMAIL_FROM || process.env.SMTP_USER,
        to: targetList.join(', '),
        replyTo: payload.businessEmail,
        subject,
        html,
      });
      return { status: 'SENT', detail: `Sent via SMTP to ${targetList.join(', ')}` };
    } catch (err) {
      return {
        status: 'FAILED',
        detail: err instanceof Error ? err.message : 'SMTP delivery failed',
      };
    }
  }

  return {
    status: 'SKIPPED_NOT_CONFIGURED',
    detail: 'No SMTP or Resend credentials configured yet; inquiry stored in Admin CRM.',
  };
}
