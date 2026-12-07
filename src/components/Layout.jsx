import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import FloatingButtons from './FloatingButtons';
import BookingModal from './BookingModal';
import { ClinicJsonLd } from './Seo';
import { BookingProvider } from '../hooks/useBooking';

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); }, [pathname]);
  return (
    <BookingProvider>
      <ClinicJsonLd />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
      <FloatingButtons />
      <BookingModal />
    </BookingProvider>
  );
}
