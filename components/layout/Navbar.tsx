'use client';

import Link from 'next/link';
import { useState } from 'react';
import CitySelector from '@/components/city/CitySelector';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Explore', href: '/explore' },
  { label: 'Events', href: '/events' },
  { label: 'Services', href: '/services' },
  { label: 'Local Offers', href: '/offers' },
  { label: 'Workspaces', href: '/workspaces' },
  { label: 'Saved', href: '/saved' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-gray-950 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="text-xl font-black tracking-tight text-white hover:opacity-80 transition-opacity">
              YO<span className="text-amber-400">MOO</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-gray-300 hover:text-white transition-colors font-medium border-transparent border-b-2 hover:border-amber-400 py-2"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side — CitySelector + Partners CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <CitySelector redirect="/explore" />
            <Link
              href="/partners"
              className="text-sm font-semibold bg-amber-400 text-gray-950 px-4 py-1.5 rounded-full hover:bg-amber-300 transition-colors"
            >
              For Partners
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            id="mobile-menu-toggle"
            aria-label="Toggle mobile menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((prev) => !prev)}
            className="lg:hidden flex flex-col gap-1.5 p-2 group"
          >
            <span
              className={`block h-0.5 w-6 bg-white transition-all duration-300 ${isOpen ? 'translate-y-2 rotate-45' : ''}`}
            />
            <span
              className={`block h-0.5 w-6 bg-white transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`}
            />
            <span
              className={`block h-0.5 w-6 bg-white transition-all duration-300 ${isOpen ? '-translate-y-2 -rotate-45' : ''}`}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden border-t border-gray-800 bg-gray-950">
          <nav className="flex flex-col px-4 py-4 gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-sm text-gray-300 hover:text-white hover:bg-gray-800 px-3 py-2 rounded-md transition-colors font-medium"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="px-4 pb-4 flex flex-col gap-3">
            <CitySelector redirect="/explore" />
            <Link
              href="/partners"
              onClick={() => setIsOpen(false)}
              className="text-sm font-semibold text-center bg-amber-400 text-gray-950 px-4 py-2 rounded-full hover:bg-amber-300 transition-colors"
            >
              For Partners
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
