import { Star } from 'lucide-react';

export default function Stars({ rating = 5 }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} aria-hidden="true" className={`h-4 w-4 ${i <= rating ? 'fill-terracotta text-terracotta-dark' : 'text-espresso/25'}`} />
      ))}
    </div>
  );
}
