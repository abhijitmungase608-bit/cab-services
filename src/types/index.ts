export interface FleetVehicle {
  id: string;
  slug: string;
  name: string;
  seats: number;
  seatsLabel: string;
  category: 'Economy' | 'Family' | 'Premium';
  image: string;
  shortDesc: string;
  description: string;
  luggage: string;
  transmission: string;
  fuelType: string;
  acType: string;
  fareNote: string;
  bookingTerms: string;
  features: string[];
  idealFor: string[];
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  iconName: 'Plane' | 'Building2' | 'Mountain' | 'Clock';
  highlights: string[];
  linkTo: string;
}

export interface AirportItem {
  name: string;
  code: string;
  city: string;
  driveNote: string;
  bookingLabel: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  city: string;
  rating: number;
  review: string;
  tripType: string;
  initials: string;
}

export interface PopularRoute {
  id: string;
  name: string;
  from: string;
  to: string;
  distance: string;
  duration: string;
  shortDesc: string;
  highlights: string[];
  recommendedVehicle: string;
}

export interface SiteConfig {
  brandName: string;
  tagline: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  email: string;
  officeAddress: string;
  mapEmbedUrl: string;
  establishedYears: string;
  payment: {
    upiId: string;
    merchantName: string;
    supportedApps: Array<{
      name: string;
      badgeColor: string;
      shortCode: string;
    }>;
    securityLabel: string;
    note: string;
  };
  socials: {
    facebook: string;
    instagram: string;
    twitter: string;
    linkedin: string;
  };
}
