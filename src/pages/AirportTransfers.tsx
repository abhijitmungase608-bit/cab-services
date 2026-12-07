import { ArrowRight, CheckCircle2, Clock, Plane, ShieldCheck } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import BookingForm from '../components/BookingForm';
import { AIRPORT_LIST } from '../data/services';
import airportImg from '../assets/airport-transfer.jpg';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useBookingPrefill } from '../hooks/useBookingPrefill';

export default function AirportTransfers() {
  useDocumentTitle('Airport Transfers');
  const { prefill, applyAndScroll } = useBookingPrefill({
    pickup: 'Pune City',
    drop: 'Mumbai Airport (BOM T1/T2)',
  });

  return (
    <div>
      <PageBanner
        badge="Flight-Tracked Pickups"
        title="Airport Transfers"
        subtitle="On-time pickup and drop across Pune, Mumbai, Goa, Nashik, and Shirdi airports with clean luggage-ready vehicles."
        breadcrumb="Airport Transfers"
      />

      <section className="bg-slate-50 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-8">
              <div className="overflow-hidden rounded-3xl shadow-xl border border-slate-200">
                <img
                  src={airportImg}
                  alt="Airport terminal with airplane and white executive sedan"
                  className="h-72 w-full object-cover sm:h-96"
                />
              </div>

              <div className="rounded-3xl bg-white p-6 sm:p-8 border border-slate-100 card-shadow space-y-6">
                <h2 className="font-display text-2xl font-extrabold text-royal-950 sm:text-3xl">
                  Covered Airports &amp; Terminal Hubs
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {AIRPORT_LIST.map((airport) => (
                    <div
                      key={airport.code}
                      className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-slate-50 p-4"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <Plane className="h-5 w-5 text-royal-700" />
                            <h3 className="font-display text-base font-bold text-royal-950">
                              {airport.name}
                            </h3>
                          </div>
                          <span className="rounded-lg bg-amber-100 px-2.5 py-0.5 text-xs font-extrabold text-amber-900">
                            {airport.code}
                          </span>
                        </div>
                        <p className="mt-2 text-xs font-semibold text-royal-700">{airport.city}</p>
                        <p className="mt-1 text-xs text-slate-600">{airport.driveNote}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => applyAndScroll({ drop: airport.bookingLabel })}
                        className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-xl bg-royal-900 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-amber-400 hover:text-royal-950 cursor-pointer"
                      >
                        Book {airport.name}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-4 border-t border-slate-100 pt-6 sm:grid-cols-3">
                  <div className="flex items-center gap-2.5 text-xs font-bold text-slate-700">
                    <Clock className="h-5 w-5 text-royal-600 shrink-0" />
                    24/7 Dispatch Support
                  </div>
                  <div className="flex items-center gap-2.5 text-xs font-bold text-slate-700">
                    <ShieldCheck className="h-5 w-5 text-royal-600 shrink-0" />
                    Live Flight Tracking
                  </div>
                  <div className="flex items-center gap-2.5 text-xs font-bold text-slate-700">
                    <CheckCircle2 className="h-5 w-5 text-royal-600 shrink-0" />
                    Direct Expressway Transit
                  </div>
                </div>
              </div>
            </div>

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
