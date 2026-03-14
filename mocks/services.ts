import type { Service } from '@/types/service';

export const services: Service[] = [
  // --- Taipei ---
  {
    id: 'svc-tpe-001',
    title: 'Taiwan SIM Card — Tourist Data Plan',
    city: 'taipei',
    serviceType: 'SIM',
    area: 'Taoyuan Airport / Convenience Stores',
    description:
      'Pick up a prepaid SIM with unlimited 4G data for 30 days at any 7-Eleven or at the airport arrival hall. Supports most Android and iOS devices.',
    tags: ['connectivity', 'travel-essential'],
    image: 'https://picsum.photos/seed/svc-tpe-001/400/300',
    isSaved: false,
  },
  {
    id: 'svc-tpe-002',
    title: "Wash & Fold Laundry — Da'an",
    city: 'taipei',
    serviceType: 'Laundry',
    area: "Da'an District, Taipei",
    description:
      'Drop-off laundry service with 24-hour turnaround. Wash, dry, and fold up to 5 kg for NT$250. Self-service machines also available on site.',
    tags: ['daily-life', 'convenience'],
    image: 'https://picsum.photos/seed/svc-tpe-002/400/300',
    isSaved: false,
  },
  {
    id: 'svc-tpe-003',
    title: 'World Gym — Day Pass',
    city: 'taipei',
    serviceType: 'Gym',
    area: 'Multiple locations, Taipei',
    description:
      'Full-access day pass to World Gym with international-standard equipment, indoor pool, sauna, and group fitness classes. No membership required.',
    tags: ['wellness', 'fitness'],
    image: 'https://picsum.photos/seed/svc-tpe-003/400/300',
    isSaved: false,
  },
  {
    id: 'svc-tpe-004',
    title: 'Youbike 2.0 — Bike Share',
    city: 'taipei',
    serviceType: 'Transport',
    area: 'Citywide, Taipei',
    description:
      'Taipei\'s public bike-share system with 1,000+ stations across the city. First 30 minutes free with EasyCard. App available in English.',
    tags: ['transport', 'eco-friendly'],
    image: 'https://picsum.photos/seed/svc-tpe-004/400/300',
    isSaved: false,
  },

  // --- Bali ---
  {
    id: 'svc-bli-001',
    title: 'Telkomsel Tourist SIM',
    city: 'bali',
    serviceType: 'SIM',
    area: 'Ngurah Rai Airport / Minimarkets',
    description:
      'Prepaid tourist SIM from Telkomsel with 50 GB data for 30 days. Purchase at the airport or any Indomaret/Alfamart. Registration required.',
    tags: ['connectivity', 'travel-essential'],
    image: 'https://picsum.photos/seed/svc-bli-001/400/300',
    isSaved: false,
  },
  {
    id: 'svc-bli-002',
    title: 'Laundry by the Kilo — Canggu',
    city: 'bali',
    serviceType: 'Laundry',
    area: 'Canggu, Bali',
    description:
      'Affordable same-day laundry at IDR 12,000/kg. Drop off by 9 AM, pick up by 5 PM. Located near Batu Bolong area — popular with nomads.',
    tags: ['daily-life', 'convenience'],
    image: 'https://picsum.photos/seed/svc-bli-002/400/300',
    isSaved: false,
  },
  {
    id: 'svc-bli-003',
    title: 'Snake & Fitness Gym',
    city: 'bali',
    serviceType: 'Gym',
    area: 'Seminyak, Bali',
    description:
      'Bali\'s favorite expat gym with outdoor workout areas, CrossFit rig, and daily group classes. Flexible day pass and monthly rates. Open 6 AM–10 PM.',
    tags: ['wellness', 'fitness'],
    image: 'https://picsum.photos/seed/svc-bli-003/400/300',
    isSaved: false,
  },
  {
    id: 'svc-bli-004',
    title: 'Gojek Rides — Bali',
    city: 'bali',
    serviceType: 'Transport',
    area: 'Bali Island',
    description:
      'Book motorbike or car rides instantly via Gojek. Fastest and most affordable way to get around Bali. Download the app and top up with a local bank or GoPay.',
    tags: ['transport', 'on-demand'],
    image: 'https://picsum.photos/seed/svc-bli-004/400/300',
    isSaved: false,
  },

  // --- Lisbon ---
  {
    id: 'svc-lis-001',
    title: 'NOS Tourist SIM — Portugal',
    city: 'lisbon',
    serviceType: 'SIM',
    area: 'Lisbon Airport / NOS Stores',
    description:
      'NOS prepaid SIM with 20 GB EU-roaming data for 15 days. Available at the airport, NOS branded shops, and selected newsagents in central Lisbon.',
    tags: ['connectivity', 'travel-essential'],
    image: 'https://picsum.photos/seed/svc-lis-001/400/300',
    isSaved: false,
  },
  {
    id: 'svc-lis-002',
    title: 'Lavandaria Moderna — Príncipe Real',
    city: 'lisbon',
    serviceType: 'Laundry',
    area: 'Príncipe Real, Lisbon',
    description:
      'Self-service laundromat open 7 AM–11 PM. Machines accept coins and contactless cards. Wash + dry for €6. Central location near co-working cafés.',
    tags: ['daily-life', 'convenience'],
    image: 'https://picsum.photos/seed/svc-lis-002/400/300',
    isSaved: false,
  },
  {
    id: 'svc-lis-003',
    title: 'Fitness Hut — Day Pass',
    city: 'lisbon',
    serviceType: 'Gym',
    area: 'Multiple locations, Lisbon',
    description:
      'Affordable gym chain with 24/7 access across Lisbon. Day pass €8. Equipment and group classes included. English-speaking staff at most branches.',
    tags: ['wellness', 'fitness'],
    image: 'https://picsum.photos/seed/svc-lis-003/400/300',
    isSaved: false,
  },
  {
    id: 'svc-lis-004',
    title: 'Gira Bike Share — Lisbon',
    city: 'lisbon',
    serviceType: 'Transport',
    area: 'Citywide, Lisbon',
    description:
      'Lisbon\'s electric-assist bike sharing with 140+ stations. Day pass €2. Top up at the app or at kiosks near major metro stations.',
    tags: ['transport', 'eco-friendly'],
    image: 'https://picsum.photos/seed/svc-lis-004/400/300',
    isSaved: false,
  },
];
