import { resolveCityId } from '@/store/city-store';
import { cities } from '@/mocks/cities';
import { getWorkspacesByCity } from '@/lib/selectors';
import WorkspaceCard from '@/components/cards/WorkspaceCard';
import EmptyState from '@/components/feedback/EmptyState';
import CitySelector from '@/components/city/CitySelector';

interface WorkspacesPageProps {
  searchParams: Promise<{ city?: string }>;
}

export default async function WorkspacesPage({ searchParams }: WorkspacesPageProps) {
  const params = await searchParams;
  const cityId = resolveCityId(params.city ?? null);
  const city = cities.find((c) => c.id === cityId)!;
  const workspaces = getWorkspacesByCity(cityId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
        <div>
          <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-1">
            Workspaces
          </p>
          <h1 className="text-3xl sm:text-4xl font-black text-white">
            Workspaces in {city.name}
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            {workspaces.length} workspace{workspaces.length !== 1 ? 's' : ''} found
          </p>
        </div>
        <CitySelector />
      </div>

      {/* Cards or Empty */}
      {workspaces.length === 0 ? (
        <EmptyState
          title="No workspaces in this city yet"
          description="Try switching to another city to find co-working spots."
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-5">
          {workspaces.map((workspace) => (
            <WorkspaceCard key={workspace.id} workspace={workspace} />
          ))}
        </div>
      )}
    </div>
  );
}
