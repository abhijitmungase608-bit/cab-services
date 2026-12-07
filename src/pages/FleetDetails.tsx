import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  Fuel,
  Settings2,
  Snowflake,
  Users,
} from 'lucide-react';
import PageBanner from '../components/PageBanner';
import BookingForm from '../components/BookingForm';
import FleetCard from '../components/FleetCard';
import { FLEET_VEHICLES } from '../data/fleet';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function FleetDetails() {
  const { id } = useParams<{ id: string }>();
  const vehicle = FLEET_VEHICLES.find((v) => v.id === id || v.slug === id);

  useDocumentTitle(vehicle ? vehicle.name : 'Vehicle Not Found');

  if (!vehicle) {
    return (
      <div>
        <PageBanner
          badge="Fleet Directory"
          title="Vehicle Not Found"
          subtitle="The requested cab model could not be found. Browse our complete fleet below."
          breadcrumb="Vehicle Not Found"
        />
        <section className="bg-slate-50 py-16 text-center">
          <div className="mx-auto max-w-xl px-4 space-y-5">
            <p className="text-slate-600">
              Please select one of our available sedans or MPVs from the fleet directory.
            </p>
            <Link
              to="/fleet"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-extrabold text-royal-950 transition hover:bg-amber-300"
            >
              <ArrowLeft className="h-4 w-4" />
              View All Vehicles
            </Link>
          </div>
        </section>
      </div>
    );
  }

  const otherVehicles = FLEET_VEHICLES.filter((v) => v.id !== vehicle.id);

  return (
    <div>
      <PageBanner
        badge={`${vehicle.category} Category`}
        title={vehicle.name}
        subtitle={vehicle.shortDesc}
        breadcrumb={vehicle.name}
      />

      <section className="bg-slate-50 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/fleet"
            className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-royal-700 hover:text-royal-950"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Fleet Vehicles
          </Link>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Specs & Details */}
            <div className="lg:col-span-7 space-y-8">
              <div className="overflow-hidden rounded-3xl bg-white border border-slate-100 p-6 sm:p-10 card-shadow flex items-center justify-center">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="max-h-80 w-full object-contain"
                />
              </div>

              <div className="rounded-3xl bg-white border border-slate-100 p-6 sm:p-8 card-shadow space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-royal-600">
                      {vehicle.category} Class
                    </span>
                    <h2 className="font-display text-2xl font-extrabold text-royal-950">
                      {vehicle.name} Overview
                    </h2>
                  </div>
                  <div className="rounded-xl bg-amber-100 px-4 py-2 text-sm font-extrabold text-amber-900">
                    {vehicle.fareNote}
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                  {vehicle.description}
                </p>

                {/* Key Spec Grid */}
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100">
                    <Users className="h-5 w-5 text-royal-600" />
                    <span className="mt-2 block text-[11px] font-bold uppercase text-slate-500">
                      Seating
                    </span>
                    <span className="font-display text-sm font-bold text-royal-950">
                      {vehicle.seatsLabel}
                    </span>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100">
                    <Briefcase className="h-5 w-5 text-royal-600" />
                    <span className="mt-2 block text-[11px] font-bold uppercase text-slate-500">
                      Luggage
                    </span>
                    <span className="font-display text-sm font-bold text-royal-950">
                      {vehicle.luggage}
                    </span>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100">
                    <Snowflake className="h-5 w-5 text-royal-600" />
                    <span className="mt-2 block text-[11px] font-bold uppercase text-slate-500">
                      Climate
                    </span>
                    <span className="font-display text-sm font-bold text-royal-950">
                      {vehicle.acType}
                    </span>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100">
                    <Fuel className="h-5 w-5 text-royal-600" />
                    <span className="mt-2 block text-[11px] font-bold uppercase text-slate-500">
                      Fuel Type
                    </span>
                    <span className="font-display text-sm font-bold text-royal-950">
                      {vehicle.fuelType}
                    </span>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100">
                    <Settings2 className="h-5 w-5 text-royal-600" />
                    <span className="mt-2 block text-[11px] font-bold uppercase text-slate-500">
                      Transmission
                    </span>
                    <span className="font-display text-sm font-bold text-royal-950">
                      {vehicle.transmission}
                    </span>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100">
                    <CheckCircle2 className="h-5 w-5 text-royal-600" />
                    <span className="mt-2 block text-[11px] font-bold uppercase text-slate-500">
                      Packages
                    </span>
                    <span className="font-display text-sm font-bold text-royal-950">
                      {vehicle.bookingTerms}
                    </span>
                  </div>
                </div>

                {/* Features & Ideal For */}
                <div className="grid grid-cols-1 gap-6 pt-2 sm:grid-cols-2">
                  <div>
                    <h3 className="font-display text-base font-bold text-royal-950 mb-3">
                      Included Amenities
                    </h3>
                    <ul className="space-y-2.5 text-sm text-slate-700">
                      {vehicle.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-display text-base font-bold text-royal-950 mb-3">
                      Ideal For
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {vehicle.idealFor.map((use) => (
                        <span
                          key={use}
                          className="rounded-xl bg-royal-50 border border-royal-100 px-3.5 py-2 text-xs font-bold text-royal-800"
                        >
                          {use}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Pre-filled Booking Card */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-24">
                <BookingForm defaultCar={vehicle.name} />
              </div>
            </div>
          </div>

          {/* Other Vehicles */}
          <div className="mt-20">
            <h2 className="mb-8 font-display text-2xl font-extrabold text-royal-950 sm:text-3xl">
              Explore Other Fleet Options
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {otherVehicles.map((v, idx) => (
                <FleetCard key={v.id} vehicle={v} index={idx} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
