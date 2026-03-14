import Link from 'next/link';

export default function WorkspaceNotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <p className="text-5xl mb-6">🔍</p>
      <h1 className="text-2xl font-black text-white mb-2">Workspace Not Found</h1>
      <p className="text-gray-400 mb-8">
        The workspace you&apos;re looking for doesn&apos;t exist or may be no longer available.
      </p>
      <Link
        href="/workspaces"
        className="inline-block bg-amber-400 text-gray-950 font-bold px-6 py-3 rounded-full hover:bg-amber-300 transition-colors"
      >
        Browse All Workspaces
      </Link>
    </div>
  );
}
