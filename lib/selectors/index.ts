import { events } from '@/mocks/events';
import { services } from '@/mocks/services';
import { offers } from '@/mocks/offers';
import { workspaces } from '@/mocks/workspaces';
import type { CityId } from '@/types/city';
import type { Event } from '@/types/event';
import type { Service } from '@/types/service';
import type { Offer } from '@/types/offer';
import type { Workspace } from '@/types/workspace';

export function getEventsByCity(city: CityId): Event[] {
  return events.filter((e) => e.city === city);
}

export function getServicesByCity(city: CityId): Service[] {
  return services.filter((s) => s.city === city);
}

export function getOffersByCity(city: CityId): Offer[] {
  return offers.filter((o) => o.city === city);
}

export function getWorkspacesByCity(city: CityId): Workspace[] {
  return workspaces.filter((w) => w.city === city);
}

export function getEventById(id: string): Event | undefined {
  return events.find((e) => e.id === id);
}

export function getServiceById(id: string): Service | undefined {
  return services.find((s) => s.id === id);
}

export function getOfferById(id: string): Offer | undefined {
  return offers.find((o) => o.id === id);
}

export function getWorkspaceById(id: string): Workspace | undefined {
  return workspaces.find((w) => w.id === id);
}
