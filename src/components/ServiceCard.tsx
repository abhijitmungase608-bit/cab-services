import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, MapPin, Mountain, Plane } from 'lucide-react';
import type { ServiceItem } from '../data/services';

interface ServiceCardProps {
  service: ServiceItem;
  index?: number;
}

const iconMap = {
  Plane,
  Building2: MapPin,
  Mountain,
  Clock,
};

export default function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  const Icon = iconMap[service.iconName];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -5 }}
      className="group flex flex-col items-center rounded-2xl bg-white/95 backdrop-blur-sm p-6 text-center border border-white card-shadow transition-all hover:shadow-xl"
    >
      <Link to={service.linkTo} className="flex flex-col items-center w-full">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-royal-600 transition-colors group-hover:bg-royal-900 group-hover:text-amber-400">
          <Icon className="h-7 w-7 stroke-[2.2]" />
        </div>

        <h3 className="mt-4 font-display text-lg font-extrabold text-royal-950">
          {service.title}
        </h3>
        <p className="mt-1.5 text-xs sm:text-sm font-medium text-slate-600">
          {service.shortDesc}
        </p>
      </Link>
    </motion.div>
  );
}
