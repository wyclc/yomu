import type { CityId } from './city';

export interface BaseItem {
  id: string;
  title: string;
  city: CityId;
  description: string;
  image: string;
  isSaved: boolean;
}
