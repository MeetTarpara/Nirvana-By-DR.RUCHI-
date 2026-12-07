import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import TestimonialCard from './TestimonialCard';
import { testimonials } from '../data/testimonials';

export default function TestimonialsCarousel() {
  const ref = useRef(null);
  const scroll = (dir) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * (el.clientWidth * 0.9), behavior: 'smooth' });
  };
  return (
    <div>
      <div
        ref={ref}
        className="-mx-2 flex snap-x snap-mandatory gap-5 overflow-x-auto px-2 pb-4"
        role="region"
        aria-label="Patient testimonials"
        tabIndex={0}
      >
        {testimonials.map((t) => (
          <div key={t.id} className="w-[88%] shrink-0 snap-start sm:w-[46%] lg:w-[31.5%]">
            <TestimonialCard t={t} />
          </div>
        ))}
      </div>
      <div className="mt-4 flex justify-center gap-3">
        <button type="button" onClick={() => scroll(-1)} aria-label="Previous testimonials" className="btn-light flex h-11 w-11 items-center justify-center rounded-full border border-espresso/15 bg-white">
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button type="button" onClick={() => scroll(1)} aria-label="Next testimonials" className="btn-light flex h-11 w-11 items-center justify-center rounded-full border border-espresso/15 bg-white">
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
