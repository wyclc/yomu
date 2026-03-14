import Link from 'next/link';
import { resolveCityId } from '@/store/city-store';
import { cities } from '@/mocks/cities';
import {
  getEventsByCity,
  getServicesByCity,
  getOffersByCity,
  getWorkspacesByCity,
} from '@/lib/selectors';
import CitySelector from '@/components/city/CitySelector';

interface ExplorePageProps {
  searchParams: Promise<{ city?: string }>;
}

export default async function ExplorePage({ searchParams }: ExplorePageProps) {
  const params = await searchParams;
  const cityId = resolveCityId(params.city ?? null);
  const city = cities.find((c) => c.id === cityId)!;

  const featuredEvents = getEventsByCity(cityId).slice(0, 2);
  const featuredServices = getServicesByCity(cityId).slice(0, 2);
  const featuredOffers = getOffersByCity(cityId).slice(0, 2);
  const featuredWorkspaces = getWorkspacesByCity(cityId).slice(0, 2);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* City header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-12">
        <div>
          <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-1">
            Exploring
          </p>
          <h1 className="text-3xl sm:text-4xl font-black text-white">
            {city.name}, {city.country}
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Showing events, services, offers &amp; workspaces in {city.name}
          </p>
        </div>
        <CitySelector />
      </div>

      {/* ── Featured Events ── */}
      <ExploreSection
        title="Featured Events"
        seeAllHref={`/events?city=${cityId}`}
        isEmpty={featuredEvents.length === 0}
      >
        {featuredEvents.map((item) => (
          <ExploreCard
            key={item.id}
            href={`/events/${item.id}`}
            image={item.image}
            title={item.title}
            meta={`${item.date} · ${item.location}`}
            description={item.description}
            tags={item.tags}
          />
        ))}
      </ExploreSection>

      {/* ── Useful Services ── */}
      <ExploreSection
        title="Useful Services"
        seeAllHref={`/services?city=${cityId}`}
        isEmpty={featuredServices.length === 0}
      >
        {featuredServices.map((item) => (
          <ExploreCard
            key={item.id}
            href={`/services/${item.id}`}
            image={item.image}
            title={item.title}
            meta={`${item.serviceType} · ${item.area}`}
            description={item.description}
            tags={item.tags}
          />
        ))}
      </ExploreSection>

      {/* ── Local Offers ── */}
      <ExploreSection
        title="Local Offers"
        seeAllHref={`/offers?city=${cityId}`}
        isEmpty={featuredOffers.length === 0}
      >
        {featuredOffers.map((item) => (
          <ExploreCard
            key={item.id}
            href={`/offers/${item.id}`}
            image={item.image}
            title={item.title}
            meta={`${item.merchant} · Valid until ${item.validUntil}`}
            description={item.description}
            badge={item.isSponsored ? 'Sponsored' : undefined}
            tags={[item.discount]}
          />
        ))}
      </ExploreSection>

      {/* ── Workspaces ── */}
      <ExploreSection
        title="Workspaces"
        seeAllHref={`/workspaces?city=${cityId}`}
        isEmpty={featuredWorkspaces.length === 0}
      >
        {featuredWorkspaces.map((item) => (
          <ExploreCard
            key={item.id}
            href={`/workspaces/${item.id}`}
            image={item.image}
            title={item.title}
            meta={`${item.type === 'coworking' ? 'Coworking' : 'Café'} · ${item.price}`}
            description={item.description}
            badge={item.isSponsored ? 'Sponsored' : undefined}
            tags={item.amenities.slice(0, 3)}
          />
        ))}
      </ExploreSection>
    </div>
  );
}

/* ── Sub-components ── */

interface ExploreSectionProps {
  title: string;
  seeAllHref: string;
  isEmpty: boolean;
  children: React.ReactNode;
}

function ExploreSection({ title, seeAllHref, isEmpty, children }: ExploreSectionProps) {
  return (
    <section className="mb-14">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">{title}</h2>
        <Link
          href={seeAllHref}
          className="text-sm text-amber-400 font-semibold hover:text-amber-300 transition-colors"
        >
          See All →
        </Link>
      </div>
      {isEmpty ? (
        <div className="rounded-2xl border border-gray-800 bg-gray-900 py-12 text-center">
          <p className="text-gray-500 text-sm">No {title.toLowerCase()} available in this city yet.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-5">{children}</div>
      )}
    </section>
  );
}

interface ExploreCardProps {
  href: string;
  image: string;
  title: string;
  meta: string;
  description: string;
  tags?: string[];
  badge?: string;
}

function ExploreCard({ href, image, title, meta, description, tags, badge }: ExploreCardProps) {
  return (
    <Link
      href={href}
      className="group flex flex-col rounded-2xl border border-gray-800 bg-gray-900 overflow-hidden hover:border-amber-400 transition-all duration-200"
    >
      {/* Image */}
      <div className="relative h-44 bg-gray-800 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {badge && (
          <span className="absolute top-3 left-3 bg-amber-400 text-gray-950 text-xs font-bold px-2 py-0.5 rounded-full">
            {badge}
          </span>
        )}
      </div>
      {/* Content */}
      <div className="p-5 flex flex-col gap-2 flex-1">
        <p className="text-xs text-gray-500 font-medium">{meta}</p>
        <h3 className="text-base font-bold text-white leading-tight group-hover:text-amber-400 transition-colors line-clamp-2">
          {title}
        </h3>
        <p className="text-sm text-gray-400 line-clamp-2 leading-relaxed">{description}</p>
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-1">
            {tags.map((tag) => (
              <span key={tag} className="text-xs bg-gray-800 text-gray-300 px-2 py-0.5 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
