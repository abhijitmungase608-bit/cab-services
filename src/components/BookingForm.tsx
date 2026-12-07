import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Calendar,
  CalendarCheck,
  Car,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Users,
} from 'lucide-react';
import { FLEET_VEHICLES } from '../data/fleet';
import { DROP_LOCATIONS, PICKUP_LOCATIONS } from '../data/routes';
import { buildWhatsAppUrl } from '../data/siteConfig';

interface BookingFormProps {
  defaultCar?: string;
  defaultPickup?: string;
  defaultDrop?: string;
  compact?: boolean;
}

interface FormErrors {
  pickup?: string;
  drop?: string;
  date?: string;
  time?: string;
  car?: string;
  passengers?: string;
}

export default function BookingForm({
  defaultCar = '',
  defaultPickup = '',
  defaultDrop = '',
  compact = false,
}: BookingFormProps) {
  const todayStr = new Date().toISOString().split('T')[0];

  const [pickup, setPickup] = useState(defaultPickup || 'Pune City');
  const [customPickup, setCustomPickup] = useState('');
  const [drop, setDrop] = useState(defaultDrop || 'Mumbai Airport (BOM T1/T2)');
  const [customDrop, setCustomDrop] = useState('');
  const [date, setDate] = useState(todayStr);
  const [time, setTime] = useState('09:00');
  const [car, setCar] = useState(defaultCar || FLEET_VEHICLES[0].name);
  const [passengers, setPassengers] = useState('2');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedNotice, setSubmittedNotice] = useState(false);

  useEffect(() => {
    if (defaultCar) setCar(defaultCar);
  }, [defaultCar]);

  useEffect(() => {
    if (defaultPickup) {
      if (PICKUP_LOCATIONS.includes(defaultPickup)) {
        setPickup(defaultPickup);
      } else {
        setPickup('__custom__');
        setCustomPickup(defaultPickup);
      }
    }
  }, [defaultPickup]);

  useEffect(() => {
    if (defaultDrop) {
      if (DROP_LOCATIONS.includes(defaultDrop)) {
        setDrop(defaultDrop);
      } else {
        setDrop('__custom__');
        setCustomDrop(defaultDrop);
      }
    }
  }, [defaultDrop]);

  const resolvedPickup = pickup === '__custom__' ? customPickup.trim() : pickup;
  const resolvedDrop = drop === '__custom__' ? customDrop.trim() : drop;

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!resolvedPickup) {
      nextErrors.pickup = 'Please select or enter a pickup location.';
    }
    if (!resolvedDrop) {
      nextErrors.drop = 'Please select or enter a drop location.';
    } else if (resolvedPickup && resolvedPickup.toLowerCase() === resolvedDrop.toLowerCase()) {
      nextErrors.drop = 'Drop location should differ from pickup (or pick Local City Tour).';
    }
    if (!date) {
      nextErrors.date = 'Please choose a journey date.';
    } else if (date < todayStr) {
      nextErrors.date = 'Journey date cannot be in the past.';
    }
    if (!time) {
      nextErrors.time = 'Please select a pickup time.';
    }
    if (!car) {
      nextErrors.car = 'Please select a cab model.';
    }

    const paxCount = Number(passengers);
    const selectedVehicle = FLEET_VEHICLES.find((v) => v.name === car);
    if (!passengers || Number.isNaN(paxCount) || paxCount < 1) {
      nextErrors.passengers = 'Select at least 1 passenger.';
    } else if (selectedVehicle && paxCount > selectedVehicle.seats) {
      nextErrors.passengers = `${selectedVehicle.name} seats up to ${selectedVehicle.seats} passengers. Choose a larger MPV.`;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const message = [
      '*New Cab Booking Enquiry — Royal Horizon Cabs*',
      `• *Pickup Location:* ${resolvedPickup}`,
      `• *Drop Location:* ${resolvedDrop}`,
      `• *Journey Date:* ${date}`,
      `• *Pickup Time:* ${time}`,
      `• *Preferred Vehicle:* ${car}`,
      `• *Passengers:* ${passengers}`,
      '',
      'Please share the fare quote and driver availability.',
    ].join('\n');

    setSubmittedNotice(true);
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      id="booking-form"
      className={`rounded-2xl bg-white text-slate-900 shadow-2xl border border-slate-100 ${
        compact ? 'p-5 sm:p-6' : 'p-5 sm:p-6'
      }`}
    >
      {/* Header matching reference icon + title */}
      <div className="mb-4 flex items-center justify-center gap-2.5 border-b border-slate-100 pb-3.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-royal-900 text-white">
          <CalendarCheck className="h-4 w-4" />
        </div>
        <h2 className="font-display text-lg font-extrabold text-royal-950">Book Your Cab</h2>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-3">
        {/* Pickup Location */}
        <div>
          <label htmlFor="booking-pickup" className="sr-only">
            Pickup Location
          </label>
          <div className="relative">
            <MapPin className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-royal-700" />
            <select
              id="booking-pickup"
              value={pickup}
              onChange={(e) => {
                setPickup(e.target.value);
                setErrors((prev) => ({ ...prev, pickup: undefined }));
              }}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pr-3.5 pl-10 text-sm font-medium text-slate-800 transition focus:border-royal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal-600/20"
            >
              {PICKUP_LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  Pickup: {loc}
                </option>
              ))}
              <option value="__custom__">Other Pickup Location...</option>
            </select>
          </div>
          {pickup === '__custom__' && (
            <input
              type="text"
              value={customPickup}
              onChange={(e) => setCustomPickup(e.target.value)}
              placeholder="Enter pickup address / landmark"
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-royal-600 focus:outline-none focus:ring-2 focus:ring-royal-600/20"
            />
          )}
          {errors.pickup && <p className="mt-1 text-xs font-medium text-red-600">{errors.pickup}</p>}
        </div>

        {/* Drop Location */}
        <div>
          <label htmlFor="booking-drop" className="sr-only">
            Drop Location
          </label>
          <div className="relative">
            <Navigation className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-royal-700" />
            <select
              id="booking-drop"
              value={drop}
              onChange={(e) => {
                setDrop(e.target.value);
                setErrors((prev) => ({ ...prev, drop: undefined }));
              }}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pr-3.5 pl-10 text-sm font-medium text-slate-800 transition focus:border-royal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal-600/20"
            >
              {DROP_LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  Drop: {loc}
                </option>
              ))}
              <option value="__custom__">Other Drop Destination...</option>
            </select>
          </div>
          {drop === '__custom__' && (
            <input
              type="text"
              value={customDrop}
              onChange={(e) => setCustomDrop(e.target.value)}
              placeholder="Enter drop city / airport / address"
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-royal-600 focus:outline-none focus:ring-2 focus:ring-royal-600/20"
            />
          )}
          {errors.drop && <p className="mt-1 text-xs font-medium text-red-600">{errors.drop}</p>}
        </div>

        {/* Journey Date */}
        <div>
          <label htmlFor="booking-date" className="sr-only">
            Journey Date
          </label>
          <div className="relative">
            <Calendar className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-royal-700" />
            <input
              id="booking-date"
              type="date"
              min={todayStr}
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                setErrors((prev) => ({ ...prev, date: undefined }));
              }}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pr-3.5 pl-10 text-sm font-medium text-slate-800 transition focus:border-royal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal-600/20"
            />
          </div>
          {errors.date && <p className="mt-1 text-xs font-medium text-red-600">{errors.date}</p>}
        </div>

        {/* Pickup Time */}
        <div>
          <label htmlFor="booking-time" className="sr-only">
            Pickup Time
          </label>
          <div className="relative">
            <Clock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-royal-700" />
            <input
              id="booking-time"
              type="time"
              value={time}
              onChange={(e) => {
                setTime(e.target.value);
                setErrors((prev) => ({ ...prev, time: undefined }));
              }}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pr-3.5 pl-10 text-sm font-medium text-slate-800 transition focus:border-royal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal-600/20"
            />
          </div>
          {errors.time && <p className="mt-1 text-xs font-medium text-red-600">{errors.time}</p>}
        </div>

        {/* Select Car */}
        <div>
          <label htmlFor="booking-car" className="sr-only">
            Select Car
          </label>
          <div className="relative">
            <Car className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-royal-700" />
            <select
              id="booking-car"
              value={car}
              onChange={(e) => {
                setCar(e.target.value);
                setErrors((prev) => ({ ...prev, car: undefined, passengers: undefined }));
              }}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pr-3.5 pl-10 text-sm font-medium text-slate-800 transition focus:border-royal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal-600/20"
            >
              {FLEET_VEHICLES.map((vehicle) => (
                <option key={vehicle.id} value={vehicle.name}>
                  {vehicle.name} ({vehicle.seatsLabel})
                </option>
              ))}
            </select>
          </div>
          {errors.car && <p className="mt-1 text-xs font-medium text-red-600">{errors.car}</p>}
        </div>

        {/* Number of Passengers */}
        <div>
          <label htmlFor="booking-passengers" className="sr-only">
            Number of Passengers
          </label>
          <div className="relative">
            <Users className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-royal-700" />
            <select
              id="booking-passengers"
              value={passengers}
              onChange={(e) => {
                setPassengers(e.target.value);
                setErrors((prev) => ({ ...prev, passengers: undefined }));
              }}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pr-3.5 pl-10 text-sm font-medium text-slate-800 transition focus:border-royal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal-600/20"
            >
              {[1, 2, 3, 4, 5, 6, 7].map((count) => (
                <option key={count} value={String(count)}>
                  {count} {count === 1 ? 'Passenger' : 'Passengers'}
                </option>
              ))}
            </select>
          </div>
          {errors.passengers && (
            <p className="mt-1 text-xs font-medium text-red-600">{errors.passengers}</p>
          )}
        </div>

        {/* Vibrant Green WhatsApp Submit Button matching reference */}
        <button
          type="submit"
          className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-emerald-500/25 transition-all hover:bg-emerald-600 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
        >
          <MessageCircle className="h-4 w-4 fill-white text-emerald-500" />
          <span>Send Enquiry on WhatsApp</span>
          <ArrowRight className="h-4 w-4" />
        </button>

        {submittedNotice && (
          <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-2.5 text-xs text-emerald-900">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            <span>
              Enquiry details prepared in WhatsApp! Our dispatch desk will share your quote shortly.
            </span>
          </div>
        )}
      </form>
    </div>
  );
}
