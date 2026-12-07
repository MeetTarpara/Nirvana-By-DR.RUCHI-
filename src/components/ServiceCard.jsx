import { getIcon } from './icons';
import { siteConfig } from '../data/siteConfig';

export default function ServiceCard({ service }) {
  const Icon = getIcon(service.icon);
  const img = service.imageKey ? siteConfig.images.services[service.imageKey] : null;
  return (
    <article className="card flex h-full flex-col overflow-hidden transition-transform duration-200 hover:-translate-y-1">
      {img && <img src={img} alt="" loading="lazy" className="h-40 w-full object-cover" />}
      <div className="flex flex-1 flex-col p-6">
        <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-sage ring-1 ring-espresso/10">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="text-xl font-semibold">{service.title}</h3>
        <p className="mt-2 leading-relaxed text-espresso/80">{service.description}</p>
      </div>
    </article>
  );
}
