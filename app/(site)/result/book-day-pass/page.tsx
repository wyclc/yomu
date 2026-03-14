import Link from 'next/link';

export default function BookDayPassResult() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <div className="w-16 h-16 bg-amber-400 text-gray-950 rounded-full flex items-center justify-center mx-auto mb-6">
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.5}
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>
      <h1 className="text-3xl font-black text-white mb-4">Day Pass Booked!</h1>
      <p className="text-gray-400 mb-8 max-w-md mx-auto">
        Your booking is confirmed. Instructions have been sent to your email. We look forward to seeing you!
      </p>
      <Link
        href="/workspaces"
        className="inline-block border border-gray-700 text-white font-bold px-8 py-3 rounded-full hover:border-amber-400 transition-colors"
      >
        Back to Workspaces
      </Link>
    </div>
  );
}
