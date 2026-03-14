import { cities, DEFAULT_CITY_ID } from '@/mocks/cities';
import type { CityId } from '@/types/city';

/**
 * City store — uses URL searchParam `?city=...` as single source of truth.
 * Per implementation_plan_v1.md T1 decision: URL searchParam is the source of truth.
 * This module provides utilities for reading and updating city from URL.
 * CitySelector component handles the actual URL manipulation client-side.
 */

export function isValidCityId(value: string | null): value is CityId {
  if (!value) return false;
  return cities.some((c) => c.id === value);
}

/**
 * Resolves the current city from a URL searchParam value.
 * Falls back to DEFAULT_CITY_ID if missing or invalid.
 */
export function resolveCityId(param: string | null): CityId {
  if (isValidCityId(param)) return param;
  return DEFAULT_CITY_ID;
}

export { cities, DEFAULT_CITY_ID };
