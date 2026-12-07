import { useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import BookingForm from '../components/BookingForm';
import { POPULAR_ROUTES } from '../data/routes';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useBookingPrefill } from '../hooks/useBookingPrefill';

export default function RoutesPage() {
  useDocumentTitle('Popular Routes');
  const [searchParams] = useSearchParams();
  const { prefill, applyAndScroll } = useBookingPrefill({
    pickup: searchParams.get('from') || '',
    drop: searchParams.get('to') || '',
  });

  return (
    <div>
      <PageBanner
        badge="Intercity Corridors"
        title="Popular Routes"
        subtitle="Seamless one-way and round-trip cab transfers connecting Pune, Mumbai, Shirdi, Nashik, Goa, and major airports."
        breadcrumb="Routes"
      />

      <section className="bg-slate-50 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Routes List */}
            <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {POPULAR_ROUTES.map((route) => (
                <div
                  key={route.id}
                  className="flex flex-col justify-between rounded-2xl bg-white p-6 border border-slate-100 card-shadow"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal-900 text-amber-400">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-royal-800">
                        {route.distance} &bull; {route.duration}
                      </span>
                    </div>

                    <h2 className="mt-4 font-display text-xl font-bold text-royal-950">
                      {route.name}
                    </h2>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{route.shortDesc}</p>

                    <ul className="mt-4 space-y-1.5 text-xs text-slate-700">
                      {route.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => applyAndScroll({ pickup: route.from, drop: route.to })}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-extrabold text-royal-950 transition hover:bg-amber-300 cursor-pointer"
                  >
                    Book This Route
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Sticky Route Booking Form */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-24">
                <BookingForm defaultPickup={prefill.pickup} defaultDrop={prefill.drop} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
