'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { Suspense } from 'react';
import { cities } from '@/mocks/cities';
import { resolveCityId } from '@/store/city-store';
import type { CityId } from '@/types/city';

interface CitySelectorInnerProps {
  /** Optionally force-select a city (e.g., for Explore page initial render) */
  redirect?: string;
}

function CitySelectorInner({ redirect }: CitySelectorInnerProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentCity = resolveCityId(searchParams.get('city'));

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const newCity = e.target.value as CityId;
    const params = new URLSearchParams(searchParams.toString());
    params.set('city', newCity);
    const target = redirect ?? pathname;
    router.push(`${target}?${params.toString()}`);
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs font-medium text-gray-400 uppercase tracking-wide hidden sm:block">
        City
      </span>
      <select
        id="city-selector"
        value={currentCity}
        onChange={handleChange}
        className="text-sm font-semibold bg-transparent border border-gray-600 rounded-md px-3 py-1.5 text-white cursor-pointer hover:border-amber-400 focus:outline-none focus:border-amber-400 transition-colors"
        aria-label="Select city"
      >
        {cities.map((city) => (
          <option key={city.id} value={city.id} className="bg-gray-900 text-white">
            {city.name}
          </option>
        ))}
      </select>
    </div>
  );
}

interface CitySelectorProps {
  redirect?: string;
}

/**
 * CitySelector — Client Component.
 * MUST be wrapped in <Suspense> because it uses useSearchParams.
 * Per implementation_plan_v1.md risk R2 and tech decision T1.
 */
export default function CitySelector({ redirect }: CitySelectorProps) {
  return (
    <Suspense fallback={
      <div className="text-sm font-semibold text-white border border-gray-600 rounded-md px-3 py-1.5 opacity-50">
        Taipei
      </div>
    }>
      <CitySelectorInner redirect={redirect} />
    </Suspense>
  );
}
