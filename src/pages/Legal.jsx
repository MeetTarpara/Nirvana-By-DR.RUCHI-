import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import { legalPages } from '../data/legal';
import { Link } from 'react-router-dom';
import NotFound from './NotFound';

// "Last updated" is dynamic (current date). Pin a fixed date here if preferred.
const lastUpdated = () => new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export default function Legal({ page }) {
  const doc = legalPages[page];
  if (!doc) return <NotFound />;
  return (
    <>
      <Seo title={doc.title} path={`/${page}`} description={doc.description} />
      <PageHeader title={doc.title} subtitle={`Last updated: ${lastUpdated()}`} />
      <section className="section">
        <div className="container-x max-w-3xl">
          <p className="text-lg leading-relaxed text-espresso/90">{doc.intro}</p>
          {doc.sections.map((s) => (
            <div key={s.heading} className="mt-9">
              <h2 className="text-2xl font-semibold">{s.heading}</h2>
              {s.paragraphs?.map((p) => <p key={p} className="mt-3 leading-relaxed text-espresso/85">{p}</p>)}
              {s.list && <ul className="mt-3 list-disc space-y-2 pl-6 text-espresso/85">{s.list.map((li) => <li key={li}>{li}</li>)}</ul>}
            </div>
          ))}
          <p className="mt-12 border-t border-espresso/10 pt-6">Questions? <Link to="/contact" className="link">Contact us</Link>.</p>
        </div>
      </section>
    </>
  );
}
