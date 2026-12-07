import { Quote } from 'lucide-react';
import Stars from './Stars';

export default function TestimonialCard({ t }) {
  const date = t.date ? new Date(t.date).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }) : null;
  return (
    <figure className="card flex h-full flex-col p-6">
      <Quote className="h-7 w-7 text-terracotta-dark" aria-hidden="true" />
      <blockquote className="mt-3 flex-1 leading-relaxed text-espresso/90">{t.feedback}</blockquote>
      <figcaption className="mt-5 flex items-center gap-3 border-t border-espresso/10 pt-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage text-sm font-semibold text-white" aria-hidden="true">
          {t.initials.replace(/[^A-Za-z]/g, '').slice(0, 2)}
        </span>
        <div>
          <div className="font-semibold">{t.initials}</div>
          <div className="text-sm text-espresso/70">{t.treatment}{date ? `, ${date}` : ''}</div>
        </div>
        <div className="ml-auto"><Stars rating={t.rating} /></div>
      </figcaption>
    </figure>
  );
}
