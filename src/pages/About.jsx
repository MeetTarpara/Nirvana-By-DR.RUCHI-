import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import Timeline from '../components/Timeline';
import Credentials from '../components/Credentials';
import ContactHoursSection from '../components/ContactBlocks';
import { siteConfig } from '../data/siteConfig';
import { bio } from '../data/about';

export default function About() {
  return (
    <>
      <Seo title="About Dr. Ruchi Patel" path="/about" description="Meet Dr. Ruchi Patel (BHMS, CCH), a homeopathic consultant in Rajkot. Her journey, training and approach to holistic care." />
      <PageHeader title="My Journey in Medicine" subtitle="A lifelong commitment to excellence in patient care and medical innovation" />

      <section className="section">
        <div className="container-x grid items-start gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <Reveal>
            <img src={siteConfig.images.doctor} alt="Dr. Ruchi Patel (placeholder photo)" width="800" height="1000" className="mx-auto aspect-[4/5] w-full max-w-sm rounded-3xl border border-espresso/10 object-cover shadow-soft" />
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="h-section">{siteConfig.doctorName}</h2>
            <p className="mt-2 text-lg font-semibold text-sage-dark">{siteConfig.degrees}</p>
            <p className="mt-1 text-espresso/75">{siteConfig.designation}</p>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-espresso/85">
              {bio.paragraphs.map((p) => <p key={p}>{p}</p>)}
              <p className="border-l-4 border-terracotta pl-4 font-display text-xl italic">{bio.closing}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-linen" aria-labelledby="timeline-h">
        <div className="container-x">
          <h2 id="timeline-h" className="h-section mb-12 text-center">My Journey</h2>
          <Timeline />
        </div>
      </section>

      <section className="section" aria-labelledby="cred-h">
        <div className="container-x">
          <h2 id="cred-h" className="h-section mb-10 text-center">Credentials &amp; Achievements</h2>
          <Credentials />
        </div>
      </section>

      <ContactHoursSection />
    </>
  );
}
