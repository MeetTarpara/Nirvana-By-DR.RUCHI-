import { Link } from 'react-router-dom';
import { Calendar, Clock } from 'lucide-react';

export const formatDate = (d) =>
  new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export default function BlogCard({ post }) {
  return (
    <article className="card group flex h-full flex-col overflow-hidden">
      <Link to={`/blogs/${post.slug}`} className="block overflow-hidden" tabIndex={-1} aria-hidden="true">
        <img src={post.cover} alt="" loading="lazy" className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105" />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <span className="badge w-fit">{post.category}</span>
        <h3 className="mt-3 text-xl font-semibold leading-snug">
          <Link to={`/blogs/${post.slug}`} className="hover:text-sage-dark">{post.title}</Link>
        </h3>
        <p className="mt-2 flex-1 text-espresso/80">{post.excerpt}</p>
        <div className="mt-4 flex items-center gap-4 text-sm text-espresso/70">
          <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" aria-hidden="true" />{formatDate(post.date)}</span>
          <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" aria-hidden="true" />{post.readTime}</span>
        </div>
      </div>
    </article>
  );
}
