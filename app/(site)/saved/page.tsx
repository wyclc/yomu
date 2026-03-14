'use client';

import { useSaved } from '@/store/saved-store';
import { events } from '@/mocks/events';
import { services } from '@/mocks/services';
import { offers } from '@/mocks/offers';
import { workspaces } from '@/mocks/workspaces';
import EventCard from '@/components/cards/EventCard';
import ServiceCard from '@/components/cards/ServiceCard';
import OfferCard from '@/components/cards/OfferCard';
import WorkspaceCard from '@/components/cards/WorkspaceCard';
import EmptyState from '@/components/feedback/EmptyState';
import { useEffect, useState } from 'react';

/**
 * Saved page — Client Component.
 * Reads savedIds from context (localStorage hydrated) and renders saved items.
 */
export default function SavedPage() {
  const { savedIds } = useSaved();
  const [isMounted, setIsMounted] = useState(false);

  // Avoid hydration mismatch by waiting for mount
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null; // or a skeleton loader
  }

  // Filter items that are in savedIds
  const savedEvents = events.filter((e) => savedIds.has(e.id));
  const savedServices = services.filter((s) => savedIds.has(s.id));
  const savedOffers = offers.filter((o) => savedIds.has(o.id));
  const savedWorkspaces = workspaces.filter((w) => savedIds.has(w.id));

  const totalSaved =
    savedEvents.length + savedServices.length + savedOffers.length + savedWorkspaces.length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-black text-white mb-2">Saved</h1>
        <p className="text-gray-400 text-sm">
          {totalSaved} item{totalSaved !== 1 ? 's' : ''} saved
        </p>
      </div>

      {totalSaved === 0 ? (
        <EmptyState
          title="Nothing saved yet"
          description="Click the heart icon on any event, service, offer, or workspace to save it here."
        />
      ) : (
        <div className="flex flex-col gap-12">
          {savedEvents.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-white mb-6">Events</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {savedEvents.map((item) => (
                  <EventCard key={item.id} event={item} />
                ))}
              </div>
            </section>
          )}

          {savedServices.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-white mb-6">Services</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {savedServices.map((item) => (
                  <ServiceCard key={item.id} service={item} />
                ))}
              </div>
            </section>
          )}

          {savedOffers.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-white mb-6">Offers</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {savedOffers.map((item) => (
                  <OfferCard key={item.id} offer={item} />
                ))}
              </div>
            </section>
          )}

          {savedWorkspaces.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-white mb-6">Workspaces</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {savedWorkspaces.map((item) => (
                  <WorkspaceCard key={item.id} workspace={item} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
