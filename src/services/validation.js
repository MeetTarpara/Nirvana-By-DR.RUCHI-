import { z } from 'zod';
import { siteConfig } from '../data/siteConfig';

const phoneRegex = /^(?:\+?91)?0?[6-9]\d{9}$/;
const cleanPhone = (v) => v.replace(/[\s-]/g, '');

export const phoneField = z
  .string()
  .trim()
  .min(1, 'Phone number is required')
  .refine((v) => phoneRegex.test(cleanPhone(v)), 'Enter a valid 10-digit Indian mobile number (with or without +91)');

const todayStr = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
export const todayISO = todayStr;

export const isClosedDay = (iso) => {
  if (!iso) return false;
  const [y, m, d] = iso.split('-').map(Number);
  return siteConfig.hours.closedWeekdays.includes(new Date(y, m - 1, d).getDay());
};

export const appointmentSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name'),
  phone: phoneField,
  email: z.string().trim().min(1, 'Email is required').email('Enter a valid email address'),
  consultationType: z.enum(['Clinic Visit (Rajkot)', 'Online Consultation'], { errorMap: () => ({ message: 'Select a consultation type' }) }),
  preferredDate: z
    .string()
    .min(1, 'Select a preferred date')
    .refine((v) => v >= todayStr(), 'Date cannot be in the past')
    .refine((v) => !isClosedDay(v), 'The clinic is closed on Sundays. Please pick another day'),
  timeSlot: z.string().min(1, 'Select a time slot'),
  age: z.string().optional().refine((v) => !v || (/^\d{1,3}$/.test(v) && Number(v) > 0 && Number(v) < 120), 'Enter a valid age'),
  concern: z.string().trim().min(5, 'Please describe your main health concern'),
  message: z.string().optional(),
  consent: z.literal(true, { errorMap: () => ({ message: 'Please accept the Privacy Policy and Terms to continue' }) }),
  website: z.string().max(0).optional(), // honeypot
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name'),
  email: z.string().trim().min(1, 'Email is required').email('Enter a valid email address'),
  phone: z.string().trim().optional().refine((v) => !v || phoneRegex.test(cleanPhone(v)), 'Enter a valid 10-digit Indian mobile number'),
  subject: z.string().trim().min(3, 'Please add a subject'),
  message: z.string().trim().min(10, 'Please write at least 10 characters'),
  consent: z.literal(true, { errorMap: () => ({ message: 'Please accept the Privacy Policy and Terms to continue' }) }),
  website: z.string().max(0).optional(),
});

export const testimonialSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name'),
  rating: z.coerce.number().min(1, 'Choose a rating').max(5),
  message: z.string().trim().min(10, 'Please write at least 10 characters'),
  website: z.string().max(0).optional(),
});
