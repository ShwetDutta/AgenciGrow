import { Resend } from 'resend';

declare const process: { env: Record<string, string | undefined> };

const CALENDLY_URL = 'https://calendly.com/shwetdutta/30min';
const WEBSITE_URL = 'https://agencigrow.in/';
const DEFAULT_TO_EMAIL = 'agencigrowofficial@gmail.com';
const DEFAULT_FROM_EMAIL = 'AgenciGrow <hello@mail.agencigrow.in>';

const ALLOWED_FOCUS_OPTIONS = new Set([
  'Strategy & Positioning',
  'Brand Identity & Content',
  'Website & Digital Infrastructure',
  'SEO, Social & Paid Growth',
  'Integrated Growth Partnership',
]);

const EMAIL_RE = /^[^\s@<>()[\]\\,;:'"]+@[^\s@<>()[\]\\,;:'"]+\.[^\s@<>()[\]\\,;:'"]{2,}$/;
const MAX_BODY_BYTES = 32 * 1024;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const MIN_SUBMIT_MS = 1200;

interface ApiRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
  socket?: { remoteAddress?: string };
  on?: (event: string, listener: (chunk: Uint8Array | string) => void) => void;
}

interface ApiResponse {
  statusCode?: number;
  setHeader: (name: string, value: string | string[]) => void;
  end: (body?: string) => void;
}

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  company?: unknown;
  focus?: unknown;
  message?: unknown;
  website?: unknown;
  startedAt?: unknown;
}

interface RateEntry {
  count: number;
  resetAt: number;
}

// Per-instance best-effort rate limiter (zero external infra required)
const rateBuckets = new Map<string, RateEntry>();

const pruneRateBuckets = (now: number) => {
  if (rateBuckets.size < 200) return;
  for (const [key, entry] of rateBuckets.entries()) {
    if (entry.resetAt <= now) rateBuckets.delete(key);
  }
};

const getClientIp = (req: ApiRequest): string => {
  const forwarded = req.headers['x-forwarded-for'];
  const raw = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  if (raw && typeof raw === 'string') {
    return raw.split(',')[0].trim().slice(0, 64) || 'unknown';
  }
  const realIp = req.headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim()) {
    return realIp.trim().slice(0, 64);
  }
  return req.socket?.remoteAddress || 'unknown';
};

const checkRateLimit = (ip: string): { allowed: boolean; retryAfterSec: number } => {
  const now = Date.now();
  pruneRateBuckets(now);
  const existing = rateBuckets.get(ip);
  if (!existing || existing.resetAt <= now) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, retryAfterSec: 0 };
  }
  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }
  existing.count += 1;
  return { allowed: true, retryAfterSec: 0 };
};

const sendJson = (res: ApiResponse, status: number, payload: Record<string, unknown>) => {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
};

const stripControlChars = (value: string): string =>
  value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');

const cleanSingleLine = (value: string): string =>
  stripControlChars(value).replace(/[\r\n]+/g, ' ').trim();

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const formatMultilineHtml = (value: string): string =>
  escapeHtml(value).replace(/\r\n|\r|\n/g, '<br />');

const readRequestBody = async (req: ApiRequest): Promise<ContactPayload> => {
  const encoder = new TextEncoder();
  const decoder = new TextDecoder('utf-8');
  if (req.body && typeof req.body === 'object') {
    return req.body as ContactPayload;
  }
  if (typeof req.body === 'string') {
    if (encoder.encode(req.body).byteLength > MAX_BODY_BYTES) {
      throw new Error('PAYLOAD_TOO_LARGE');
    }
    return JSON.parse(req.body) as ContactPayload;
  }
  if (!req.on) return {};

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  await new Promise<void>((resolve, reject) => {
    req.on?.('data', (chunk) => {
      const bytes = typeof chunk === 'string' ? encoder.encode(chunk) : chunk;
      totalBytes += bytes.byteLength;
      if (totalBytes > MAX_BODY_BYTES) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        return;
      }
      chunks.push(bytes);
    });
    req.on?.('end', () => resolve());
    req.on?.('error', (err) => reject(err));
  });

  const merged = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  const raw = decoder.decode(merged).trim();
  if (!raw) return {};
  return JSON.parse(raw) as ContactPayload;
};

const formatTimestamps = (date: Date) => {
  const ist = new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'long',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  }).format(date);
  const utc = `${date.toISOString().replace('T', ' ').slice(0, 16)} UTC`;
  return { ist: `${ist} IST`, utc };
};

