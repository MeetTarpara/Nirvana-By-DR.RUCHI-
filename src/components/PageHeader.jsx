import Reveal from './Reveal';

export default function PageHeader({ title, subtitle }) {
  return (
    <section className="border-b border-espresso/10 bg-linen/60">
      <div className="container-x py-14 text-center md:py-20">
        <Reveal>
          <h1 className="h-page">{title}</h1>
          {subtitle && <p className="lead mx-auto mt-4 max-w-2xl">{subtitle}</p>}
        </Reveal>
      </div>
    </section>
  );
}
