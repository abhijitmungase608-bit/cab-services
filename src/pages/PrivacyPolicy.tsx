import PageBanner from '../components/PageBanner';
import { SITE_CONFIG } from '../data/siteConfig';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function PrivacyPolicy() {
  useDocumentTitle('Privacy Policy');
  return (
    <div>
      <PageBanner
        badge="Legal Information"
        title="Privacy Policy"
        subtitle="How Royal Horizon Cabs collects, uses, and safeguards your trip enquiry details."
        breadcrumb="Privacy Policy"
      />

      <section className="bg-slate-50 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white p-6 sm:p-10 border border-slate-100 card-shadow space-y-6 text-sm leading-relaxed text-slate-700 sm:text-base">
            <p className="text-xs font-bold uppercase tracking-wider text-royal-600">
              Last Updated: December 2026
            </p>

            <div>
              <h2 className="font-display text-xl font-bold text-royal-950">
                1. Information We Collect
              </h2>
              <p className="mt-2">
                When you submit a cab booking enquiry or contact message through {SITE_CONFIG.brandName},
                you voluntarily provide details such as your pickup location, drop destination,
                travel date and time, passenger count, name, phone number, or email address so our
                dispatch desk can respond with a fare quote.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-royal-950">
                2. How We Use Your Information
              </h2>
              <p className="mt-2">
                Your enquiry details are used solely to coordinate trip quotes, verify vehicle
                availability, share chauffeur and vehicle details upon confirmation, and provide
                customer support. We never sell or rent your personal contact information to third
                parties.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-royal-950">
                3. WhatsApp &amp; Third-Party Communication
              </h2>
              <p className="mt-2">
                Booking enquiries initiated via the “Send Enquiry on WhatsApp” button open WhatsApp
                with your pre-filled trip summary. Any messages sent on WhatsApp are subject to
                WhatsApp’s own privacy policies and security protections.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-royal-950">
                4. Payment Security
              </h2>
              <p className="mt-2">
                This website does not process credit cards or store banking credentials online.
                Displayed UPI details are provided solely for voluntary direct settlement after a
                fare quote is agreed upon with our dispatch desk.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-royal-950">5. Contact Us</h2>
              <p className="mt-2">
                For any privacy-related questions or requests to update/remove enquiry records,
                please write to{' '}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="font-semibold text-royal-700 underline"
                >
                  {SITE_CONFIG.email}
                </a>{' '}
                or call {SITE_CONFIG.phoneDisplay}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
