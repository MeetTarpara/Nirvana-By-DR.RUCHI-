import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import AppointmentForm from '../components/AppointmentForm';
import ContactForm from '../components/ContactForm';
import { ContactInfo, ConsultationHours } from '../components/ContactBlocks';
import { mapsEmbedUrl } from '../data/siteConfig';

export default function Contact() {
  return (
    <>
      <Seo title="Book Appointment & Contact" path="/contact" description="Book a clinic or online consultation with Dr. Ruchi Patel in Rajkot, or send us a message. Phone, email, hours and directions." />
      <PageHeader title="Book Appointment" subtitle="Request a clinic visit or an online consultation. We will confirm your slot shortly." />
      <section className="section">
        <div className="container-x grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="space-y-6">
            <div className="card p-7"><ContactInfo showWhatsapp /></div>
            <div className="card p-7"><ConsultationHours /></div>
            <div className="card overflow-hidden">
              <iframe title="Map showing the clinic location in Rajkot" src={mapsEmbedUrl()} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-72 w-full border-0" />
            </div>
          </div>
          <div className="card-white h-fit p-6 sm:p-8" id="book">
            <h2 className="mb-6 text-2xl font-semibold">Appointment request</h2>
            <AppointmentForm idPrefix="page" />
          </div>
        </div>
      </section>
      <section className="section section-linen" aria-labelledby="msg-h">
        <div className="container-x max-w-2xl">
          <h2 id="msg-h" className="h-section text-center">Send a Message</h2>
          <p className="lead mt-3 text-center">Questions before you book? Write to us.</p>
          <div className="card-white mt-8 p-6 sm:p-8"><ContactForm /></div>
        </div>
      </section>
    </>
  );
}
