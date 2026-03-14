import type { BaseItem } from './shared';

export type ServiceType = 'SIM' | 'Laundry' | 'Gym' | 'Transport';

export interface Service extends BaseItem {
  serviceType: ServiceType;
  area: string;
  tags: string[];
}
