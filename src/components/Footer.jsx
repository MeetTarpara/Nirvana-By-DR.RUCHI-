import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { legalLinks } from '../data/legal';
import { ContactInfo, ConsultationHours } from './ContactBlocks';

export default function Footer() {
  return (
    <footer className="border-t border-espresso/10 bg-linen">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <ContactInfo />
        <ConsultationHours />
        <div>
          <h3 className="mb-4 text-xl font-semibold">About</h3>
          <p className="leading-relaxed text-espresso/85">{siteConfig.aboutLine}</p>
        </div>
        <nav aria-label="Legal">
          <h3 className="mb-4 text-xl font-semibold">Legal</h3>
          <ul className="space-y-2.5">
            {legalLinks.map((l) => (
              <li key={l.to}><Link to={l.to} className="text-espresso/85 hover:text-sage-dark hover:underline underline-offset-4">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-espresso/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-sm text-espresso/80 sm:flex-row">
          <p className="flex items-center gap-1.5">Made with <Heart className="h-4 w-4 fill-terracotta text-terracotta-dark" aria-label="love" /> for better healthcare</p>
          <p>&copy; {new Date().getFullYear()} {siteConfig.doctorName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
