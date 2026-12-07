// ============================================================================
// Email abstraction. The whole app only calls these three functions:
//   sendAppointmentRequest(data), sendContactMessage(data), sendTestimonial(data)
// Currently implemented with EmailJS (client-side, no backend).
// To switch to Node/Express + Nodemailer, Formspree, etc., change ONLY this file.
// ============================================================================
import emailjs from '@emailjs/browser';
import { siteConfig } from '../data/siteConfig';

const env = import.meta.env;
const cfg = {
  serviceId: env.VITE_EMAILJS_SERVICE_ID,
  publicKey: env.VITE_EMAILJS_PUBLIC_KEY,
  appointmentTemplate: env.VITE_EMAILJS_TEMPLATE_ID_APPOINTMENT,
  contactTemplate: env.VITE_EMAILJS_TEMPLATE_ID_CONTACT,
  testimonialTemplate: env.VITE_EMAILJS_TEMPLATE_ID_TESTIMONIAL,
  autoReplyTemplate: env.VITE_EMAILJS_TEMPLATE_ID_AUTOREPLY,
};

const RATE_LIMIT_MS = 30 * 1000; // one submission per 30 seconds
const RATE_KEY = 'nirvaya_last_submit';

export class EmailError extends Error {
  constructor(message, code) {
    super(message);
    this.code = code; // 'RATE_LIMIT' | 'NOT_CONFIGURED' | 'SEND_FAILED'
  }
}

const checkRateLimit = () => {
  try {
    const last = Number(sessionStorage.getItem(RATE_KEY) || 0);
    const wait = RATE_LIMIT_MS - (Date.now() - last);
    if (wait > 0) {
      throw new EmailError(`Please wait ${Math.ceil(wait / 1000)} seconds before sending another request.`, 'RATE_LIMIT');
    }
  } catch (e) {
    if (e instanceof EmailError) throw e;
  }
};
const markSubmitted = () => {
  try { sessionStorage.setItem(RATE_KEY, String(Date.now())); } catch { /* ignore */ }
};

const send = async (templateId, params, { autoReplyTo } = {}) => {
  checkRateLimit();
  if (!cfg.serviceId || !cfg.publicKey || !templateId) {
    throw new EmailError('Email service is not configured yet. Please call or WhatsApp us instead.', 'NOT_CONFIGURED');
  }
  const base = { to_email: siteConfig.email, clinic_name: siteConfig.name, ...params };
  try {
    await emailjs.send(cfg.serviceId, templateId, base, { publicKey: cfg.publicKey });
    markSubmitted();
  } catch (err) {
    console.error('Email send failed', err);
    throw new EmailError('We could not send your request. Please try again.', 'SEND_FAILED');
  }
  // Optional auto-reply to the patient (best effort, never blocks success)
  if (autoReplyTo && cfg.autoReplyTemplate) {
    emailjs
      .send(cfg.serviceId, cfg.autoReplyTemplate, { ...base, to_email: autoReplyTo, patient_name: params.from_name }, { publicKey: cfg.publicKey })
      .catch(() => {});
  }
  return { ok: true };
};

// Template variables: from_name, from_email, phone, consultation_type, preferred_date,
// preferred_time, age, concern, message
export const sendAppointmentRequest = (d) =>
  send(
    cfg.appointmentTemplate,
    {
      from_name: d.fullName,
      from_email: d.email,
      reply_to: d.email,
      phone: d.phone,
      consultation_type: d.consultationType,
      preferred_date: d.preferredDate,
      preferred_time: d.timeSlot,
      age: d.age || 'Not provided',
      concern: d.concern,
      message: d.message || 'None',
    },
    { autoReplyTo: d.email }
  );

// Template variables: from_name, from_email, phone, subject, message
export const sendContactMessage = (d) =>
  send(
    cfg.contactTemplate,
    { from_name: d.name, from_email: d.email, reply_to: d.email, phone: d.phone || 'Not provided', subject: d.subject, message: d.message },
    { autoReplyTo: d.email }
  );

// Template variables: from_name, rating, message  (sent to the clinic for review, never auto-published)
export const sendTestimonial = (d) =>
  send(cfg.testimonialTemplate || cfg.contactTemplate, {
    from_name: d.name,
    from_email: 'not provided',
    phone: 'Not provided',
    subject: `Patient feedback: ${d.rating}/5 stars`,
    rating: String(d.rating),
    message: d.message,
  });
