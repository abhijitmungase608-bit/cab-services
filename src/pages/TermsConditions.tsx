import PageBanner from '../components/PageBanner';
import { SITE_CONFIG } from '../data/siteConfig';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function TermsConditions() {
  useDocumentTitle('Terms & Conditions');
  return (
    <div>
      <PageBanner
        badge="Service Guidelines"
        title="Terms & Conditions"
        subtitle="Standard booking enquiry, cancellation, toll, and travel policies for Royal Horizon Cabs."
        breadcrumb="Terms & Conditions"
      />

      <section className="bg-slate-50 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white p-6 sm:p-10 border border-slate-100 card-shadow space-y-6 text-sm leading-relaxed text-slate-700 sm:text-base">
            <p className="text-xs font-bold uppercase tracking-wider text-royal-600">
              Effective Date: December 2026
            </p>

            <div>
              <h2 className="font-display text-xl font-bold text-royal-950">
                1. Booking Enquiries &amp; Confirmation
              </h2>
              <p className="mt-2">
                Submitting a form on this website initiates a fare and availability enquiry via
                WhatsApp or email. A reservation is considered confirmed only once our dispatch
                desk explicitly confirms vehicle availability and shares trip confirmation details.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-royal-950">
                2. Fares, Tolls, Parking &amp; State Permits
              </h2>
              <p className="mt-2">
                Indicative per-kilometer figures shown on vehicle pages are reference estimates.
                Final quoted fares clearly specify base kilometers, driver allowance (if applicable
                for outstation night halts), highway tolls, airport parking fees, and interstate
                permits.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-royal-950">
                3. Luggage &amp; Passenger Capacity
              </h2>
              <p className="mt-2">
                For passenger comfort and highway safety compliance, total travelers and luggage
                must remain within the rated seating and boot capacity of the selected vehicle
                (e.g., 4 passengers for Swift Dzire, up to 7 for Innova Crysta or Kia Carens).
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-royal-950">
                4. Cancellations &amp; Schedule Changes
              </h2>
              <p className="mt-2">
                Schedule modifications or cancellations should be communicated at least 6 hours
                prior to scheduled pickup time via WhatsApp or phone at{' '}
                <a href={SITE_CONFIG.phoneHref} className="font-semibold text-royal-700 underline">
                  {SITE_CONFIG.phoneDisplay}
                </a>
                .
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-royal-950">
                5. Passenger Conduct &amp; Safety
              </h2>
              <p className="mt-2">
                Smoking inside vehicles is strictly prohibited. Seatbelts must be worn in accordance
                with Indian traffic regulations. {SITE_CONFIG.brandName} reserves the right to
                ensure safe driving speeds and mandatory driver rest breaks on long journeys.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
