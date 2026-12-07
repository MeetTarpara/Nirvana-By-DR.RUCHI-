import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const BookingContext = createContext({ open: false, openBooking: () => {}, closeBooking: () => {} });

export function BookingProvider({ children }) {
  const [open, setOpen] = useState(false);
  const openBooking = useCallback(() => setOpen(true), []);
  const closeBooking = useCallback(() => setOpen(false), []);
  const value = useMemo(() => ({ open, openBooking, closeBooking }), [open, openBooking, closeBooking]);
  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export const useBooking = () => useContext(BookingContext);
