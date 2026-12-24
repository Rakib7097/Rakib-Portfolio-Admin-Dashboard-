import { createContext, useCallback, useContext, useRef } from 'react';

// Every "Start a Project" / "Contact Me" button on the page (the original
// site's [data-book] buttons) opens the one contact modal. The modal itself
// (src/components/Contact/ContactModal.jsx) registers its open function
// here; sections just call openBooking(optionalPlanName).
const BookingContext = createContext({ openBooking: () => {} });

export function BookingProvider({ children }) {
  const openerRef = useRef(null);
  const registerOpener = useCallback((fn) => { openerRef.current = fn; }, []);
  const openBooking = useCallback((plan) => {
    if (openerRef.current) openerRef.current(plan);
  }, []);
  return (
    <BookingContext.Provider value={{ openBooking, registerOpener }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  return useContext(BookingContext);
}
