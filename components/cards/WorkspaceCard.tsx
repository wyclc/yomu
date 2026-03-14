import SafeImage from '@/components/ui/SafeImage';
import Link from 'next/link';
import SaveToggle from '@/components/ui/SaveToggle';
import type { Workspace } from '@/types/workspace';

interface WorkspaceCardProps {
  workspace: Workspace;
}

export default function WorkspaceCard({ workspace }: WorkspaceCardProps) {
  return (
    <Link
      href={`/workspaces/${workspace.id}`}
      className="group flex flex-col rounded-2xl border border-gray-800 bg-gray-900 overflow-hidden hover:border-amber-400 transition-all duration-200"
    >
      {/* Image */}
      <div className="relative h-44 bg-gray-800 overflow-hidden">
        <SafeImage
          src={workspace.image}
          alt={workspace.title}
          fill
          sizes="(max-width: 640px) 100vw, 50vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {workspace.isSponsored && (
          <span className="absolute top-3 left-3 bg-amber-400 text-gray-950 text-xs font-bold px-2 py-0.5 rounded-full">
            Sponsored
          </span>
        )}
        <SaveToggle id={workspace.id} variant="card" />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col gap-2 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs text-gray-500 font-medium capitalize">
            {workspace.type === 'coworking' ? 'Coworking' : 'Café'}
          </p>
          <span className="text-xs font-bold text-white shrink-0">{workspace.price}</span>
        </div>
        <h3 className="text-base font-bold text-white leading-tight group-hover:text-amber-400 transition-colors line-clamp-2">
          {workspace.title}
        </h3>
        <p className="text-sm text-gray-400 line-clamp-2 leading-relaxed">
          {workspace.description}
        </p>
        {workspace.amenities.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-1">
            {workspace.amenities.slice(0, 3).map((amenity) => (
              <span
                key={amenity}
                className="text-xs bg-gray-800 text-gray-300 px-2 py-0.5 rounded-full"
              >
                {amenity}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
