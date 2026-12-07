import type { AirportItem, ServiceItem, TestimonialItem } from '../types';

export type { AirportItem, ServiceItem, TestimonialItem };

export const TRUST_FEATURES = [
  {
    title: '24/7 Booking',
    subtitle: 'Round-the-clock dispatch & instant WhatsApp support',
    iconName: 'Clock' as const,
  },
  {
    title: 'Safe Travel',
    subtitle: 'GPS-monitored vehicles & background-verified chauffeurs',
    iconName: 'ShieldCheck' as const,
  },
  {
    title: 'Trusted by Thousands',
    subtitle: '4.9/5 average rating across corporate & family rides',
    iconName: 'Award' as const,
  },
  {
    title: 'Wide Network',
    subtitle: 'Seamless pickups across Pune, Mumbai, Shirdi, Nashik & Goa',
    iconName: 'MapPin' as const,
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'airport-transfers',
    slug: 'airport-transfers',
    title: 'Airport Transfers',
    shortDesc: 'On-time pickup and drop.',
    longDesc:
      'Flight-tracked pickups and stress-free drops across major Maharashtra and Goa airports with courteous meet-and-greet service.',
    iconName: 'Plane',
    highlights: [
      'Real-time flight delay monitoring',
      'Punctual doorstep pickup 24/7',
      'Ample boot space for international luggage',
    ],
    linkTo: '/airport-transfers',
  },
  {
    id: 'local-city-rides',
    slug: 'local-city-rides',
    title: 'Local City Rides',
    shortDesc: 'Travel within your city.',
    longDesc:
      'Reliable chauffeur-driven rides for corporate meetings, shopping days, hospital visits, and full-day local sightseeing.',
    iconName: 'Building2',
    highlights: [
      '4 Hr / 40 Km & 8 Hr / 80 Km city packages',
      'Well-versed local route chauffeurs',
      'Clean, air-conditioned sedans & MPVs',
    ],
    linkTo: '/local-trips',
  },
  {
    id: 'outstation-trips',
    slug: 'outstation-trips',
    title: 'Outstation Trips',
    shortDesc: 'Explore new destinations.',
    longDesc:
      'Comfortable one-way and round-trip intercity journeys to Mumbai, Shirdi, Nashik, Mahabaleshwar, Lonavala, and Goa.',
    iconName: 'Mountain',
    highlights: [
      'Transparent km & driver allowance quotes',
      'One-way drops & multi-day holiday packages',
      'Highway-certified vehicles & rested drivers',
    ],
    linkTo: '/outstation-trips',
  },
  {
    id: 'hourly-rentals',
    slug: 'hourly-rentals',
    title: 'Hourly Rentals',
    shortDesc: 'Flexible rental packages.',
    longDesc:
      'Keep a dedicated cab and driver on standby for multi-stop itineraries, corporate roadshows, and family events.',
    iconName: 'Clock',
    highlights: [
      'Multiple stops with zero re-booking hassle',
      'Flexible extension hours on demand',
      'Dedicated executive fleet availability',
    ],
    linkTo: '/services',
  },
];

export const AIRPORT_LIST: AirportItem[] = [
  {
    name: 'Pune Airport',
    code: 'PNQ',
    city: 'Lohegaon, Pune',
    driveNote: '20–35 mins across Pune City & Hinjewadi IT Park',
    bookingLabel: 'Pune Airport (PNQ)',
  },
  {
    name: 'Mumbai Airport',
    code: 'BOM',
    city: 'T1 & T2, Sahar Mumbai',
    driveNote: 'Expressway direct transfers between Pune & Mumbai',
    bookingLabel: 'Mumbai Airport (BOM T1/T2)',
  },
  {
    name: 'Goa Airport',
    code: 'GOI / GOX',
    city: 'Dabolim & Mopa (North Goa)',
    driveNote: 'Interstate executive transfers & resort drops',
    bookingLabel: 'Goa Airport (GOI / GOX)',
  },
  {
    name: 'Nashik Airport',
    code: 'ISK',
    city: 'Ozar, Nashik',
    driveNote: 'Smooth highway pickups for business & vineyard visits',
    bookingLabel: 'Nashik Airport (ISK)',
  },
  {
    name: 'Shirdi Airport',
    code: 'SAG',
    city: 'Kakadi, Shirdi',
    driveNote: 'Dedicated pilgrim & family airport shuttle cabs',
    bookingLabel: 'Shirdi Airport (SAG)',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Rajesh Kulkarni',
    city: 'Pune',
    rating: 5,
    review:
      'Booked an Innova Crysta from Pune to Mumbai Airport at 3:30 AM. The driver arrived 15 minutes early in crisp uniform, and the ride was completely smooth and stress-free.',
    tripType: 'Pune → Mumbai Airport',
    initials: 'RK',
  },
  {
    id: 't2',
    name: 'Sneha Deshmukh',
    city: 'Mumbai',
    rating: 5,
    review:
      'We hired a Kia Carens for our family Shirdi and Nashik weekend trip. Spotless car, polite driver who knew every clean highway halt, and transparent pricing.',
    tripType: 'Family Outstation Trip',
    initials: 'SD',
  },
  {
    id: 't3',
    name: 'Vikramaditya Joshi',
    city: 'Pune',
    rating: 5,
    review:
      'Our company relies on Royal Horizon Cabs for visiting clients and Hinjewadi corporate pickups. Their WhatsApp booking desk responds within minutes every single time.',
    tripType: 'Corporate Hourly Rental',
    initials: 'VJ',
  },
  {
    id: 't4',
    name: 'Ananya Patwardhan',
    city: 'Nashik',
    rating: 5,
    review:
      'Travelled with elderly parents from Pune to Goa in an Etios. Very safe driving on the ghats, comfortable seating, and zero hidden charges at the end of the journey.',
    tripType: 'Pune → Goa Outstation',
    initials: 'AP',
  },
  {
    id: 't5',
    name: 'Siddharth Mehta',
    city: 'Mumbai',
    rating: 5,
    review:
      'Needed an urgent Mumbai to Pune cab after a delayed flight. Royal Horizon tracked my flight and adjusted the pickup without any fuss. Truly dependable service.',
    tripType: 'Mumbai → Pune Transfer',
    initials: 'SM',
  },
];
