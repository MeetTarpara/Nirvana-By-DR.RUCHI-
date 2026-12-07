import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import BlogCard from '../components/BlogCard';
import { blogs, BLOGS_INITIAL_COUNT, BLOGS_LOAD_MORE_STEP } from '../data/blogs';

export default function Blogs() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [count, setCount] = useState(BLOGS_INITIAL_COUNT);

  const categories = useMemo(() => ['All', ...new Set(blogs.map((b) => b.category))], []);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...blogs]
      .sort((a, b) => b.date.localeCompare(a.date))
      .filter((b) => (category === 'All' || b.category === category) && (!q || b.title.toLowerCase().includes(q)));
  }, [query, category]);
  const visible = filtered.slice(0, count);

  return (
    <>
      <Seo title="Health & Wellness Blog" path="/blogs" description="Practical wellness and homeopathy-awareness articles from Dr. Ruchi Patel, Rajkot." />
      <PageHeader title="Health & Wellness Blog" subtitle="Evidence-based insights and practical advice for your health journey" />
      <section className="section">
        <div className="container-x">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative md:w-80">
              <label htmlFor="blog-search" className="sr-only">Search blog posts by title</label>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-espresso/60" aria-hidden="true" />
              <input id="blog-search" type="search" value={query} onChange={(e) => { setQuery(e.target.value); setCount(BLOGS_INITIAL_COUNT); }} placeholder="Search by title" className="input !pl-12" />
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              {categories.map((c) => (
                <button key={c} type="button" aria-pressed={category === c} onClick={() => { setCategory(c); setCount(BLOGS_INITIAL_COUNT); }} className={`rounded-full border px-4 py-2 text-sm font-semibold ${category === c ? 'border-sage bg-sage text-white' : 'border-espresso/20 bg-white hover:bg-linen'}`}>{c}</button>
              ))}
            </div>
          </div>

          {visible.length === 0 ? (
            <div className="card mx-auto max-w-xl p-10 text-center">
              <h2 className="text-2xl font-semibold">No Blog Posts Found</h2>
              <p className="mt-2 text-espresso/80">Please check back soon.</p>
            </div>
          ) : (
            <>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{visible.map((p) => <BlogCard key={p.slug} post={p} />)}</div>
              {filtered.length > count && (
                <div className="mt-10 text-center"><button type="button" className="btn btn-outline" onClick={() => setCount((c) => c + BLOGS_LOAD_MORE_STEP)}>Load More</button></div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
