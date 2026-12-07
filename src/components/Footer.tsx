import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import BrandLogo from './BrandLogo';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-royal-950 text-slate-300 border-t border-royal-800/60 pb-16 lg:pb-0">
      {/* Subtle Golden Skyline Silhouette matching reference */}
      <div className="pointer-events-none absolute inset-x-0 bottom-12 opacity-15">
        <svg viewBox="0 0 1200 120" className="w-full h-24 fill-amber-400" preserveAspectRatio="none">
          <path d="M0,120 L0,90 L30,90 L30,70 L55,70 L55,95 L85,95 L85,50 L115,50 L115,90 L150,90 L150,60 L180,60 L180,100 L220,100 L220,40 L260,40 L260,85 L310,85 L310,65 L350,65 L350,95 L410,95 L410,55 L455,55 L455,88 L520,88 L520,30 L565,30 L565,92 L620,92 L620,62 L670,62 L670,96 L730,96 L730,48 L775,48 L775,85 L830,85 L830,58 L880,58 L880,94 L940,94 L940,42 L985,42 L985,88 L1045,88 L1045,68 L1095,68 L1095,95 L1145,95 L1145,55 L1200,55 L1200,120 Z" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <BrandLogo />
            <p className="text-sm leading-relaxed text-slate-300">
              Your trusted travel partner for local rides, airport transfers, and outstation
              journeys across Maharashtra &amp; Goa.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={SITE_CONFIG.socials.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-amber-400 hover:text-royal-950"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-amber-400 hover:text-royal-950"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.socials.twitter}
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-amber-400 hover:text-royal-950"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-amber-400 hover:text-royal-950"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-amber-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-amber-400 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/fleet" className="hover:text-amber-400 transition-colors">
                  Our Fleet
                </Link>
              </li>
              <li>
                <Link to="/routes" className="hover:text-amber-400 transition-colors">
                  Routes
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-amber-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-amber-400 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/airport-transfers" className="hover:text-amber-400 transition-colors">
                  Airport Transfers
                </Link>
              </li>
              <li>
                <Link to="/local-trips" className="hover:text-amber-400 transition-colors">
                  Local Rides
                </Link>
              </li>
              <li>
                <Link to="/outstation-trips" className="hover:text-amber-400 transition-colors">
                  Outstation Trips
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-amber-400 transition-colors">
                  Hourly Rentals
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              24/7 Dispatch Desk
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <a href={SITE_CONFIG.phoneHref} className="hover:text-amber-400 transition-colors">
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-amber-400 transition-colors break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span className="text-slate-300">{SITE_CONFIG.officeAddress}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-slate-400 sm:flex-row">
          <p>
            © {year} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/privacy-policy" className="hover:text-amber-400 transition-colors">
              Privacy Policy
            </Link>
            <span>|</span>
            <Link to="/terms-and-conditions" className="hover:text-amber-400 transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
