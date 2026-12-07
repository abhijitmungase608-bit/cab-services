import fleetDzireImg from '../assets/fleet-dzire.jpg';
import fleetEtiosImg from '../assets/fleet-etios.jpg';
import fleetInnovaImg from '../assets/fleet-innova.jpg';
import fleetCarensImg from '../assets/fleet-carens.jpg';
import type { FleetVehicle } from '../types';

export type { FleetVehicle };

export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    id: 'swift-dzire',
    slug: 'swift-dzire',
    name: 'Swift Dzire',
    seats: 4,
    seatsLabel: '4 Seats',
    category: 'Economy',
    image: fleetDzireImg,
    shortDesc:
      'Crisp, fuel-efficient executive compact sedan ideal for solo travelers, couples, and quick city or airport transfers.',
    description:
      'Our Maruti Suzuki Swift Dzire fleet combines effortless city maneuverability with quiet cabin comfort, chilled dual-zone air conditioning, and generous boot space for airport luggage.',
    luggage: '2 Large + 1 Cabin Bag',
    transmission: 'Manual / Automatic',
    fuelType: 'CNG / Petrol',
    acType: 'Climate Control AC',
    fareNote: 'Quote on Request',
    bookingTerms: 'Flexible hourly & km packages',
    features: [
      'GPS-tracked & sanitized before every trip',
      'Courteous uniformed chauffeur',
      'USB fast charging ports',
      'Complimentary bottled water & tissues',
    ],
    idealFor: ['Airport Pickups & Drops', 'Business City Meetings', 'Weekend Couple Getaways'],
  },
  {
    id: 'etios',
    slug: 'etios',
    name: 'Etios',
    seats: 6,
    seatsLabel: '6 Seats',
    category: 'Family',
    image: fleetEtiosImg,
    shortDesc:
      'Spacious and dependable family tourer known for unmatched highway stability, wide legroom, and smooth suspension.',
    description:
      'Engineered for comfortable family and group journeys, our Toyota Etios vehicles deliver extra cabin width, plush seating, and generous luggage capacity for Pune–Mumbai and Shirdi routes.',
    luggage: '3 Large + 2 Cabin Bags',
    transmission: 'Manual',
    fuelType: 'Diesel / Petrol',
    acType: 'High-Efficiency AC',
    fareNote: 'Quote on Request',
    bookingTerms: 'Flexible hourly & km packages',
    features: [
      'Extra-wide rear bench & generous legroom',
      'Deep boot space for family suitcases',
      'Verified highway-experienced driver',
      '24/7 roadside & dispatch support',
    ],
    idealFor: ['Family Pilgrimage Trips', 'Intercity Expressways', 'Daily Corporate Commutes'],
  },
  {
    id: 'innova-crysta',
    slug: 'innova-crysta',
    name: 'Innova Crysta',
    seats: 7,
    seatsLabel: '7 Seats',
    category: 'Premium',
    image: fleetInnovaImg,
    shortDesc:
      'Flagship corporate & VIP 7-seater MPV with captain seats, whisper-quiet cabin, and effortless long-distance poise.',
    description:
      'The Toyota Innova Crysta is our signature premium travel choice for corporate executives, VIP airport arrivals, and long outstation road trips across Maharashtra and Goa.',
    luggage: '4 Large + 3 Cabin Bags',
    transmission: 'Manual / Automatic',
    fuelType: 'Diesel',
    acType: 'Dual-Zone Rear Vents AC',
    fareNote: 'Quote on Request',
    bookingTerms: 'Flexible hourly & km packages',
    features: [
      'Plush leatherette captain seats',
      'Dedicated rear AC vents for every row',
      'Ambient cabin lighting & charging points',
      'Executive chauffeur trained in hospitality',
    ],
    idealFor: ['Corporate Executive Travel', 'Pune–Goa Long Road Trips', 'VIP Airport Transfers'],
  },
  {
    id: 'kia-carens',
    slug: 'kia-carens',
    name: 'Kia Carens',
    seats: 7,
    seatsLabel: '7 Seats',
    category: 'Premium',
    image: fleetCarensImg,
    shortDesc:
      'Contemporary 7-seater luxury MPV featuring modern interiors, smooth suspension, and roof-diffused cabin cooling.',
    description:
      'Blending SUV styling with refined MPV comfort, the Kia Carens offers versatile 7-seater comfort, reclining seats, air purifier, and modern tech for discerning travelers.',
    luggage: '4 Large + 2 Cabin Bags',
    transmission: 'Manual / Automatic',
    fuelType: 'Diesel / Petrol',
    acType: 'Roof-Diffused 3-Row AC',
    fareNote: 'Quote on Request',
    bookingTerms: 'Flexible hourly & km packages',
    features: [
      '3-row roof-diffused climate control',
      'Smart air purifier & quiet cabin insulation',
      'USB-C charging in all three rows',
      'Flexible fold-flat luggage configuration',
    ],
    idealFor: ['Executive Group Outings', 'Family Luxury Holidays', 'Wedding & Event Guest Shuttles'],
  },
];
