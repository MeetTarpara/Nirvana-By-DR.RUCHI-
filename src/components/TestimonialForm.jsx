import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Star, CheckCircle2, Loader2, AlertTriangle } from 'lucide-react';
import Field, { HoneypotField } from './Field';
import { testimonialSchema } from '../services/validation';
import { sendTestimonial } from '../services/emailService';

// Submissions are emailed to the clinic for review. They are NOT published automatically.
export default function TestimonialForm() {
  const { register, handleSubmit, reset, watch, setValue, formState: { errors } } = useForm({
    resolver: zodResolver(testimonialSchema), mode: 'onTouched', defaultValues: { rating: 5, website: '' },
  });
  const rating = Number(watch('rating')) || 0;
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const busy = useRef(false);

  const onSubmit = async (data) => {
    if (busy.current) return;
    if (data.website) { setStatus('success'); return; }
    busy.current = true; setStatus('loading'); setErrorMsg('');
    try { await sendTestimonial(data); setStatus('success'); reset({ rating: 5, website: '' }); }
    catch (e) { setErrorMsg(e.message || 'Something went wrong. Please try again.'); setStatus('error'); }
    finally { busy.current = false; }
  };

  if (status === 'success') {
    return (
      <div role="status" className="py-4 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-sage" aria-hidden="true" />
        <p className="mt-3 text-lg font-semibold">Thank you for sharing your experience.</p>
        <p className="mt-1 text-espresso/80">Your feedback has been sent to the clinic for review.</p>
        <button type="button" className="btn btn-outline mt-4" onClick={() => setStatus('idle')}>Share another</button>
      </div>
    );
  }
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative space-y-5 on-white" aria-label="Share your experience">
      <HoneypotField register={register} />
      <Field id="t-name" label="Name" required autoComplete="name" error={errors.name?.message} {...register('name')} />
      <fieldset>
        <legend className="label">Rating <span className="text-red-700" aria-hidden="true">*</span></legend>
        <div className="flex gap-1" role="radiogroup" aria-label="Rating">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n} star${n > 1 ? 's' : ''}`} onClick={() => setValue('rating', n, { shouldValidate: true })} className="rounded p-1">
              <Star className={`h-8 w-8 ${n <= rating ? 'fill-terracotta text-terracotta-dark' : 'text-espresso/30'}`} aria-hidden="true" />
            </button>
          ))}
        </div>
        <input type="hidden" {...register('rating')} />
        {errors.rating && <p role="alert" className="error-text">{errors.rating.message}</p>}
      </fieldset>
      <Field id="t-message" as="textarea" label="Your message" required hint="Please do not include sensitive medical details." error={errors.message?.message} {...register('message')} />
      {status === 'error' && (
        <div role="alert" className="flex items-start gap-3 rounded-xl border border-red-700/40 bg-red-50 p-4 text-sm text-red-900">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" /><p className="font-semibold">{errorMsg}</p>
        </div>
      )}
      <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={status === 'loading'}>
        {status === 'loading' ? (<><Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Sending...</>) : 'Send feedback'}
      </button>
    </form>
  );
}
