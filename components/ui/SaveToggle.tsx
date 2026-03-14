'use client';

import { useSaved } from '@/store/saved-store';
import { useCallback } from 'react';

interface SaveToggleProps {
  id: string;
  variant?: 'card' | 'detail';
}

export default function SaveToggle({ id, variant = 'card' }: SaveToggleProps) {
  const { isSaved, toggle } = useSaved();
  const saved = isSaved(id);

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault(); // Prevent navigating when inside a Link
      e.stopPropagation(); // Stop event bubbling
      toggle(id);
    },
    [id, toggle]
  );

  if (variant === 'detail') {
    return (
      <button
        onClick={handleClick}
        className={`flex-1 border font-semibold py-3 px-6 rounded-full transition-colors text-center ${
          saved
            ? 'bg-amber-400 text-gray-950 border-amber-400 hover:bg-amber-300'
            : 'border-gray-700 text-white hover:border-amber-400'
        }`}
        aria-label={saved ? 'Remove from saved' : 'Save for later'}
      >
        {saved ? '♥ Saved' : '♡ Save'}
      </button>
    );
  }

  // Card variant
  return (
    <button
      onClick={handleClick}
      className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-colors ${
        saved
          ? 'bg-amber-400/90 text-gray-950 hover:bg-amber-300'
          : 'bg-black/30 text-white hover:bg-black/50 hover:text-amber-400'
      }`}
      aria-label={saved ? 'Remove from saved' : 'Save for later'}
    >
      <svg
        className="w-4 h-4"
        fill={saved ? 'currentColor' : 'none'}
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={saved ? 1.5 : 2}
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
    </button>
  );
}
