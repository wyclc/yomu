'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

/**
 * Week 1 validation — confirms useSearchParams must be in a Client Component
 * wrapped by <Suspense>. This pattern is required for city switching (Week 2+).
 *
 * This component will be removed or replaced in Week 2 with the actual CitySelector.
 */
function SearchParamsReader() {
  const searchParams = useSearchParams();
  const city = searchParams.get('city') ?? 'taipei';
  return <span>{city}</span>;
}

export default function SearchParamsBoundaryTest() {
  return (
    <Suspense fallback={<span>loading...</span>}>
      <SearchParamsReader />
    </Suspense>
  );
}
