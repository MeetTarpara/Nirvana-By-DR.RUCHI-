import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import TestimonialCard from '../components/TestimonialCard';
import TestimonialForm from '../components/TestimonialForm';
import { testimonials } from '../data/testimonials';

export default function Testimonials() {
  return (
    <>
      <Seo title="Patient Testimonials" path="/testimonials" description="Read what patients say about their experience at Nirvaya by Dr. Ruchi Patel." />
      <PageHeader title="Patient Testimonials" subtitle="Hear what our patients have to say about their experience with Dr. Ruchi" />
      <section className="section">
        <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => <Reveal key={t.id} delay={(i % 3) * 0.06}><TestimonialCard t={t} /></Reveal>)}
        </div>
        <p className="container-x mt-8 text-center text-sm text-espresso/70">Individual experiences vary. Testimonials do not guarantee any outcome.</p>
      </section>
      <section className="section section-linen" aria-labelledby="share-h">
        <div className="container-x max-w-2xl">
          <h2 id="share-h" className="h-section text-center">Share your experience</h2>
          <p className="lead mt-3 text-center">Your feedback is sent privately to the clinic for review.</p>
          <div className="card-white mt-8 p-6 sm:p-8"><TestimonialForm /></div>
        </div>
      </section>
    </>
  );
}
