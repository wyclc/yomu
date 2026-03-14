import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getServiceById } from '@/lib/selectors';
import { cities } from '@/mocks/cities';

interface ServiceDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { id } = await params;
  const service = getServiceById(id);

  if (!service) {
    notFound();
  }

  const city = cities.find((c) => c.id === service.city);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Back link */}
      <Link
        href={`/services?city=${service.city}`}
        className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors mb-8"
      >
        ← Back to Services
      </Link>

      {/* Image */}
      <div className="relative w-full h-64 sm:h-80 rounded-2xl overflow-hidden bg-gray-800 mb-8">
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(max-width: 768px) 100vw, 768px"
          className="object-cover"
          priority
        />
      </div>

      {/* Header */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-1.5 mb-3">
          {service.tags.map((tag) => (
            <span key={tag} className="text-xs bg-gray-800 text-gray-300 px-2 py-0.5 rounded-full">
              {tag}
            </span>
          ))}
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white mb-2">{service.title}</h1>
        <p className="text-sm text-gray-400">{city?.name ?? service.city}</p>
      </div>

      {/* Key info */}
      <div className="grid sm:grid-cols-2 gap-4 bg-gray-900 rounded-2xl border border-gray-800 p-5 mb-8">
        <KeyInfo label="Type" value={service.serviceType} />
        <KeyInfo label="Area" value={service.area} />
      </div>

      {/* Description */}
      <div className="mb-8">
        <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">About</h2>
        <p className="text-gray-300 leading-relaxed">{service.description}</p>
      </div>

      {/* CTA */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          className="flex-1 bg-amber-400 text-gray-950 font-bold py-3 px-6 rounded-full hover:bg-amber-300 transition-colors text-center"
          aria-label="Get this service (placeholder)"
        >
          Get Service
        </button>
        <button
          className="flex-1 border border-gray-700 text-white font-semibold py-3 px-6 rounded-full hover:border-amber-400 transition-colors text-center"
          aria-label="Save this service (placeholder — Week 4)"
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
