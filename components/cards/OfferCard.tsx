import SafeImage from '@/components/ui/SafeImage';
import Link from 'next/link';
import SaveToggle from '@/components/ui/SaveToggle';
import type { Offer } from '@/types/offer';

interface OfferCardProps {
  offer: Offer;
}

export default function OfferCard({ offer }: OfferCardProps) {
  return (
    <Link
      href={`/offers/${offer.id}`}
      className="group flex flex-col rounded-2xl border border-gray-800 bg-gray-900 overflow-hidden hover:border-amber-400 transition-all duration-200"
    >
      {/* Image */}
      <div className="relative h-44 bg-gray-800 overflow-hidden">
        <SafeImage
          src={offer.image}
          alt={offer.title}
          fill
          sizes="(max-width: 640px) 100vw, 50vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {offer.isSponsored && (
          <span className="absolute top-3 left-3 bg-amber-400 text-gray-950 text-xs font-bold px-2 py-0.5 rounded-full">
            Sponsored
          </span>
        )}
        <SaveToggle id={offer.id} variant="card" />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col gap-2 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs text-gray-500 font-medium">{offer.merchant}</p>
          <span className="text-xs font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-full shrink-0">
            {offer.discount}
          </span>
        </div>
        <h3 className="text-base font-bold text-white leading-tight group-hover:text-amber-400 transition-colors line-clamp-2">
          {offer.title}
        </h3>
        <p className="text-sm text-gray-400 line-clamp-2 leading-relaxed">
          {offer.description}
        </p>
        <p className="text-xs text-gray-600 mt-1">Valid until {offer.validUntil}</p>
      </div>
    </Link>
  );
}
