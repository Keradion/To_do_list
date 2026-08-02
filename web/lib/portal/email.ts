import { createHash, randomInt } from 'crypto';
import { siteConfig } from '@/lib/site';
import { inviteRegisterPath } from '@/lib/portal/types';

function inviteAbsoluteUrl(code: string) {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.NEXT_PUBLIC_APP_URL ||
    (process.env.NODE_ENV === 'development' ? 'http://localhost:3000' : siteConfig.url);
  return `${base.replace(/\/$/, '')}${inviteRegisterPath(code)}`;
}

function parseFrom(from: string): { name?: string; email: string } {
  const match = from.match(/^\s*(.+?)\s*<([^>]+)>\s*$/);
  if (match) return { name: match[1].trim(), email: match[2].trim() };
  return { email: from.trim() };
}

function getBrevoKey() {
  return process.env.BREVO_API_KEY || process.env.SENDINBLUE_API_KEY || '';
}

function getSender() {
  const fromRaw =
    process.env.BREVO_FROM_EMAIL ||
    process.env.INVITE_FROM_EMAIL ||
    siteConfig.business.email;
  return parseFrom(fromRaw.includes('<') ? fromRaw : `Lingua <${fromRaw}>`);
}

async function sendBrevoEmail(input: {
  to: string;
  subject: string;
  html: string;
  text: string;
}): Promise<{ sent: boolean; error?: string }> {
  const apiKey = getBrevoKey();
  if (!apiKey) {
    return {
      sent: false,
      error: 'Email not configured. Add BREVO_API_KEY to .env.local.',
    };
  }

  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'content-type': 'application/json',
      'api-key': apiKey,
    },
    body: JSON.stringify({
      sender: getSender(),
      to: [{ email: input.to }],
      subject: input.subject,
      htmlContent: input.html,
      textContent: input.text,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    let message = `Brevo error (${res.status})`;
    try {
      const json = JSON.parse(body) as { message?: string };
      if (json.message) message = json.message;
    } catch {
      if (body) message = body.slice(0, 200);
    }
    return { sent: false, error: message };
  }

  return { sent: true };
}

export function generateOtpCode(): string {
  return String(randomInt(100000, 999999));
}

export function hashOtpCode(code: string): string {
  return createHash('sha256').update(code.trim()).digest('hex');
}

export async function sendStudentInviteEmail(input: {
  to: string;
  code: string;
}): Promise<{ sent: boolean; inviteUrl: string; error?: string }> {
  const inviteUrl = inviteAbsoluteUrl(input.code);

  const result = await sendBrevoEmail({
    to: input.to,
    subject: 'Your Lingua DET student invite',
    html: `
      <div style="font-family: system-ui, sans-serif; line-height: 1.5; color: #111;">
        <p>Hi,</p>
        <p>You’ve been invited to join the <strong>Lingua</strong> Duolingo English Test student portal.</p>
        <p>
          <a href="${inviteUrl}" style="display:inline-block;background:#14B8A6;color:#fff;padding:12px 18px;border-radius:8px;text-decoration:none;font-weight:600;">
            Create your account
          </a>
        </p>
        <p>Or open this link:<br/><a href="${inviteUrl}">${inviteUrl}</a></p>
        <p>This invite can be used once. After you set your password, verify your email and complete your profile.</p>
        <p>— Lingua</p>
      </div>
    `,
    text: `You’ve been invited to Lingua DET.\n\nCreate your account: ${inviteUrl}\n\nThis invite can be used once.`,
  });

  return { sent: result.sent, inviteUrl, error: result.error };
}

export async function sendVerificationCodeEmail(input: {
  to: string;
  code: string;
}): Promise<{ sent: boolean; error?: string }> {
  return sendBrevoEmail({
    to: input.to,
    subject: 'Your Lingua verification code',
    html: `
      <div style="font-family: system-ui, sans-serif; line-height: 1.5; color: #111;">
        <p>Hi,</p>
        <p>Your Lingua email verification code is:</p>
        <p style="font-size:28px;font-weight:800;letter-spacing:0.12em;">${input.code}</p>
        <p>This code expires in 15 minutes.</p>
        <p>— Lingua</p>
      </div>
    `,
    text: `Your Lingua verification code is: ${input.code}\n\nThis code expires in 15 minutes.`,
  });
}

