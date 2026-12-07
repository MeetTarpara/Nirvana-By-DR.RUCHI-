import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { whatsappUrl } from '../data/siteConfig';
import Reveal from './Reveal';

export default function CtaBand({ title, text, primaryLabel = 'Book Appointment', primaryTo = '/contact', showWhatsapp = false }) {
  return (
    <section className="bg-sage text-white">
      <div className="container-x py-16 text-center md:py-20">
        <Reveal>
          <h2 className="font-display text-3xl font-medium text-white sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">{text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to={primaryTo} className="btn bg-white text-espresso hover:bg-linen focus-visible:ring-offset-sage">{primaryLabel}</Link>
            {showWhatsapp && (
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn border border-white/70 text-white hover:bg-white/10 focus-visible:ring-white focus-visible:ring-offset-sage">
                <MessageCircle className="h-5 w-5" aria-hidden="true" /> Reach Out on WhatsApp
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
