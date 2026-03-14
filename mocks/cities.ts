import type { City } from '@/types/city';

export const cities: City[] = [
  { id: 'taipei', name: 'Taipei', country: 'Taiwan' },
  { id: 'bali', name: 'Bali', country: 'Indonesia' },
  { id: 'lisbon', name: 'Lisbon', country: 'Portugal' },
];

export const DEFAULT_CITY_ID = 'taipei' as const;
