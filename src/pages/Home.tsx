import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import Hero from '../components/Hero';
import FleetCard from '../components/FleetCard';
import ServiceCard from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';
import PaymentSection from '../components/PaymentSection';
import ContactSection from '../components/ContactSection';
import { FLEET_VEHICLES } from '../data/fleet';
import {
  AIRPORT_LIST,
  SERVICES_LIST,
  TESTIMONIALS,
  TRUST_FEATURES,
} from '../data/services';
import { POPULAR_ROUTES } from '../data/routes';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import airportImg from '../assets/airport-transfer.jpg';
import localTripsImg from '../assets/local-trips.jpg';
import outstationTripsImg from '../assets/outstation-trips.jpg';
import aboutChauffeurImg from '../assets/about-chauffeur.jpg';

const trustIconMap = {
  Clock,
  ShieldCheck,
  Award,
  MapPin: Globe,
};

const ROUTE_TAGS: Record<string, string> = {
  'pune-mumbai': 'Popular Route',
  'pune-shirdi': 'Pilgrimage',
  'pune-nashik': 'Weekend Trip',
  'mumbai-pune': 'City Route',
  'pune-goa': 'Beach Getaway',
  'pune-airport': 'Airport Transfer',
};

export default function Home() {
  useDocumentTitle();
  const [searchParams] = useSearchParams();
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const paramFrom = searchParams.get('from') || '';
  const paramTo = searchParams.get('to') || '';
  const paramCar = searchParams.get('car') || '';

  const nextTestimonial = () => {
    setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const visibleTestimonials = [
    { item: TESTIMONIALS[testimonialIdx % TESTIMONIALS.length], variant: testimonialIdx % 3 },
    {
      item: TESTIMONIALS[(testimonialIdx + 1) % TESTIMONIALS.length],
      variant: (testimonialIdx + 1) % 3,
    },
    {
      item: TESTIMONIALS[(testimonialIdx + 2) % TESTIMONIALS.length],
      variant: (testimonialIdx + 2) % 3,
    },
  ];

  return (
    <div className="bg-white">
      {/* 1. Hero + Booking Form + Curved White Wave */}
      <Hero defaultPickup={paramFrom} defaultDrop={paramTo} defaultCar={paramCar} />

      {/* Trust Features Strip directly on white below wave matching reference */}
      <section className="bg-white py-5 border-b border-slate-100">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            {TRUST_FEATURES.map((item, idx) => {
              const Icon = trustIconMap[item.iconName];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="flex items-center justify-center gap-3 py-1"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-400 text-royal-950 shadow-sm">
                    <Icon className="h-5 w-5 stroke-[2.3]" />
                  </div>
                  <span className="font-display text-xs sm:text-sm font-extrabold text-royal-950 leading-tight">
                    {item.title}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Our Fleet Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-sky-50/70 via-white to-sky-50/50 py-16 sm:py-20">
        {/* Subtle Skyline Watermark matching reference */}
        <div className="pointer-events-none absolute inset-x-0 top-6 opacity-[0.06]">
          <svg viewBox="0 0 1200 120" className="h-24 w-full fill-royal-900" preserveAspectRatio="none">
            <path d="M0,120 L0,85 L40,85 L40,60 L75,60 L75,90 L120,90 L120,40 L165,40 L165,88 L220,88 L220,55 L265,55 L265,92 L320,92 L320,25 L370,25 L370,82 L430,82 L430,50 L485,50 L485,90 L550,90 L550,35 L605,35 L605,85 L670,85 L670,58 L720,58 L720,94 L780,94 L780,42 L835,42 L835,88 L900,88 L900,52 L960,52 L960,92 L1030,92 L1030,38 L1085,38 L1085,84 L1145,84 L1145,62 L1200,62 L1200,120 Z" />
          </svg>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="font-display text-3xl font-extrabold text-royal-950 sm:text-4xl">
              Our Fleet
            </h2>
            <p className="mt-2 text-sm font-medium text-slate-600 sm:text-base">
              Premium Cars for a Comfortable Ride
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {FLEET_VEHICLES.map((vehicle, index) => (
              <FleetCard key={vehicle.id} vehicle={vehicle} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Our Services Section */}
      <section className="relative overflow-hidden py-16 sm:py-20 bg-sky-50">
        {/* Soft Scenic Mountain Road Backdrop on right matching reference */}
        <div className="pointer-events-none absolute inset-0">
          <img
            src={outstationTripsImg}
            alt=""
            className="h-full w-full object-cover object-right opacity-25"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-sky-50 via-sky-50/85 to-sky-100/50" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="font-display text-3xl font-extrabold text-royal-950 sm:text-4xl">
              Our Services
            </h2>
            <p className="mt-2 text-sm font-medium text-slate-600 sm:text-base">
              Complete Travel Solutions
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {SERVICES_LIST.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href="#booking-form"
              className="inline-flex items-center gap-2 rounded-full bg-royal-900 px-8 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:bg-royal-800 hover:-translate-y-0.5"
            >
              Get a Quote
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 4. Airport Transfers Split-Layout Section */}
      <section className="bg-gradient-to-br from-sky-50 via-white to-blue-100/80 py-16 sm:py-20 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Checklist */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-5 space-y-5"
            >
              <div>
                <h2 className="font-display text-3xl font-extrabold text-royal-950 sm:text-4xl">
                  Airport Transfers
                </h2>
                <p className="mt-2 text-base font-bold text-royal-800">
                  On-Time Pickup &amp; Drop from Major Airports
                </p>
              </div>

              <ul className="space-y-3 pt-1">
                {AIRPORT_LIST.map((airport) => (
                  <li key={airport.code} className="flex items-center gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white shadow-sm">
                      <CheckCircle2 className="h-4 w-4 stroke-[2.6]" />
                    </span>
                    <span className="font-display text-base font-semibold text-royal-950">
                      {airport.name}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <Link
                  to="/airport-transfers"
                  className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-7 py-3 text-sm font-extrabold text-royal-950 shadow-md shadow-amber-400/25 transition hover:bg-amber-300"
                >
                  Book Now
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>

            {/* Right Visual: Terminal + Airplane + White Sedan */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-7"
            >
              <div className="overflow-hidden rounded-3xl border border-white shadow-2xl">
                <img
                  src={airportImg}
                  alt="Modern airport terminal with airplane and white executive sedan"
                  className="h-72 w-full object-cover sm:h-[400px]"
                  loading="lazy"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Local & Outstation Trips */}
      <section className="bg-gradient-to-b from-white to-sky-50/70 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="font-display text-3xl font-extrabold text-royal-950 sm:text-4xl">
              Local &amp; Outstation Trips
            </h2>
            <p className="mt-2 text-sm font-medium text-slate-600 sm:text-base">
              Travel More, Worry Less
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Local Trips Card matching reference */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="group overflow-hidden rounded-3xl bg-white p-4 sm:p-5 text-center border border-slate-100 card-shadow"
            >
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={localTripsImg}
                  alt="Scenic Indian metro city skyline for local cab trips"
                  className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-64"
                  loading="lazy"
                />
              </div>
              <div className="pt-5 pb-2">
                <h3 className="font-display text-2xl font-extrabold text-royal-950">Local Trips</h3>
                <p className="mt-1 text-sm font-medium text-slate-600">Explore Your City</p>
                <Link
                  to="/local-trips"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-royal-900 px-7 py-2.5 text-xs sm:text-sm font-bold text-white transition hover:bg-royal-800"
                >
                  Book Now
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>

            {/* Outstation Trips Card matching reference */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="group overflow-hidden rounded-3xl bg-white p-4 sm:p-5 text-center border border-slate-100 card-shadow"
            >
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={outstationTripsImg}
                  alt="Scenic Sahyadri Western Ghats mountain highway for outstation cab trips"
                  className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-64"
                  loading="lazy"
                />
              </div>
              <div className="pt-5 pb-2">
                <h3 className="font-display text-2xl font-extrabold text-royal-950">
                  Outstation Trips
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-600">Discover New Places</p>
                <Link
                  to="/outstation-trips"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-royal-900 px-7 py-2.5 text-xs sm:text-sm font-bold text-white transition hover:bg-royal-800"
                >
                  Book Now
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. Popular Routes Section */}
      <section className="bg-gradient-to-b from-sky-50/70 via-sky-100/50 to-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="font-display text-3xl font-extrabold text-royal-950 sm:text-4xl">
              Popular Routes
            </h2>
            <p className="mt-2 text-sm font-medium text-slate-600 sm:text-base">
              Your Dream Destinations
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {POPULAR_ROUTES.map((route, idx) => (
              <motion.div
                key={route.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <Link
                  to={`/routes?from=${encodeURIComponent(route.from)}&to=${encodeURIComponent(
                    route.to
                  )}`}
                  className="group flex flex-col items-center rounded-2xl bg-white p-6 text-center border border-slate-100 card-shadow transition-all hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-sky-50 text-royal-900 transition-colors group-hover:bg-royal-900 group-hover:text-amber-400">
                    <MapPin className="h-5 w-5" />
                  </div>

                  <h3 className="mt-3 font-display text-lg font-extrabold text-royal-950">
                    {route.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-500">
                    {ROUTE_TAGS[route.id] || 'Popular Route'} &bull; {route.distance}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. About Us Section */}
      <section className="bg-gradient-to-r from-white via-sky-50/60 to-sky-100/70 py-16 sm:py-20 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6 space-y-4"
            >
              <h2 className="font-display text-3xl font-extrabold text-royal-950 sm:text-4xl">
                About Us
              </h2>
              <h3 className="font-display text-xl font-bold text-royal-900">
                Your Trusted Travel Partner
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700 max-w-xl">
                We are committed to providing safe, comfortable and affordable cab services for all
                your travel needs. With a focus on customer satisfaction, we ensure a smooth and
                hassle-free journey.
              </p>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-7 py-3 text-sm font-extrabold text-royal-950 shadow-md shadow-amber-400/20 transition hover:bg-amber-300"
                >
                  Know More
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>

            {/* Right Circular Layered Collage + 15+ Years Badge matching reference */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="relative lg:col-span-6 flex items-center justify-center"
            >
              <div className="relative w-full max-w-md h-80 sm:h-96">
                {/* Main Chauffeur Circle */}
                <div className="absolute top-2 left-4 sm:left-8 h-64 w-64 sm:h-72 sm:w-72 overflow-hidden rounded-full border-4 border-white shadow-2xl">
                  <img
                    src={aboutChauffeurImg}
                    alt="Professional uniformed chauffeur opening executive white sedan door"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>

                {/* Top Right Airplane/Airport Accent Circle */}
                <div className="absolute top-0 right-2 sm:right-4 h-28 w-28 sm:h-32 sm:w-32 overflow-hidden rounded-full border-4 border-white shadow-xl">
                  <img
                    src={airportImg}
                    alt="Airport transfer"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>

                {/* Middle Right Mountain Highway Accent Circle */}
                <div className="absolute top-28 right-0 sm:right-2 h-24 w-24 sm:h-28 sm:w-28 overflow-hidden rounded-full border-4 border-white shadow-xl">
                  <img
                    src={outstationTripsImg}
                    alt="Scenic highway journey"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>

                {/* Solid Dark Navy Circular Badge: 15+ Years of Trust */}
                <div className="absolute bottom-2 right-6 sm:right-10 flex h-28 w-28 sm:h-32 sm:w-32 flex-col items-center justify-center rounded-full border-4 border-white bg-royal-950 text-center text-white shadow-2xl">
                  <span className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-none">
                    15+
                  </span>
                  <span className="mt-1 text-[11px] sm:text-xs font-semibold text-sky-200 leading-tight px-2">
                    Years of Trust
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 8. Customer Testimonials Carousel (Clean Light Blue/White Section matching reference) */}
      <section className="bg-gradient-to-b from-white to-sky-50/70 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row mb-10">
            <div className="text-center sm:text-left">
              <h2 className="font-display text-3xl font-extrabold text-royal-950 sm:text-4xl">
                What Our Customers Say
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={prevTestimonial}
                aria-label="Previous testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-royal-200 bg-white text-royal-900 shadow-sm transition hover:bg-royal-900 hover:text-white cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={nextTestimonial}
                aria-label="Next testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-royal-200 bg-white text-royal-900 shadow-sm transition hover:bg-royal-900 hover:text-white cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 pt-2">
            {visibleTestimonials.map(({ item, variant }, idx) => (
              <div key={item.id} className={idx > 0 ? 'hidden md:block' : 'block'}>
                <TestimonialCard testimonial={item} variantIndex={variant} />
              </div>
            ))}
          </div>

          {/* Pagination Dots */}
          <div className="mt-8 flex justify-center gap-2">
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTestimonialIdx(idx)}
                aria-label={`View testimonial ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === testimonialIdx
                    ? 'w-7 bg-royal-900'
                    : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 9. Payment Details */}
      <PaymentSection />

      {/* 10. Contact Us Section */}
      <ContactSection />
    </div>
  );
}
