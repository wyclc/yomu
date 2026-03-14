'use client';

export default function PartnersPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-20">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl sm:text-5xl font-black text-white mb-6">
          Partner with YOMOO
        </h1>
        <p className="text-xl text-gray-400">
          Reach thousands of digital nomads looking for the best services, workspaces, and experiences in your city.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-20">
        {/* Model 1 */}
        <div className="bg-gray-900 border border-gray-800 p-8 rounded-2xl flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-amber-400 text-gray-950 rounded-full flex items-center justify-center mb-6">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white mb-4">Event Sponsors</h2>
          <p className="text-gray-400 mb-6">
            Sponsor our community events and get your brand in front of engaged digital nomads.
          </p>
        </div>

        {/* Model 2 */}
        <div className="bg-gray-900 border border-amber-400/50 p-8 rounded-2xl flex flex-col items-center text-center relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-1 bg-amber-400" />
          <div className="w-16 h-16 bg-amber-400 text-gray-950 rounded-full flex items-center justify-center mb-6">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white mb-4">Premium Listing</h2>
          <p className="text-gray-400 mb-6">
            Get highlighted in our directories with a Sponsored badge and priority ranking.
          </p>
        </div>

        {/* Model 3 */}
        <div className="bg-gray-900 border border-gray-800 p-8 rounded-2xl flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-amber-400 text-gray-950 rounded-full flex items-center justify-center mb-6">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white mb-4">Service Integration</h2>
          <p className="text-gray-400 mb-6">
            Integrate your booking or ordering system directly into the YOMOO platform.
          </p>
        </div>
      </div>

      <div className="text-center">
        <button
          className="bg-amber-400 text-gray-950 font-bold px-10 py-4 rounded-full hover:bg-amber-300 transition-colors inline-flex items-center gap-2"
          onClick={() => alert("Partner application form would open here.")}
        >
          Apply to Partner
        </button>
      </div>
    </div>
  );
}
