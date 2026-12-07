// DISABLED SECTION. Enable with `features.showSuccessStories: true` in data/siteConfig.js
// and add real, patient-consented cases to `stories` below. Avoid cure claims.
// Home.jsx already renders it when the flag is true.
import { useState } from 'react';
import Reveal from '../Reveal';

const stories = [
  // { id: 1, title: 'Case title', before: '/path/before.jpg', after: '/path/after.jpg', note: 'Short description' },
];

export default function SuccessStories() {
  const [i, setI] = useState(0);
  if (!stories.length) return null;
  const s = stories[i];
  return (
    <section className="section section-linen">
      <div className="container-x text-center">
        <Reveal>
          <h2 className="h-section">Success Stories</h2>
          <div className="card mx-auto mt-8 max-w-3xl bg-white p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <figure><img src={s.before} alt={`${s.title} before`} className="rounded-xl" /><figcaption className="mt-1 text-sm">Before</figcaption></figure>
              <figure><img src={s.after} alt={`${s.title} after`} className="rounded-xl" /><figcaption className="mt-1 text-sm">After</figcaption></figure>
            </div>
            <p className="mt-4">{s.note}</p>
            <div className="mt-4 flex justify-center gap-3">
              <button className="btn btn-outline" onClick={() => setI((i - 1 + stories.length) % stories.length)}>Previous</button>
              <button className="btn btn-outline" onClick={() => setI((i + 1) % stories.length)}>Next</button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
