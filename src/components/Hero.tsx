import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Play, ShieldCheck, X } from 'lucide-react';
import heroBg from '../assets/hero-bg.jpg';
import heroSedan from '../assets/hero-sedan.jpg';
import BookingForm from './BookingForm';

interface HeroProps {
  defaultPickup?: string;
  defaultDrop?: string;
  defaultCar?: string;
}

export default function Hero({
  defaultPickup = '',
  defaultDrop = '',
  defaultCar = '',
}: HeroProps) {
  const [videoOpen, setVideoOpen] = useState(false);

  const scrollToBooking = () => {
    const el = document.getElementById('booking-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section className="relative overflow-hidden bg-royal-950 pt-24 pb-20 lg:pt-28 lg:pb-24">
      {/* Cinematic Background: Highway + City Skyline + Mountains + Airplane */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Highway, city skyline, mountains and airplane"
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(6, 21, 57, 0.92) 0%, rgba(11, 37, 89, 0.72) 44%, rgba(22, 71, 148, 0.35) 100%)',
          }}
        />
      </div>

      {/* Seamless White Sedan on Center-Right Highway (Desktop) */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.75, delay: 0.15 }}
        className="pointer-events-none hidden lg:block absolute bottom-6 left-[34%] w-[420px] xl:w-[490px] z-[5]"
      >
        <img
          src={heroSedan}
          alt="White executive sedan on highway"
          className="w-full h-auto object-contain mix-blend-lighten drop-shadow-[0_24px_30px_rgba(0,0,0,0.65)] [mask-image:radial-gradient(ellipse_85%_80%_at_50%_55%,black_55%,transparent_98%)]"
        />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-8">
          {/* Left Hero Heading, Subtitle, Buttons & Mobile Car */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:col-span-7 text-white"
          >
            <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.6rem]">
              Your Journey,
              <span className="block text-amber-400">Our Responsibility.</span>
            </h1>

            <p className="mt-4 text-base font-medium tracking-wide text-slate-100 sm:text-lg">
              Comfortable &bull; Safe &bull; Reliable
            </p>

            {/* Hero CTA Buttons matching reference */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={scrollToBooking}
                className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-extrabold text-royal-950 shadow-xl shadow-amber-400/25 transition-all hover:bg-amber-300 hover:-translate-y-0.5 cursor-pointer"
              >
                Book a Cab Now
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setVideoOpen(true)}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/35 bg-royal-950/55 px-5 py-3 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/15 cursor-pointer"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-royal-950">
                  <Play className="h-2.5 w-2.5 fill-royal-950 ml-0.5" />
                </span>
                Watch Video
              </button>
            </div>

            {/* Mobile/Tablet Car Showcase matching Mobile View */}
            <div className="mt-6 lg:hidden">
              <img
                src={heroSedan}
                alt="White executive sedan"
                className="mx-auto w-full max-w-sm object-contain mix-blend-lighten [mask-image:radial-gradient(ellipse_85%_80%_at_50%_55%,black_55%,transparent_98%)]"
              />
            </div>
          </motion.div>

          {/* Right White Booking Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <BookingForm
              defaultPickup={defaultPickup}
              defaultDrop={defaultDrop}
              defaultCar={defaultCar}
            />
          </motion.div>
        </div>
      </div>

      {/* Curved White Wave Bottom Divider matching reference */}
      <div className="pointer-events-none absolute bottom-0 inset-x-0 z-10 overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          className="h-8 w-full sm:h-12 fill-white"
        >
          <path d="M0,36 C360,72 1080,0 1440,38 L1440,70 L0,70 Z" />
        </svg>
      </div>

      {/* Watch Video Modal */}
      <AnimatePresence>
        {videoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-royal-950/85 p-4 backdrop-blur-sm"
            onClick={() => setVideoOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-royal-900 border border-white/15 text-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    Royal Horizon Experience
                  </span>
                  <h3 className="font-display text-lg font-bold">
                    Why Corporate &amp; Family Travelers Choose Us
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setVideoOpen(false)}
                  aria-label="Close video modal"
                  className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative aspect-video bg-royal-950">
                <img
                  src={heroBg}
                  alt="Royal Horizon fleet showcase"
                  className="h-full w-full object-cover opacity-50"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                  <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-amber-400 text-royal-950 shadow-lg">
                    <ShieldCheck className="h-7 w-7" />
                  </div>
                  <h4 className="font-display text-xl font-extrabold text-white">
                    15+ Years of On-Time Highway &amp; Airport Excellence
                  </h4>
                  <p className="mt-2 max-w-md text-sm text-slate-200">
                    Every journey includes GPS-monitored vehicles, courteous verified chauffeurs,
                    transparent billing, and 24/7 dispatch assistance.
                  </p>
                  <div className="mt-5 grid grid-cols-1 gap-2 text-left text-xs sm:grid-cols-3 sm:gap-4">
                    <span className="flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2">
                      <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0" />
                      On-Time Guarantee
                    </span>
                    <span className="flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2">
                      <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0" />
                      Cleaned Pre-Trip
                    </span>
                    <span className="flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2">
                      <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0" />
                      24/7 Live Support
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
