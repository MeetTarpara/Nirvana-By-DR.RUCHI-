// DISABLED SECTION. Enable with `features.showInstagram: true` and set
// social.instagram / social.instagramHandle in data/siteConfig.js.
import { Instagram } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import Reveal from '../Reveal';

export default function InstagramSection() {
  if (!siteConfig.social.instagram) return null;
  return (
    <section className="section">
      <div className="container-x text-center">
        <Reveal>
          <h2 className="h-section">Follow {siteConfig.doctorName} on Instagram</h2>
          <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-outline mt-6">
            <Instagram className="h-5 w-5" aria-hidden="true" /> {siteConfig.social.instagramHandle || 'Instagram'}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
