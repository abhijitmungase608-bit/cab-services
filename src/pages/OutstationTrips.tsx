import { ArrowRight, CheckCircle2, MapPin, Mountain } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import BookingForm from '../components/BookingForm';
import outstationTripsImg from '../assets/outstation-trips.jpg';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useBookingPrefill } from '../hooks/useBookingPrefill';

const GETAWAYS = [
  {
    name: 'Lonavala & Khandala',
    dropValue: 'Lonavala / Khandala',
    dist: '65 km from Pune',
    time: '1.5 hrs',
  },
  {
    name: 'Mahabaleshwar & Panchgani',
    dropValue: 'Mahabaleshwar',
    dist: '120 km from Pune',
    time: '3 hrs',
  },
  {
    name: 'Shirdi & Shani Shingnapur',
    dropValue: 'Shirdi',
    dist: '190 km from Pune',
    time: '4 hrs',
  },
  {
    name: 'Goa Beaches & Resorts',
    dropValue: 'Goa',
    dist: '450 km from Pune',
    time: '9 hrs',
  },
];

export default function OutstationTrips() {
  useDocumentTitle('Outstation Trips');
  const { prefill, applyAndScroll } = useBookingPrefill({
    pickup: 'Pune City',
    drop: 'Goa',
  });

  return (
    <div>
      <PageBanner
        badge="Discover New Places"
        title="Outstation Trips"
        subtitle="One-way drops, weekend hill-station escapes, pilgrimage tours, and multi-day highway journeys across Maharashtra & Goa."
        breadcrumb="Outstation Trips"
      />

      <section className="bg-slate-50 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-8">
              <div className="overflow-hidden rounded-3xl shadow-xl border border-slate-200">
                <img
                  src={outstationTripsImg}
                  alt="Scenic winding Western Ghats mountain highway for outstation travel"
                  className="h-72 w-full object-cover sm:h-96"
                />
              </div>

              <div className="rounded-3xl bg-white p-6 sm:p-8 border border-slate-100 card-shadow space-y-6">
                <div className="flex items-center gap-3">
                  <Mountain className="h-6 w-6 text-royal-700" />
                  <h2 className="font-display text-2xl font-extrabold text-royal-950">
                    Popular Outstation Destinations
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {GETAWAYS.map((dest) => (
                    <div
                      key={dest.name}
                      className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-slate-50 p-4"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-royal-600 shrink-0" />
                          <h3 className="font-display text-base font-bold text-royal-950">
                            {dest.name}
                          </h3>
                        </div>
                        <p className="mt-1.5 text-xs text-slate-600">
                          {dest.dist} &bull; Approx. {dest.time}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => applyAndScroll({ drop: dest.dropValue })}
                        className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-xl bg-royal-900 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-amber-400 hover:text-royal-950 cursor-pointer"
                      >
                        Book This Trip
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                <ul className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2 text-sm text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    Highway-experienced ghat chauffeurs
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    Transparent per-km &amp; toll breakdown
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    One-way &amp; multi-day round trips
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    24/7 highway dispatch assistance
                  </li>
                </ul>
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
