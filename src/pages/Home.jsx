import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import Reveal from '../components/Reveal';
import Counter from '../components/Counter';
import ServiceCard from '../components/ServiceCard';
import CtaBand from '../components/CtaBand';
import TestimonialsCarousel from '../components/TestimonialsCarousel';
import ContactHoursSection from '../components/ContactBlocks';
import SuccessStories from '../components/_disabled/SuccessStories';
import InstagramSection from '../components/_disabled/InstagramSection';
import { getIcon } from '../components/icons';
import { siteConfig } from '../data/siteConfig';
import { homeServices, highlights } from '../data/services';

export default function Home() {
  const exp = siteConfig.yearsExperience;
  return (
    <>
      <Seo description="Personalized homeopathic care by Dr. Ruchi Patel in Rajkot, Gujarat. Book a clinic visit or an online consultation at Nirvaya." />

      {/* a) Hero */}
      <section className="relative overflow-hidden">
        <div className="container-x grid items-center gap-10 py-12 md:grid-cols-2 md:py-20">
          <div>
            <h1 className="text-4xl font-medium leading-[1.1] sm:text-5xl lg:text-6xl">Embrace Natural Healing, Embrace Homeopathy</h1>
            <p className="lead mt-6 max-w-xl">At Nirvaya, we're dedicated to providing personalized homeopathic care to help you achieve optimal health and wellness. Our homeopath, Dr. Ruchi Patel, is committed to understanding your unique needs and developing a tailored treatment plan to support your journey to better health.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="btn btn-primary">Book Appointment</Link>
              <Link to="/blogs" className="btn btn-outline">Read Our Blog</Link>
            </div>
          </div>
          <div className="relative">
            <img src={siteConfig.images.hero} alt="A calm consultation desk with homeopathic remedies, a notebook and plants in warm morning light" width="1200" height="800" fetchpriority="high" className="aspect-[4/3] w-full rounded-[2rem] border border-espresso/10 object-cover shadow-soft md:aspect-[5/6]" style={{ objectPosition: '75% center' }} />
            <div className="absolute -bottom-5 left-4 rounded-2xl border border-espresso/10 bg-white px-6 py-4 shadow-soft sm:left-[-1.5rem]">
              <div className="font-display text-4xl font-semibold text-sage-dark"><Counter value={exp.value} suffix={exp.suffix} /></div>
              <div className="text-sm font-medium">{exp.label}</div>
            </div>
          </div>
        </div>
      </section>

      {/* b) About preview */}
      <section className="section section-linen">
        <div className="container-x grid items-center gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <Reveal>
            <img src={siteConfig.images.doctor} alt="Dr. Ruchi Patel (placeholder photo)" loading="lazy" width="800" height="1000" className="mx-auto aspect-[4/5] w-full max-w-sm rounded-3xl border border-espresso/10 object-cover shadow-soft" />
          </Reveal>
          <Reveal delay={0.1}>
            <span className="badge">Homeopathic Consultant</span>
            <h2 className="h-section mt-4">About Dr. Ruchi</h2>
            <p className="lead mt-4">Dr. Ruchi Patel is a homeopathic consultant with a practice in Rajkot, Gujarat, India. She has gained valuable clinical experience through her internship and by working alongside doctors from varying specialties, alongside her education in the field of homoeopathy. She is a passionate doctor with a strong desire to serve the sick in the most harmless and natural way. She makes sure her patients understand their diseases and the role of homeopathy in healing them.</p>
            <Link to="/about" className="btn btn-primary mt-7">Know More About Me</Link>
          </Reveal>
        </div>
      </section>

      {/* c) Highlights */}
      <section className="section">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {highlights.map((h, i) => {
            const Icon = getIcon(h.icon);
            return (
              <Reveal key={h.title} delay={i * 0.08}>
                <div className="card h-full p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-sage ring-1 ring-espresso/10"><Icon className="h-6 w-6" aria-hidden="true" /></span>
                  <h3 className="mt-4 text-xl font-semibold">{h.title}</h3>
                  <p className="mt-2 text-espresso/80">{h.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* d) Services preview */}
      <section className="section section-linen">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="h-section">Our Services</h2>
            <p className="lead mt-3">Comprehensive healthcare services tailored to your unique needs</p>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {homeServices.map((s, i) => <Reveal key={s.id} delay={i * 0.08}><ServiceCard service={s} /></Reveal>)}
          </div>
          <div className="mt-10 text-center"><Link to="/services" className="btn btn-primary">View All Services</Link></div>
        </div>
      </section>

      {/* e) Testimonials */}
      <section className="section">
        <div className="container-x">
          <Reveal className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="h-section">Patient Testimonials</h2>
            <p className="lead mt-3">Hear what our patients have to say about their experience with Dr. Ruchi</p>
          </Reveal>
          <TestimonialsCarousel />
        </div>
      </section>

      {/* f) CTA */}
      <CtaBand title="Ready to Start Your Health Journey?" text="Schedule your appointment today and take the first step towards optimal health and wellness." primaryLabel="Schedule Consultation" showWhatsapp />

      {/* OPTIONAL SECTIONS (feature flags in siteConfig.js) */}
      {siteConfig.features.showSuccessStories && <SuccessStories />}
      {siteConfig.features.showInstagram && <InstagramSection />}

      {/* g) Contact + Hours */}
      <ContactHoursSection />
    </>
  );
}
