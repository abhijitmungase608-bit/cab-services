import { Award, CheckCircle2, ShieldCheck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import PaymentSection from '../components/PaymentSection';
import { SITE_CONFIG } from '../data/siteConfig';
import aboutChauffeurImg from '../assets/about-chauffeur.jpg';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const HIGHLIGHTS = [
  { label: 'Years of Experience', value: '15+' },
  { label: 'Dispatch Support', value: '24/7' },
  { label: 'GPS-Monitored Fleet', value: '100%' },
  { label: 'Major Airports Covered', value: '5+' },
];

export default function About() {
  useDocumentTitle('About Us');

  return (
    <div>
      <PageBanner
        badge={SITE_CONFIG.establishedYears}
        title="About Us – Your Trusted Travel Partner"
        subtitle="Safe, comfortable, and affordable chauffeur-driven cab services built on punctuality and customer care."
        breadcrumb="About Us"
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl shadow-2xl border border-slate-100">
                <img
                  src={aboutChauffeurImg}
                  alt="Royal Horizon uniformed chauffeur and white sedan"
                  className="h-80 w-full object-cover sm:h-[420px]"
                />
                <div className="absolute bottom-5 left-5 rounded-2xl bg-royal-900/95 px-5 py-3 text-white border border-amber-400">
                  <span className="flex items-center gap-2 font-display text-sm font-extrabold text-amber-400">
                    <Award className="h-5 w-5" />
                    {SITE_CONFIG.establishedYears}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-display text-3xl font-extrabold text-royal-950 sm:text-4xl">
                Driven by Safety, Punctuality &amp; Hospitality
              </h2>
              <p className="text-base leading-relaxed text-slate-700">
                We are committed to providing safe, comfortable and affordable cab services for all
                your travel needs. With a focus on customer satisfaction, we ensure a smooth and
                hassle-free journey.
              </p>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                From early-morning Mumbai Airport transfers and executive Hinjewadi commutes to
                multi-day Shirdi and Goa family holidays, every vehicle in our fleet undergoes strict
                pre-trip sanitization, GPS safety monitoring, and mechanical inspection.
              </p>

              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                <div className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-4 border border-slate-100">
                  <ShieldCheck className="h-5 w-5 text-royal-700 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-sm font-bold text-royal-950">
                      Verified Chauffeurs
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Background-checked drivers trained in corporate etiquette.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-4 border border-slate-100">
                  <Users className="h-5 w-5 text-royal-700 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-sm font-bold text-royal-950">
                      Transparent Quotes
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Upfront fare quotes shared via WhatsApp before departure.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-3 flex flex-wrap gap-3">
                <Link
                  to="/fleet"
                  className="rounded-xl bg-amber-400 px-6 py-3 text-sm font-extrabold text-royal-950 transition hover:bg-amber-300"
                >
                  Explore Our Fleet
                </Link>
                <Link
                  to="/contact"
                  className="rounded-xl border border-royal-200 bg-slate-50 px-6 py-3 text-sm font-bold text-royal-900 transition hover:bg-royal-900 hover:text-white"
                >
                  Contact Dispatch
                </Link>
              </div>
            </div>
          </div>

          {/* Service Highlights Strip */}
          <div className="mt-16 grid grid-cols-2 gap-4 rounded-3xl royal-gradient p-8 text-center text-white sm:grid-cols-4">
            {HIGHLIGHTS.map((stat) => (
              <div key={stat.label}>
                <span className="block font-display text-3xl font-extrabold text-amber-400 sm:text-4xl">
                  {stat.value}
                </span>
                <span className="mt-1 block text-xs font-semibold uppercase tracking-wider text-sky-200">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* Corporate Commitment */}
          <div className="mt-14 rounded-3xl border border-slate-100 bg-slate-50 p-6 sm:p-9">
            <h3 className="font-display text-2xl font-extrabold text-royal-950">
              Our Safety &amp; Hygiene Checklist
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 text-sm text-slate-700">
              {[
                'Pre-dispatch interior sanitization & cabin check',
                '24/7 live GPS tracking & emergency dispatch desk',
                'Mandatory chauffeur rest cycles on outstation trips',
                'Valid commercial permits, insurance & PUC compliance',
                'First-aid kit, bottled water & fire extinguisher onboard',
                'Dedicated corporate billing available on request',
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-600 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PaymentSection />
    </div>
  );
}
