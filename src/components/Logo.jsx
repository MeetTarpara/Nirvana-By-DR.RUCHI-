import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';

// Uses the client's logo image. Replace src/assets/logo-full.png to change it.
export default function Logo({ className = 'h-12 sm:h-14' }) {
  return (
    <Link to="/" aria-label={`${siteConfig.name} - home`} className="inline-flex items-center rounded-md">
      <img src={siteConfig.images.logoFull} alt={siteConfig.name} className={`${className} w-auto`} />
    </Link>
  );
}
