import { Helmet } from 'react-helmet-async';
import { siteConfig, fullAddress, formatTime } from '../data/siteConfig';

export default function Seo({ title, description, path = '', image, type = 'website' }) {
  const fullTitle = title ? `${title} | ${siteConfig.name}` : `${siteConfig.name} | Homeopathy Clinic in Rajkot`;
  const url = `${siteConfig.siteUrl}${path}`;
  const img = `${siteConfig.siteUrl}${image || siteConfig.images.ogImage}`;
  const desc =
    description ||
    `${siteConfig.name}: personalized, holistic homeopathic care in Rajkot, Gujarat. Book a clinic or online consultation.`;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={img} />
      <meta property="og:site_name" content={siteConfig.name} />
      <meta name="twitter:card" content="summary_large_image" />
    </Helmet>
  );
}

export function ClinicJsonLd() {
  const a = siteConfig.address;
  const data = {
    '@context': 'https://schema.org',
    '@type': ['MedicalClinic', 'Physician'],
    name: siteConfig.name,
    medicalSpecialty: 'Homeopathy',
    url: siteConfig.siteUrl,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    image: `${siteConfig.siteUrl}${siteConfig.images.ogImage}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${a.clinic}, ${a.lines}`,
      addressLocality: a.city,
      addressRegion: a.state,
      postalCode: a.pincode,
      addressCountry: 'IN',
    },
    employee: { '@type': 'Person', name: siteConfig.doctorName, jobTitle: siteConfig.designation },
    openingHoursSpecification: siteConfig.hours.sessions.map((s) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: s.start,
      closes: s.end,
    })),
  };
  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(data)}</script>
    </Helmet>
  );
}
export { fullAddress, formatTime };
