import { NavLink } from 'react-router-dom';
import { Car, Home, Mail, MapPin } from 'lucide-react';

const MOBILE_TABS = [
  { label: 'Home', to: '/', icon: Home },
  { label: 'Fleet', to: '/fleet', icon: Car },
  { label: 'Routes', to: '/routes', icon: MapPin },
  { label: 'Contact', to: '/contact', icon: Mail },
];

export default function MobileBottomNav() {
  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="fixed bottom-0 inset-x-0 z-40 border-t border-white/15 bg-royal-950/98 backdrop-blur-md lg:hidden"
    >
      <div className="grid grid-cols-4">
        {MOBILE_TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-semibold transition-colors ${
                  isActive ? 'text-amber-400' : 'text-slate-300 hover:text-white'
                }`
              }
            >
              <Icon className="h-5 w-5" />
              <span>{tab.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
