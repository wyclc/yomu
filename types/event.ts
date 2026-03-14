import type { BaseItem } from './shared';

export interface Event extends BaseItem {
  date: string;
  time: string;
  location: string;
  tags: string[];
}
