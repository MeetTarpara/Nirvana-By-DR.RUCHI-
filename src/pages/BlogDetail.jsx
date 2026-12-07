import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Link2, Check, Facebook, Twitter, MessageCircle } from 'lucide-react';
import Seo from '../components/Seo';
import BlogCard, { formatDate } from '../components/BlogCard';
import CtaBand from '../components/CtaBand';
import NotFound from './NotFound';
import { blogs } from '../data/blogs';
import { siteConfig } from '../data/siteConfig';

export default function BlogDetail() {
  const { slug } = useParams();
  const [copied, setCopied] = useState(false);
  const post = blogs.find((b) => b.slug === slug);
  if (!post) return <NotFound />;

  const url = `${siteConfig.siteUrl}/blogs/${post.slug}`;
  const enc = encodeURIComponent;
  const related = [...blogs.filter((b) => b.slug !== slug && b.category === post.category), ...blogs.filter((b) => b.slug !== slug && b.category !== post.category)].slice(0, 3);
  const share = [
    { label: 'WhatsApp', href: `https://wa.me/?text=${enc(`${post.title} ${url}`)}`, Icon: MessageCircle },
    { label: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`, Icon: Facebook },
    { label: 'X (Twitter)', href: `https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(post.title)}`, Icon: Twitter },
  ];
  const copy = async () => {
    try { await navigator.clipboard.writeText(window.location.href); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* ignore */ }
  };

  return (
    <>
      <Seo title={post.title} path={`/blogs/${post.slug}`} description={post.excerpt} type="article" />
      <article className="section">
        <div className="container-x max-w-3xl">
          <Link to="/blogs" className="link inline-flex items-center gap-1.5"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> All posts</Link>
          <span className="badge ml-3">{post.category}</span>
          <h1 className="h-page mt-5">{post.title}</h1>
          <div className="mt-4 flex flex-wrap gap-5 text-sm text-espresso/75">
            <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" aria-hidden="true" />{formatDate(post.date)}</span>
            <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" aria-hidden="true" />{post.readTime}</span>
            <span>By {siteConfig.doctorName}</span>
          </div>
          <img src={post.cover} alt="" className="mt-8 aspect-[16/9] w-full rounded-3xl border border-espresso/10 object-cover" />
          <div className="mt-8 space-y-5 text-lg leading-[1.8] text-espresso/90">
            {post.body.map((p) => <p key={p}>{p}</p>)}
          </div>
          <p className="mt-8 rounded-xl border border-espresso/10 bg-linen p-4 text-sm text-espresso/80">This article is for general information and is not a substitute for professional medical advice. See our <Link to="/disclaimer" className="link">Disclaimer</Link>.</p>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-espresso/10 pt-6">
            <span className="font-semibold">Share:</span>
            {share.map(({ label, href, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${label}`} className="flex h-10 w-10 items-center justify-center rounded-full border border-espresso/15 bg-white hover:bg-linen"><Icon className="h-5 w-5" aria-hidden="true" /></a>
            ))}
            <button type="button" onClick={copy} className="flex h-10 items-center gap-2 rounded-full border border-espresso/15 bg-white px-4 text-sm font-semibold hover:bg-linen">
              {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Link2 className="h-4 w-4" aria-hidden="true" />}{copied ? 'Link copied' : 'Copy link'}
            </button>
          </div>
        </div>
      </article>

      <section className="section section-linen" aria-labelledby="related-h">
        <div className="container-x">
          <h2 id="related-h" className="h-section mb-8 text-center">Related posts</h2>
          <div className="grid gap-6 md:grid-cols-3">{related.map((p) => <BlogCard key={p.slug} post={p} />)}</div>
        </div>
      </section>
      <CtaBand title="Have a health concern?" text="Book a consultation with Dr. Ruchi to discuss your needs in detail." />
    </>
  );
}
