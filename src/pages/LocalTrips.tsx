import { ArrowRight, Building2, CheckCircle2, Clock } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import BookingForm from '../components/BookingForm';
import localTripsImg from '../assets/local-trips.jpg';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useBookingPrefill } from '../hooks/useBookingPrefill';

const LOCAL_PACKAGES = [
  {
    name: 'Half-Day Executive (4 Hr / 40 Km)',
    desc: 'Ideal for business meetings, airport errands, or clinic visits within city limits.',
    bestFor: 'Swift Dzire / Etios',
    recommendedCar: 'Swift Dzire',
  },
  {
    name: 'Full-Day City Tour (8 Hr / 80 Km)',
    desc: 'Flexible multi-stop sightseeing, corporate roadshows, or family shopping days.',
    bestFor: 'Swift Dzire / Innova Crysta',
    recommendedCar: 'Etios',
  },
  {
    name: 'Extended City Package (12 Hr / 120 Km)',
    desc: 'Full-day dedicated chauffeur standby for weddings, VIP guests, and events.',
    bestFor: 'Innova Crysta / Kia Carens',
    recommendedCar: 'Innova Crysta',
  },
];

export default function LocalTrips() {
  useDocumentTitle('Local City Trips');
  const { prefill, applyAndScroll } = useBookingPrefill({
    pickup: 'Pune City',
    drop: 'Local City Tour (8 Hr / 80 Km)',
  });

  return (
    <div>
      <PageBanner
        badge="Explore Your City"
        title="Local City Trips"
        subtitle="Comfortable, air-conditioned chauffeur-driven hourly rentals and point-to-point rides within your city."
        breadcrumb="Local Trips"
      />

      <section className="bg-slate-50 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-8">
              <div className="overflow-hidden rounded-3xl shadow-xl border border-slate-200">
                <img
                  src={localTripsImg}
                  alt="Modern Indian metropolitan city street for local cab service"
                  className="h-72 w-full object-cover sm:h-96"
                />
              </div>

              <div className="rounded-3xl bg-white p-6 sm:p-8 border border-slate-100 card-shadow space-y-6">
                <div className="flex items-center gap-3">
                  <Building2 className="h-6 w-6 text-royal-700" />
                  <h2 className="font-display text-2xl font-extrabold text-royal-950">
                    Flexible Local Hourly Packages
                  </h2>
                </div>

                <div className="space-y-4">
                  {LOCAL_PACKAGES.map((pkg) => (
                    <div
                      key={pkg.name}
                      className="rounded-2xl border border-slate-100 bg-slate-50 p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-lg font-bold text-royal-950 flex items-center gap-2">
                          <Clock className="h-4 w-4 text-royal-600" />
                          {pkg.name}
                        </h3>
                        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                          {pkg.bestFor}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-slate-600">{pkg.desc}</p>
                      <button
                        type="button"
                        onClick={() =>
                          applyAndScroll({
                            drop: pkg.name,
                            car: pkg.recommendedCar,
                          })
                        }
                        className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 text-xs font-extrabold text-royal-950 transition hover:bg-amber-300 cursor-pointer"
                      >
                        Book This Package
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                <ul className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2 text-sm text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    Multiple stops with zero waiting stress
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    Experienced city-route chauffeurs
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-24">
                <BookingForm
                  defaultPickup={prefill.pickup}
                  defaultDrop={prefill.drop}
                  defaultCar={prefill.car}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
