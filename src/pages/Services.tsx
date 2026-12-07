import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import ServiceCard from '../components/ServiceCard';
import BookingForm from '../components/BookingForm';
import { SERVICES_LIST } from '../data/services';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useBookingPrefill } from '../hooks/useBookingPrefill';

export default function Services() {
  useDocumentTitle('Our Services');
  const { prefill, applyAndScroll } = useBookingPrefill();

  return (
    <div>
      <PageBanner
        badge="What We Offer"
        title="Our Cab Services"
        subtitle="Comprehensive corporate, airport, local city, and outstation cab packages crafted for punctual, stress-free travel."
        breadcrumb="Services"
      />

      <section className="py-14 sm:py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES_LIST.map((service, idx) => (
              <ServiceCard key={service.id} service={service} index={idx} />
            ))}
          </div>

          {/* Detailed Service Breakdown */}
          <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              {SERVICES_LIST.map((service) => (
                <div
                  key={service.id}
                  className="rounded-2xl bg-white p-6 sm:p-8 border border-slate-100 card-shadow"
                >
                  <h2 className="font-display text-2xl font-extrabold text-royal-950">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {service.longDesc}
                  </p>
                  <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {service.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-sm text-slate-700">
                        <CheckCircle2 className="h-4 w-4 text-royal-600 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap items-center gap-3 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() =>
                        applyAndScroll({
                          drop:
                            service.id === 'airport-transfers'
                              ? 'Mumbai Airport (BOM T1/T2)'
                              : service.id === 'local-city-rides'
                              ? 'Local City Tour (8 Hr / 80 Km)'
                              : service.id === 'hourly-rentals'
                              ? 'Hourly Rental Package'
                              : 'Goa',
                        })
                      }
                      className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-xs font-extrabold text-royal-950 transition hover:bg-amber-300 cursor-pointer"
                    >
                      Get a Quote
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    {service.linkTo !== '/services' && (
                      <Link
                        to={service.linkTo}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-royal-200 px-4 py-2.5 text-xs font-bold text-royal-800 transition hover:bg-royal-50"
                      >
                        View Page
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <BookingForm defaultPickup={prefill.pickup} defaultDrop={prefill.drop} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
