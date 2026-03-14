import type { BaseItem } from './shared';

export interface Offer extends BaseItem {
  merchant: string;
  discount: string;
  validUntil: string;
  condition: string;
  isSponsored: boolean;
}
