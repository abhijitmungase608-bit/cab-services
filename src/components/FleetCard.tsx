import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Users } from 'lucide-react';
import type { FleetVehicle } from '../data/fleet';

interface FleetCardProps {
  vehicle: FleetVehicle;
  index?: number;
}

export default function FleetCard({ vehicle, index = 0 }: FleetCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="group flex flex-col items-center justify-between rounded-2xl bg-white p-4 sm:p-5 text-center border border-slate-100 card-shadow transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
    >
      {/* Car Image */}
      <div className="flex h-28 sm:h-40 w-full items-center justify-center overflow-hidden rounded-xl bg-white p-2">
        <img
          src={vehicle.image}
          alt={`${vehicle.name} ${vehicle.category} cab`}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>

      {/* Vehicle Info centered matching reference */}
      <div className="mt-2 w-full">
        <h3 className="font-display text-base sm:text-xl font-extrabold text-royal-950">
          {vehicle.name}
        </h3>

        <div className="mt-1.5 flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-700">
          <Users className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-royal-700" />
          <span>{vehicle.seatsLabel}</span>
        </div>

        <p className="mt-0.5 text-xs font-medium text-slate-500">{vehicle.category}</p>
      </div>

      {/* View Details Pill Button */}
      <div className="mt-4 w-full">
        <Link
          to={`/fleet/${vehicle.id}`}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-royal-200 bg-gradient-to-r from-sky-50 to-blue-50 px-3 sm:px-5 py-2 text-xs sm:text-sm font-bold text-royal-900 transition-all hover:border-royal-900 hover:bg-royal-900 hover:from-royal-900 hover:to-royal-800 hover:text-white"
        >
          <span>View Details</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </motion.article>
  );
}
