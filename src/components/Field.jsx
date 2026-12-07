import { forwardRef } from 'react';

// Accessible labelled field with inline error. `as` = 'input' | 'textarea' | 'select'
const Field = forwardRef(function Field({ id, label, required, error, as = 'input', hint, children, className = '', ...rest }, ref) {
  const Comp = as;
  const describedBy = [error ? `${id}-error` : null, hint ? `${id}-hint` : null].filter(Boolean).join(' ') || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="label">
        {label}
        {required ? <span className="text-red-700" aria-hidden="true"> *</span> : <span className="font-normal text-espresso/60"> (optional)</span>}
      </label>
      <Comp
        id={id}
        ref={ref}
        aria-invalid={error ? 'true' : 'false'}
        aria-required={required ? 'true' : undefined}
        aria-describedby={describedBy}
        className={`input ${as === 'textarea' ? 'min-h-[110px] resize-y' : ''} ${error ? 'input-error' : ''}`}
        {...rest}
      >
        {children}
      </Comp>
      {hint && !error && <p id={`${id}-hint`} className="mt-1.5 text-sm text-espresso/70">{hint}</p>}
      {error && <p id={`${id}-error`} role="alert" className="error-text">{error}</p>}
    </div>
  );
});
export default Field;

export function HoneypotField({ register }) {
  // Hidden from people and assistive tech; bots tend to fill it.
  return (
    <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', height: 0, overflow: 'hidden' }}>
      <label htmlFor="website">Leave this field empty</label>
      <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
    </div>
  );
}

export function ConsentCheckbox({ id, register, error }) {
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-sm">
        <input id={id} type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 rounded border-espresso/40 accent-[#4A6B5D]" aria-invalid={error ? 'true' : 'false'} aria-describedby={error ? `${id}-error` : undefined} {...register('consent')} />
        <span>
          I agree to the{' '}
          <a className="link" href="/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy</a> and{' '}
          <a className="link" href="/terms-and-conditions" target="_blank" rel="noopener noreferrer">Terms &amp; Conditions</a>
          <span className="text-red-700" aria-hidden="true"> *</span>
        </span>
      </label>
      {error && <p id={`${id}-error`} role="alert" className="error-text">{error}</p>}
    </div>
  );
}
