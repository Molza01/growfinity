import nodemailer from 'nodemailer';
import { env } from '../config/env';
import { escapeHtml } from './slug';

const { host, port, user, pass, from, to } = env.smtp;
export const mailEnabled = Boolean(host && user && pass && from && to);
const transporter = mailEnabled
  ? nodemailer.createTransport({ host, port, secure: port === 465, auth: { user, pass } })
  : null;

/** Optional: no-op unless SMTP variables are configured. Failures never block the inquiry. */
export async function sendInquiryEmail(i: Record<string, any>) {
  if (!transporter) return;
  const e = escapeHtml;
  await transporter.sendMail({
    from,
    to,
    replyTo: i.email,
    subject: `New inquiry from ${i.name} (${i.service})`,
    html: `<h2>New website inquiry</h2>
      <p><b>Name:</b> ${e(i.name)}<br><b>Email:</b> ${e(i.email)}<br><b>Phone:</b> ${e(i.phone)}<br>
      <b>Company:</b> ${e(i.company ?? '-')}<br><b>Service:</b> ${e(i.service)}</p>
      <p style="white-space:pre-wrap">${e(i.message)}</p>`,
  });
}
