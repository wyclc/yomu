export type CityId = 'taipei' | 'bali' | 'lisbon';

export interface City {
  id: CityId;
  name: string;
  country: string;
}