const buildNotificationEmail = (params: {
  name: string;
  email: string;
  phone: string;
  company: string;
  focus: string;
  message: string;
  submittedIst: string;
  submittedUtc: string;
}) => {
  const { name, email, phone, company, focus, message, submittedIst, submittedUtc } = params;
  const replyHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(
    `Re: New Project Enquiry — ${name}`
  )}`;

  const row = (label: string, valueHtml: string) => `
    <tr>
      <td style="padding: 12px 0; border-bottom: 1px solid #D8D5CE; vertical-align: top; width: 34%; font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: #707070;">
        ${escapeHtml(label)}
      </td>
      <td style="padding: 12px 0; border-bottom: 1px solid #D8D5CE; vertical-align: top; font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; font-size: 14px; line-height: 1.55; color: #111111;">
        ${valueHtml}
      </td>
    </tr>
  `;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Project Enquiry</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F2F0EA; color: #111111;">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color: #F2F0EA; padding: 36px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #FFFFFF; border: 1px solid #C5C2BB;">
          <tr>
            <td style="padding: 28px 36px; background-color: #111111; color: #F2F0EA;">
              <p style="margin: 0 0 8px 0; font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; font-size: 10px; letter-spacing: 0.14em; text-transform: uppercase; color: #A7A9AC;">
                AgenciGrow · Project Enquiry
              </p>
              <h1 style="margin: 0; font-family: Georgia, 'Times New Roman', serif; font-weight: 400; font-size: 30px; line-height: 1.15; color: #F2F0EA;">
                New enquiry from ${escapeHtml(name)}
              </h1>
            </td>
          </tr>
          <tr>
            <td style="padding: 32px 36px;">
              <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse: collapse; border-top: 1px solid #D8D5CE;">
                ${row('Name', escapeHtml(name))}
                ${row('Email', `<a href="mailto:${escapeHtml(email)}" style="color: #111111; text-decoration: underline;">${escapeHtml(email)}</a>`)}
                ${phone ? row('Phone', `<a href="tel:${escapeHtml(phone)}" style="color: #111111; text-decoration: none;">${escapeHtml(phone)}</a>`) : ''}
                ${company ? row('Company / Brand', escapeHtml(company)) : ''}
                ${row('Primary Focus', escapeHtml(focus))}
                ${row('Submitted', `${escapeHtml(submittedIst)}<br /><span style="color: #707070; font-size: 12px;">${escapeHtml(submittedUtc)}</span>`)}
              </table>

              <div style="margin-top: 28px;">
                <p style="margin: 0 0 10px 0; font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: #707070;">
                  Project Details
                </p>
                <div style="padding: 18px 20px; background-color: #F2F0EA; border: 1px solid #D8D5CE; font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; font-size: 14px; line-height: 1.65; color: #111111;">
                  ${formatMultilineHtml(message)}
                </div>
              </div>

              <div style="margin-top: 28px;">
                <a href="${replyHref}" style="display: inline-block; background-color: #111111; color: #F2F0EA; text-decoration: none; padding: 13px 24px; font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.02em;">
                  Reply to ${escapeHtml(name)}
                </a>
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding: 20px 36px; border-top: 1px solid #D8D5CE; background-color: #F2F0EA;">
              <p style="margin: 0; font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; font-size: 11px; color: #707070;">
                Submitted via <a href="${WEBSITE_URL}" style="color: #111111; text-decoration: none;">agencigrow.in</a> · Reply directly to respond to ${escapeHtml(email)}.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = [
    `New Project Enquiry — ${name}`,
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    phone ? `Phone: ${phone}` : null,
    company ? `Company / Brand: ${company}` : null,
    `Primary Focus: ${focus}`,
    `Submitted: ${submittedIst} (${submittedUtc})`,
    '',
    'Project Details:',
    message,
    '',
    `Reply to: ${email}`,
  ]
    .filter((line) => line !== null)
    .join('\n');

  return { html, text };
};

const buildConfirmationEmail = (params: { name: string; focus: string }) => {
  const { name, focus } = params;
  const firstName = name.split(/\s+/)[0] || name;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Thank you for reaching out to AgenciGrow</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F2F0EA; color: #111111;">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color: #F2F0EA; padding: 40px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #FFFFFF; border: 1px solid #C5C2BB;">
          <tr>
            <td style="padding: 28px 36px; border-bottom: 1px solid #D8D5CE;">
              <p style="margin: 0; font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; font-size: 11px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: #111111;">
                AgenciGrow
              </p>
              <p style="margin: 4px 0 0 0; font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; font-size: 11px; letter-spacing: 0.04em; color: #777B80;">
                Strategy. Creativity. Technology. Growth.
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding: 40px 36px;">
              <h1 style="margin: 0 0 22px 0; font-family: Georgia, 'Times New Roman', serif; font-weight: 400; font-size: 34px; line-height: 1.12; color: #111111;">
                Thank you for reaching out, ${escapeHtml(firstName)}.
              </h1>

              <p style="margin: 0 0 16px 0; font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; font-size: 15px; line-height: 1.68; color: #303030;">
                We have received your enquiry regarding <strong style="font-weight: 500; color: #111111;">${escapeHtml(focus)}</strong> and appreciate you taking the time to share details about your business.
              </p>

              <p style="margin: 0 0 28px 0; font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; font-size: 15px; line-height: 1.68; color: #303030;">
                I will review your requirements carefully and get back to you to discuss how we can help. In the meantime, if you would prefer to speak directly, you are welcome to reserve a discovery call using the link below.
              </p>

              <table role="presentation" cellpadding="0" cellspacing="0" style="margin: 0 0 32px 0;">
                <tr>
                  <td style="background-color: #111111;">
                    <a href="${CALENDLY_URL}" target="_blank" rel="noopener noreferrer" style="display: inline-block; padding: 14px 28px; font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.02em; color: #F2F0EA; text-decoration: none;">
                      Book a discovery call &nbsp;↗
                    </a>
                  </td>
                </tr>
              </table>

              <p style="margin: 0; font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; font-size: 13px; line-height: 1.6; color: #707070;">
                Or copy this link into your browser:<br />
                <a href="${CALENDLY_URL}" target="_blank" rel="noopener noreferrer" style="color: #111111; text-decoration: underline;">${CALENDLY_URL}</a>
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding: 24px 36px; border-top: 1px solid #D8D5CE; background-color: #F2F0EA;">
              <p style="margin: 0 0 6px 0; font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; font-size: 12px; color: #303030;">
                Warm regards,<br />
                <strong style="font-weight: 600; color: #111111;">AgenciGrow</strong>
              </p>
              <p style="margin: 0; font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; font-size: 11px; color: #777B80;">
                <a href="${WEBSITE_URL}" target="_blank" rel="noopener noreferrer" style="color: #111111; text-decoration: none;">agencigrow.in</a>
                &nbsp;·&nbsp;
                <a href="mailto:${DEFAULT_TO_EMAIL}" style="color: #707070; text-decoration: none;">${DEFAULT_TO_EMAIL}</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = [
    `Thank you for reaching out, ${firstName}.`,
    '',
    `We have received your enquiry regarding ${focus} and appreciate you taking the time to share details about your business.`,
    '',
    'I will review your requirements carefully and get back to you to discuss how we can help.',
    '',
    'If you would prefer to speak directly, you can book a discovery call here:',
    CALENDLY_URL,
    '',
    'Warm regards,',
    'AgenciGrow',
    'https://agencigrow.in/',
    DEFAULT_TO_EMAIL,
  ].join('\n');

  return { html, text };
};

const classifyResendError = (error: unknown): { status: number; code: string; message: string } => {
  const err = error as { statusCode?: number; name?: string; message?: string } | null;
  const statusCode = err?.statusCode;
  if (statusCode === 401 || statusCode === 403) {
    return {
      status: 502,
      code: 'AUTH_ERROR',
      message: `Email service is not authorized right now. Please email us directly at ${DEFAULT_TO_EMAIL}.`,
    };
  }
  if (statusCode === 422) {
    return {
      status: 502,
      code: 'SENDER_OR_VALIDATION_ERROR',
      message: `We could not deliver your enquiry right now. Please email us directly at ${DEFAULT_TO_EMAIL}.`,
    };
  }
  if (statusCode === 429) {
    return {
      status: 429,
      code: 'PROVIDER_RATE_LIMIT',
      message: 'Our email service is busy. Please try again shortly or email us directly.',
    };
  }
  return {
    status: 502,
    code: 'DELIVERY_ERROR',
    message: `We could not send your enquiry right now. Please try again or email us directly at ${DEFAULT_TO_EMAIL}.`,
  };
};

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
  }

  const contentTypeHeader = req.headers['content-type'];
  const contentType = Array.isArray(contentTypeHeader) ? contentTypeHeader[0] : contentTypeHeader;
  if (contentType && !contentType.toLowerCase().includes('application/json')) {
    return sendJson(res, 415, { ok: false, error: 'Content type must be application/json.' });
  }

  const clientIp = getClientIp(req);
  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    res.setHeader('Retry-After', String(rate.retryAfterSec));
    return sendJson(res, 429, {
      ok: false,
      error: `Too many enquiries submitted. Please wait a few minutes or email us at ${DEFAULT_TO_EMAIL}.`,
    });
  }

  let body: ContactPayload;
  try {
    body = await readRequestBody(req);
  } catch (err) {
    const isTooLarge = err instanceof Error && err.message === 'PAYLOAD_TOO_LARGE';
    return sendJson(res, isTooLarge ? 413 : 400, {
      ok: false,
      error: isTooLarge ? 'Submission is too large.' : 'Invalid request payload.',
    });
  }

  if (!body || typeof body !== 'object') {
    return sendJson(res, 400, { ok: false, error: 'Invalid request payload.' });
  }

  // Honeypot spam trap — silently succeed so bots get no signal
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return sendJson(res, 200, { ok: true });
  }

  // Timing guard against instant automated submissions
  if (typeof body.startedAt === 'number' && Number.isFinite(body.startedAt)) {
    const elapsed = Date.now() - body.startedAt;
    if (elapsed >= 0 && elapsed < MIN_SUBMIT_MS) {
      return sendJson(res, 200, { ok: true });
    }
  }

  const name = typeof body.name === 'string' ? cleanSingleLine(body.name) : '';
  const email = typeof body.email === 'string' ? cleanSingleLine(body.email) : '';
  const phone = typeof body.phone === 'string' ? cleanSingleLine(body.phone) : '';
  const company = typeof body.company === 'string' ? cleanSingleLine(body.company) : '';
  const rawFocus = typeof body.focus === 'string' ? cleanSingleLine(body.focus) : '';
  const focus = ALLOWED_FOCUS_OPTIONS.has(rawFocus) ? rawFocus : 'Strategy & Positioning';
  const message = typeof body.message === 'string' ? stripControlChars(body.message).trim() : '';

  if (name.length < 2 || name.length > 120) {
    return sendJson(res, 400, {
      ok: false,
      error: 'Please enter your name (between 2 and 120 characters).',
    });
  }

  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return sendJson(res, 400, {
      ok: false,
      error: 'Please enter a valid email address.',
    });
  }

  if (phone.length > 40) {
    return sendJson(res, 400, {
      ok: false,
      error: 'Please enter a valid phone number.',
    });
  }

  if (company.length > 120) {
    return sendJson(res, 400, {
      ok: false,
      error: 'Company or brand name must be 120 characters or fewer.',
    });
  }

  if (message.length < 10 || message.length > 4000) {
    return sendJson(res, 400, {
      ok: false,
      error: 'Please share a brief note about your project (at least 10 characters).',
    });
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;

  if (!apiKey) {
    console.error('[api/contact] Missing RESEND_API_KEY environment variable.');
    return sendJson(res, 503, {
      ok: false,
      error: `The enquiry form is not configured yet. Please email us directly at ${DEFAULT_TO_EMAIL}.`,
    });
  }

  try {
    const resend = new Resend(apiKey);
    const { ist, utc } = formatTimestamps(new Date());

    // 1. Send enquiry notification to AgenciGrow
    const notification = buildNotificationEmail({
      name,
      email,
      phone,
      company,
      focus,
      message,
      submittedIst: ist,
      submittedUtc: utc,
    });

    const notificationResult = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `New Project Enquiry — ${name}`,
      html: notification.html,
      text: notification.text,
    });

    if (notificationResult.error) {
      console.error('[api/contact] Notification email failed:', {
        name: notificationResult.error.name,
        message: notificationResult.error.message,
      });
      const mapped = classifyResendError(notificationResult.error);
      return sendJson(res, mapped.status, {
        ok: false,
        notificationSent: false,
        confirmationSent: false,
        error: mapped.message,
      });
    }

    // 2. Send automatic confirmation email to visitor
    const confirmation = buildConfirmationEmail({ name, focus });
    const confirmationResult = await resend.emails.send({
      from: fromEmail,
      to: [email],
      replyTo: toEmail,
      subject: 'Thank you for reaching out to AgenciGrow',
      html: confirmation.html,
      text: confirmation.text,
    });

    if (confirmationResult.error) {
      console.error('[api/contact] Confirmation email failed:', {
        name: confirmationResult.error.name,
        message: confirmationResult.error.message,
      });
      return sendJson(res, 502, {
        ok: false,
        partial: true,
        notificationSent: true,
        confirmationSent: false,
        error:
          'Your enquiry reached us, however we could not send the confirmation email to your inbox. You can still book a discovery call directly on this page.',
      });
    }

    return sendJson(res, 200, {
      ok: true,
      notificationSent: true,
      confirmationSent: true,
    });
  } catch (err) {
    const safeErr = err as { name?: string; message?: string; statusCode?: number };
    console.error('[api/contact] Unexpected error:', {
      name: safeErr?.name,
      statusCode: safeErr?.statusCode,
      message: safeErr?.message,
    });
    const mapped = classifyResendError(err);
    return sendJson(res, mapped.status, {
      ok: false,
      error: mapped.message,
    });
  }
}