function formatMoney(amount: number) {
  return `${Number(amount).toLocaleString('en-ET', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })} ETB`;
}

function serviceLinesHtml(items: { name: string; price: number }[]) {
  return items
    .map(
      (item) =>
        `<li style="margin-bottom:6px;"><strong>${item.name}</strong> — ${formatMoney(item.price)}</li>`
    )
    .join('');
}

function serviceLinesText(items: { name: string; price: number }[]) {
  return items.map((item) => `- ${item.name}: ${formatMoney(item.price)}`).join('\n');
}

export async function sendServiceRequestStudentConfirmation(input: {
  to: string;
  studentName?: string;
  items: { name: string; price: number }[];
  total: number;
  note?: string;
}): Promise<{ sent: boolean; error?: string }> {
  const greeting = input.studentName ? `Hi ${input.studentName},` : 'Hi,';
  const noteBlock = input.note
    ? `<p><strong>Your note:</strong> ${input.note}</p>`
    : '';
  const noteText = input.note ? `\nYour note: ${input.note}\n` : '';

  return sendBrevoEmail({
    to: input.to,
    subject: 'We received your Lingua service request',
    html: `
      <div style="font-family: system-ui, sans-serif; line-height: 1.5; color: #111;">
        <p>${greeting}</p>
        <p>Thanks — we received your service request. Our team will review it and follow up soon.</p>
        <p><strong>Requested services</strong></p>
        <ul>${serviceLinesHtml(input.items)}</ul>
        <p style="font-size:18px;"><strong>Total: ${formatMoney(input.total)}</strong></p>
        ${noteBlock}
        <p>You can check status anytime in your student portal.</p>
        <p>— Lingua</p>
      </div>
    `,
    text: `${greeting}\n\nWe received your Lingua service request.\n\n${serviceLinesText(input.items)}\n\nTotal: ${formatMoney(input.total)}${noteText}\n— Lingua`,
  });
}

export async function sendServiceRequestAdminNotification(input: {
  to: string | string[];
  studentName: string;
  studentEmail: string;
  studentPhone?: string | null;
  items: { name: string; price: number }[];
  total: number;
  note?: string;
}): Promise<{ sent: boolean; error?: string }> {
  const recipients = Array.isArray(input.to) ? input.to : [input.to];
  const unique = [...new Set(recipients.map((e) => e.trim().toLowerCase()).filter(Boolean))];
  if (unique.length === 0) {
    return { sent: false, error: 'No admin email configured.' };
  }

  const noteBlock = input.note
    ? `<p><strong>Student note:</strong> ${input.note}</p>`
    : '';
  const phoneLine = input.studentPhone
    ? `<p><strong>Phone:</strong> ${input.studentPhone}</p>`
    : '';

  const subject = `New service request from ${input.studentName}`;
  const html = `
    <div style="font-family: system-ui, sans-serif; line-height: 1.5; color: #111;">
      <p>A student submitted a new service request.</p>
      <p><strong>Student:</strong> ${input.studentName}<br/>
      <strong>Email:</strong> ${input.studentEmail}</p>
      ${phoneLine}
      <p><strong>Services</strong></p>
      <ul>${serviceLinesHtml(input.items)}</ul>
      <p style="font-size:18px;"><strong>Total: ${formatMoney(input.total)}</strong></p>
      ${noteBlock}
      <p>Open the admin portal → Requests to approve or follow up.</p>
    </div>
  `;
  const text = `New service request\n\nStudent: ${input.studentName}\nEmail: ${input.studentEmail}\n\n${serviceLinesText(input.items)}\n\nTotal: ${formatMoney(input.total)}\n`;

  let lastError: string | undefined;
  let anySent = false;
  for (const to of unique) {
    const result = await sendBrevoEmail({ to, subject, html, text });
    if (result.sent) anySent = true;
    else lastError = result.error;
  }

  return anySent ? { sent: true } : { sent: false, error: lastError };
}
