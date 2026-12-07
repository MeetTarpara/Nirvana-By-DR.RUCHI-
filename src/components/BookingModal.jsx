import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { useBooking } from '../hooks/useBooking';
import AppointmentForm from './AppointmentForm';

export default function BookingModal() {
  const { open, closeBooking } = useBooking();
  const dialogRef = useRef(null);
  const lastFocus = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    lastFocus.current = document.activeElement;
    document.body.style.overflow = 'hidden';
    const dialog = dialogRef.current;
    dialog?.querySelector('button, input, select, textarea')?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') closeBooking();
      if (e.key === 'Tab' && dialog) { // simple focus trap
        const f = dialog.querySelectorAll('a[href], button:not([disabled]), input:not([tabindex="-1"]), select, textarea');
        if (!f.length) return;
        const first = f[0]; const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      lastFocus.current?.focus?.();
    };
  }, [open, closeBooking]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-espresso/60 p-0 sm:items-center sm:p-6" onMouseDown={(e) => { if (e.target === e.currentTarget) closeBooking(); }}>
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="booking-title" className="on-white max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-white p-6 shadow-soft sm:rounded-3xl sm:p-8">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 id="booking-title" className="text-2xl font-semibold">Book Appointment</h2>
            <p className="mt-1 text-sm text-espresso/75">Fill in your details and we will confirm shortly.</p>
          </div>
          <button type="button" onClick={closeBooking} aria-label="Close booking form" className="rounded-full p-2 hover:bg-linen"><X className="h-6 w-6" aria-hidden="true" /></button>
        </div>
        <AppointmentForm idPrefix="modal" />
      </div>
    </div>
  );
}
