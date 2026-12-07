import { Phone, Mail, MapPin, Clock, Navigation, MessageCircle } from 'lucide-react';
import { siteConfig, hoursLines, mapsDirectionsUrl, whatsappUrl } from '../data/siteConfig';

export function ContactInfo({ showWhatsapp = false }) {
  const a = siteConfig.address;
  return (
    <div>
      <h3 className="mb-4 text-xl font-semibold">Contact Information</h3>
      <ul className="space-y-4 text-espresso/85">
        <li className="flex gap-3">
          <Phone className="mt-1 h-5 w-5 shrink-0 text-sage" aria-hidden="true" />
          <a className="link" href={siteConfig.phoneHref}>{siteConfig.phone}</a>
        </li>
        <li className="flex gap-3">
          <Mail className="mt-1 h-5 w-5 shrink-0 text-sage" aria-hidden="true" />
          <a className="link break-all" href={siteConfig.emailHref}>{siteConfig.email}</a>
        </li>
        <li className="flex gap-3">
          <MapPin className="mt-1 h-5 w-5 shrink-0 text-sage" aria-hidden="true" />
          <address className="not-italic">
            <strong className="block font-semibold">{a.label}</strong>
            {a.clinic}, {a.lines}, {a.city}, {a.state} - {a.pincode}
            <a className="link mt-2 flex w-fit items-center gap-1.5" href={mapsDirectionsUrl()} target="_blank" rel="noopener noreferrer">
              <Navigation className="h-4 w-4" aria-hidden="true" /> Get Directions
            </a>
          </address>
        </li>
      </ul>
      {showWhatsapp && (
        <a className="btn btn-outline mt-5" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
          <MessageCircle className="h-5 w-5" aria-hidden="true" /> Chat on WhatsApp
        </a>
      )}
    </div>
  );
}

export function ConsultationHours() {
  return (
    <div>
      <h3 className="mb-4 text-xl font-semibold">Consultation Hours</h3>
      <div className="flex gap-3">
        <Clock className="mt-1 h-5 w-5 shrink-0 text-sage" aria-hidden="true" />
        <dl className="space-y-3 text-espresso/85">
          {hoursLines().map((l) => (
            <div key={l.label}>
              <dt className="font-semibold">{l.label}</dt>
              <dd>{l.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

// Standard Contact + Hours section used on Home, About, Services
export default function ContactHoursSection() {
  return (
    <section className="section" aria-label="Contact information and consultation hours">
      <div className="container-x grid gap-6 md:grid-cols-2">
        <div className="card p-7"><ContactInfo showWhatsapp /></div>
        <div className="card p-7"><ConsultationHours /></div>
      </div>
    </section>
  );
}
