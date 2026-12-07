import { useState } from 'react';
import PageBanner from '../components/PageBanner';
import FleetCard from '../components/FleetCard';
import BookingForm from '../components/BookingForm';
import { FLEET_VEHICLES } from '../data/fleet';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

type FilterType = 'All' | 'Economy' | 'Family' | 'Premium';

export default function Fleet() {
  useDocumentTitle('Our Fleet');
  const [filter, setFilter] = useState<FilterType>('All');

  const filteredVehicles =
    filter === 'All'
      ? FLEET_VEHICLES
      : FLEET_VEHICLES.filter((v) => v.category === filter);

  return (
    <div>
      <PageBanner
        badge="Executive Vehicles"
        title="Our Fleet"
        subtitle="Sanitized, GPS-tracked, air-conditioned sedans and 7-seater MPVs maintained to corporate hospitality standards."
        breadcrumb="Our Fleet"
      />

      <section className="py-14 sm:py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {(['All', 'Economy', 'Family', 'Premium'] as FilterType[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`rounded-xl px-5 py-2.5 text-sm font-bold transition cursor-pointer ${
                    filter === cat
                      ? 'bg-royal-900 text-amber-400 shadow-md'
                      : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <p className="text-xs font-semibold text-slate-500">
              Showing {filteredVehicles.length} of {FLEET_VEHICLES.length} vehicles
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredVehicles.map((vehicle, index) => (
              <FleetCard key={vehicle.id} vehicle={vehicle} index={index} />
            ))}
          </div>

          {/* Quick Fleet Enquiry */}
          <div className="mt-16 grid grid-cols-1 items-center gap-10 rounded-3xl royal-gradient p-6 sm:p-10 text-white lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                Reserve Your Ride
              </span>
              <h2 className="font-display text-3xl font-extrabold">
                Need a Vehicle for Today or This Weekend?
              </h2>
              <p className="text-sm leading-relaxed text-sky-100 sm:text-base">
                Send your pickup, drop, and preferred vehicle model directly to our dispatch team on
                WhatsApp for an exact fare quote.
              </p>
            </div>
            <div className="lg:col-span-6">
              <BookingForm compact />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
