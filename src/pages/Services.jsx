import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import ServiceCard from '../components/ServiceCard';
import ContactHoursSection from '../components/ContactBlocks';
import { services } from '../data/services';

export default function Services() {
  return (
    <>
      <Seo title="Our Medical Services" path="/services" description="Homeopathic care in Rajkot for headaches, skin diseases, children's and women's health, gastric, hormonal, autoimmune conditions and more." />
      <PageHeader title="Our Medical Services" subtitle="Comprehensive healthcare services tailored to meet your unique needs. From preventive care to specialized treatment, we're here for you and your family." />
      <section className="section">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => <Reveal key={s.id} delay={(i % 3) * 0.06}><ServiceCard service={s} /></Reveal>)}
        </div>
      </section>
      <section className="section-linen section">
        <div className="container-x text-center">
          <h2 className="h-section">Need More Information?</h2>
          <p className="lead mx-auto mt-3 max-w-2xl">Have questions about our services? Contact us today to learn more or schedule a consultation.</p>
          <Link to="/contact" className="btn btn-primary mt-7">Book Appointment</Link>
        </div>
      </section>
      <ContactHoursSection />
    </>
  );
}
