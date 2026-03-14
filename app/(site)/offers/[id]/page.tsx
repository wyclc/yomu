import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getOfferById } from '@/lib/selectors';
import { cities } from '@/mocks/cities';

interface OfferDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function OfferDetailPage({ params }: OfferDetailPageProps) {
  const { id } = await params;
  const offer = getOfferById(id);

  if (!offer) {
    notFound();
  }

  const city = cities.find((c) => c.id === offer.city);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Back link */}
      <Link
        href={`/offers?city=${offer.city}`}
        className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors mb-8"
      >
        ← Back to Local Offers
      </Link>

      {/* Image */}
      <div className="relative w-full h-64 sm:h-80 rounded-2xl overflow-hidden bg-gray-800 mb-8">
        <Image
          src={offer.image}
          alt={offer.title}
          fill
          sizes="(max-width: 768px) 100vw, 768px"
          className="object-cover"
          priority
        />
        {offer.isSponsored && (
          <span className="absolute top-4 left-4 bg-amber-400 text-gray-950 text-xs font-bold px-3 py-1 rounded-full">
            Sponsored
          </span>
        )}
      </div>

      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-sm font-bold text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full">
            {offer.discount}
          </span>
          <span className="text-xs text-gray-500">{offer.merchant}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white mb-2">{offer.title}</h1>
        <p className="text-sm text-gray-400">{city?.name ?? offer.city}</p>
      </div>

      {/* Key info */}
      <div className="grid sm:grid-cols-2 gap-4 bg-gray-900 rounded-2xl border border-gray-800 p-5 mb-8">
        <KeyInfo label="Merchant" value={offer.merchant} />
        <KeyInfo label="Discount" value={offer.discount} />
        <KeyInfo label="Valid Until" value={offer.validUntil} />
        <KeyInfo label="Condition" value={offer.condition} />
      </div>

      {/* Description */}
      <div className="mb-8">
        <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">About This Offer</h2>
        <p className="text-gray-300 leading-relaxed">{offer.description}</p>
      </div>

      {/* CTA */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          href="/result/claim-offer"
          className="flex-1 bg-amber-400 text-gray-950 font-bold py-3 px-6 rounded-full hover:bg-amber-300 transition-colors text-center"
        >
          Claim Offer
        </Link>
        <button
          className="flex-1 border border-gray-700 text-white font-semibold py-3 px-6 rounded-full hover:border-amber-400 transition-colors text-center"
          aria-label="Save this offer (placeholder — Week 4)"
        >
          ♡ Save
        </button>
      </div>
    </div>
  );
}

function KeyInfo({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">{label}</p>
      <p className="text-sm font-semibold text-white">{value}</p>
    </div>
  );
}
