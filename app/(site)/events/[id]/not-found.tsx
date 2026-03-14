import Link from 'next/link';

export default function EventNotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <p className="text-5xl mb-6">🔍</p>
      <h1 className="text-2xl font-black text-white mb-2">Event Not Found</h1>
      <p className="text-gray-400 mb-8">
        The event you&apos;re looking for doesn&apos;t exist or may have been removed.
      </p>
      <Link
        href="/events"
        className="inline-block bg-amber-400 text-gray-950 font-bold px-6 py-3 rounded-full hover:bg-amber-300 transition-colors"
      >
        Browse All Events
      </Link>
    </div>
  );
}
