import { useMemo, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Loader2, MessageCircle, AlertTriangle } from 'lucide-react';
import Field, { ConsentCheckbox, HoneypotField } from './Field';
import { appointmentSchema, todayISO, isClosedDay } from '../services/validation';
import { sendAppointmentRequest } from '../services/emailService';
import { generateSlots, whatsappUrl } from '../data/siteConfig';

const SUCCESS_TEXT =
  'Thank you! Your appointment request has been received. We will confirm your appointment shortly on your phone/email.';

export default function AppointmentForm({ idPrefix = 'appt' }) {
  const { register, handleSubmit, watch, reset, trigger, formState: { errors } } = useForm({
    resolver: zodResolver(appointmentSchema),
    mode: 'onTouched',
    defaultValues: { consultationType: '', preferredDate: '', timeSlot: '', consent: false, website: '' },
  });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('');
  const [summary, setSummary] = useState(null);
  const busy = useRef(false);

  const date = watch('preferredDate');
  const groups = useMemo(() => {
    const all = generateSlots();
    if (date !== todayISO()) return all;
    const now = new Date();
    const mins = now.getHours() * 60 + now.getMinutes();
    return all.map((g) => ({ ...g, slots: g.slots.filter((s) => s.startMinutes > mins) })).filter((g) => g.slots.length);
  }, [date]);

  const onSubmit = async (data) => {
    if (busy.current) return; // double-submit guard
    if (data.website) { setSummary(data); setStatus('success'); return; } // honeypot: pretend success
    busy.current = true;
    setStatus('loading');
    setErrorMsg('');
    try {
      await sendAppointmentRequest(data);
      setSummary(data);
      setStatus('success');
      reset();
    } catch (e) {
      setErrorMsg(e.message || 'Something went wrong. Please try again.');
      setStatus('error');
    } finally {
      busy.current = false;
    }
  };

  if (status === 'success' && summary) {
    const wa = whatsappUrl(
      `Hello Dr. Ruchi, I have requested an appointment on ${summary.preferredDate} (${summary.timeSlot}) for ${summary.consultationType}. Name: ${summary.fullName}.`
    );
    return (
      <div role="status" className="text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-sage" aria-hidden="true" />
        <h3 className="mt-3 text-2xl font-semibold">Request received</h3>
        <p className="mt-2 text-espresso/85">{SUCCESS_TEXT}</p>
        <dl className="mx-auto mt-6 max-w-sm space-y-2 rounded-xl border border-espresso/10 bg-cream p-5 text-left text-sm">
          {[
            ['Name', summary.fullName],
            ['Consultation', summary.consultationType],
            ['Date', summary.preferredDate],
            ['Time', summary.timeSlot],
            ['Phone', summary.phone],
            ['Email', summary.email],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4"><dt className="font-semibold">{k}</dt><dd className="text-right">{v}</dd></div>
          ))}
        </dl>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-primary"><MessageCircle className="h-5 w-5" aria-hidden="true" /> Message us on WhatsApp</a>
          <button type="button" className="btn btn-outline" onClick={() => { setStatus('idle'); setSummary(null); }}>Book another</button>
        </div>
      </div>
    );
  }

  const p = idPrefix;
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative space-y-5 on-white" aria-label="Book an appointment">
      <HoneypotField register={register} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={`${p}-name`} label="Full name" required autoComplete="name" error={errors.fullName?.message} {...register('fullName')} />
        <Field id={`${p}-phone`} label="Phone / WhatsApp number" required type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" error={errors.phone?.message} {...register('phone')} />
      </div>
      <Field id={`${p}-email`} label="Email" required type="email" autoComplete="email" error={errors.email?.message} {...register('email')} />
      <Field id={`${p}-type`} as="select" label="Consultation type" required error={errors.consultationType?.message} {...register('consultationType')}>
        <option value="">Select consultation type</option>
        <option value="Clinic Visit (Rajkot)">Clinic Visit (Rajkot)</option>
        <option value="Online Consultation">Online Consultation</option>
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id={`${p}-date`} label="Preferred date" required type="date" min={todayISO()}
          hint="Clinic is closed on Sundays." error={errors.preferredDate?.message}
          {...register('preferredDate', {
            onChange: (e) => { if (isClosedDay(e.target.value)) trigger('preferredDate'); },
          })}
        />
        <Field id={`${p}-slot`} as="select" label="Preferred time slot" required error={errors.timeSlot?.message} {...register('timeSlot')}>
          <option value="">{groups.length ? 'Select a time slot' : 'No more slots today'}</option>
          {groups.map((g) => (
            <optgroup key={g.label} label={g.label}>
              {g.slots.map((s) => <option key={s.value} value={s.value}>{s.value}</option>)}
            </optgroup>
          ))}
        </Field>
      </div>
      <Field id={`${p}-age`} label="Patient age" type="text" inputMode="numeric" error={errors.age?.message} {...register('age')} />
      <Field id={`${p}-concern`} as="textarea" label="Main health concern" required error={errors.concern?.message} {...register('concern')} />
      <Field id={`${p}-message`} as="textarea" label="Additional message" error={errors.message?.message} {...register('message')} />
      <ConsentCheckbox id={`${p}-consent`} register={register} error={errors.consent?.message} />

      {status === 'error' && (
        <div role="alert" className="flex items-start gap-3 rounded-xl border border-red-700/40 bg-red-50 p-4 text-sm text-red-900">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">{errorMsg}</p>
            <p className="mt-1">You can try again, or <a className="link" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>.</p>
          </div>
        </div>
      )}

      <button type="submit" className="btn btn-primary w-full" disabled={status === 'loading'}>
        {status === 'loading' ? (<><Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Sending...</>) : status === 'error' ? 'Try again' : 'Request Appointment'}
      </button>
    </form>
  );
}
