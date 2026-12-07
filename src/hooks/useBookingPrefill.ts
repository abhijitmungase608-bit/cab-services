import { useCallback, useState } from 'react';

interface BookingPrefill {
  pickup: string;
  drop: string;
  car: string;
}

export function useBookingPrefill(initial?: Partial<BookingPrefill>) {
  const [prefill, setPrefill] = useState<BookingPrefill>({
    pickup: initial?.pickup ?? '',
    drop: initial?.drop ?? '',
    car: initial?.car ?? '',
  });

  const scrollToForm = useCallback(() => {
    const el = document.getElementById('booking-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, []);

  const applyAndScroll = useCallback(
    (next: Partial<BookingPrefill>) => {
      setPrefill((prev) => ({
        pickup: next.pickup ?? prev.pickup,
        drop: next.drop ?? prev.drop,
        car: next.car ?? prev.car,
      }));
      setTimeout(scrollToForm, 50);
    },
    [scrollToForm]
  );

  return { prefill, applyAndScroll, scrollToForm };
}
