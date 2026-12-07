import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Loader2, AlertTriangle } from 'lucide-react';
import Field, { ConsentCheckbox, HoneypotField } from './Field';
import { contactSchema } from '../services/validation';
import { sendContactMessage } from '../services/emailService';

export default function ContactForm() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(contactSchema), mode: 'onTouched', defaultValues: { consent: false, website: '' },
  });
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const busy = useRef(false);

  const onSubmit = async (data) => {
    if (busy.current) return;
    if (data.website) { setStatus('success'); return; }
    busy.current = true; setStatus('loading'); setErrorMsg('');
    try { await sendContactMessage(data); setStatus('success'); reset(); }
    catch (e) { setErrorMsg(e.message || 'Something went wrong. Please try again.'); setStatus('error'); }
    finally { busy.current = false; }
  };

  if (status === 'success') {
    return (
      <div role="status" className="py-6 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-sage" aria-hidden="true" />
        <h3 className="mt-3 text-2xl font-semibold">Message sent</h3>
        <p className="mt-2 text-espresso/85">Thank you for reaching out. We will get back to you shortly.</p>
        <button type="button" className="btn btn-outline mt-5" onClick={() => setStatus('idle')}>Send another message</button>
      </div>
    );
  }
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative space-y-5 on-white" aria-label="Send a message">
      <HoneypotField register={register} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="c-name" label="Name" required autoComplete="name" error={errors.name?.message} {...register('name')} />
        <Field id="c-email" label="Email" required type="email" autoComplete="email" error={errors.email?.message} {...register('email')} />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="c-phone" label="Phone" type="tel" inputMode="tel" autoComplete="tel" error={errors.phone?.message} {...register('phone')} />
        <Field id="c-subject" label="Subject" required error={errors.subject?.message} {...register('subject')} />
      </div>
      <Field id="c-message" as="textarea" label="Message" required error={errors.message?.message} {...register('message')} />
      <ConsentCheckbox id="c-consent" register={register} error={errors.consent?.message} />
      {status === 'error' && (
        <div role="alert" className="flex items-start gap-3 rounded-xl border border-red-700/40 bg-red-50 p-4 text-sm text-red-900">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" /><p className="font-semibold">{errorMsg}</p>
        </div>
      )}
      <button type="submit" className="btn btn-primary w-full" disabled={status === 'loading'}>
        {status === 'loading' ? (<><Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Sending...</>) : status === 'error' ? 'Try again' : 'Send Message'}
      </button>
    </form>
  );
}
