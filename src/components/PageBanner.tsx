import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface PageBannerProps {
  badge?: string;
  title: string;
  subtitle: string;
  breadcrumb: string;
}

export default function PageBanner({ badge, title, subtitle, breadcrumb }: PageBannerProps) {
  return (
    <section className="royal-gradient relative overflow-hidden pt-32 pb-16 text-white">
      <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="mb-4 flex items-center gap-2 text-xs font-medium text-sky-200">
            <Link to="/" className="hover:text-amber-400 transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <span className="text-amber-400 font-semibold">{breadcrumb}</span>
          </div>

          {badge && (
            <span className="mb-3 inline-block rounded-full border border-amber-400/30 bg-amber-400/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
              {badge}
            </span>
          )}

          <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
            {subtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
