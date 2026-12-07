import { Link } from 'react-router-dom';
import Seo from '../components/Seo';

export default function NotFound() {
  return (
    <section className="section">
      <Seo title="Page not found" />
      <div className="container-x max-w-xl text-center">
        <p className="font-display text-7xl font-medium text-terracotta-dark">404</p>
        <h1 className="h-section mt-4">We could not find that page</h1>
        <p className="lead mt-3">The link may be broken or the page may have moved.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link to="/" className="btn btn-primary">Go to Home</Link>
          <Link to="/contact" className="btn btn-outline">Book Appointment</Link>
        </div>
      </div>
    </section>
  );
}
