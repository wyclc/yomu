import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getWorkspaceById } from '@/lib/selectors';
import { cities } from '@/mocks/cities';

interface WorkspaceDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function WorkspaceDetailPage({ params }: WorkspaceDetailPageProps) {
  const { id } = await params;
  const workspace = getWorkspaceById(id);

  if (!workspace) {
    notFound();
  }

  const city = cities.find((c) => c.id === workspace.city);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Back link */}
      <Link
        href={`/workspaces?city=${workspace.city}`}
        className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors mb-8"
      >
        ← Back to Workspaces
      </Link>

      {/* Image */}
      <div className="relative w-full h-64 sm:h-80 rounded-2xl overflow-hidden bg-gray-800 mb-8">
        <Image
          src={workspace.image}
          alt={workspace.title}
          fill
          sizes="(max-width: 768px) 100vw, 768px"
          className="object-cover"
          priority
        />
        {workspace.isSponsored && (
          <span className="absolute top-4 left-4 bg-amber-400 text-gray-950 text-xs font-bold px-3 py-1 rounded-full">
            Sponsored
          </span>
        )}
      </div>

      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs font-semibold text-gray-400 bg-gray-800 px-3 py-1 rounded-full capitalize">
            {workspace.type === 'coworking' ? 'Coworking' : 'Café'}
          </span>
          <span className="text-sm font-bold text-white">{workspace.price}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white mb-2">{workspace.title}</h1>
        <p className="text-sm text-gray-400">{city?.name ?? workspace.city}</p>
      </div>

      {/* Key info */}
      <div className="grid sm:grid-cols-2 gap-4 bg-gray-900 rounded-2xl border border-gray-800 p-5 mb-8">
        <KeyInfo label="Type" value={workspace.type === 'coworking' ? 'Coworking Space' : 'Café'} />
        <KeyInfo label="Price" value={workspace.price} />
      </div>

      {/* Amenities */}
      <div className="mb-8">
        <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">Amenities</h2>
        <div className="flex flex-wrap gap-2">
          {workspace.amenities.map((amenity) => (
            <span key={amenity} className="text-sm bg-gray-800 text-gray-300 px-3 py-1 rounded-full">
              {amenity}
            </span>
          ))}
        </div>
      </div>

      {/* Description */}
      <div className="mb-8">
        <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">About</h2>
        <p className="text-gray-300 leading-relaxed">{workspace.description}</p>
      </div>

      {/* CTA — Book a Day Pass links to /result/book-day-pass per PRD */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          href="/result/book-day-pass"
          className="flex-1 bg-amber-400 text-gray-950 font-bold py-3 px-6 rounded-full hover:bg-amber-300 transition-colors text-center"
        >
          Book a Day Pass
        </Link>
        <button
          className="flex-1 border border-gray-700 text-white font-semibold py-3 px-6 rounded-full hover:border-amber-400 transition-colors text-center"
          aria-label="Save this workspace (placeholder — Week 4)"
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
