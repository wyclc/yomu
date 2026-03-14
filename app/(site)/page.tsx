import Link from 'next/link';
import { homeCopy } from '@/mocks/copy';

export default function HomePage() {
  const { hero, idea, whatItSolves, target, howItWorks, featuredCategories, footer } = homeCopy;

  return (
    <>
      {/* ── 1. Hero ── */}
      <section className="relative flex flex-col items-center justify-center text-center px-4 py-24 sm:py-36 bg-gradient-to-b from-gray-900 to-gray-950">
        <div className="max-w-3xl mx-auto">
          <p className="text-amber-400 text-sm font-semibold uppercase tracking-widest mb-4">
            For Digital Nomads
          </p>
          <h1 className="text-4xl sm:text-6xl font-black text-white leading-tight mb-6">
            {hero.headline}
          </h1>
          <p className="text-lg sm:text-xl text-gray-400 mb-10 max-w-xl mx-auto">
            {hero.subheadline}
          </p>
          <Link
            href="/explore"
            id="hero-cta"
            className="inline-block bg-amber-400 text-gray-950 font-bold text-base px-8 py-4 rounded-full hover:bg-amber-300 transition-colors shadow-lg shadow-amber-400/20"
          >
            {hero.cta} →
          </Link>
        </div>
      </section>

      {/* ── 2. The Idea ── */}
      <section className="py-20 px-4 bg-gray-950">
        <div className="max-w-4xl mx-auto">
          <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-3">
            {idea.label}
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">
            {idea.heading}
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            {idea.body}
          </p>
        </div>
      </section>

      {/* ── 3. What it Solves ── */}
      <section className="py-20 px-4 bg-gray-900">
        <div className="max-w-4xl mx-auto">
          <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-3">
            {whatItSolves.label}
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-8">
            {whatItSolves.heading}
          </h2>
          <ul className="space-y-4">
            {whatItSolves.points.map((point, i) => (
              <li key={i} className="flex items-start gap-3 text-gray-300 text-base">
                <span className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-amber-400 flex items-center justify-center">
                  <svg className="w-3 h-3 text-gray-950" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 4. The Target ── */}
      <section className="py-20 px-4 bg-gray-950">
        <div className="max-w-4xl mx-auto">
          <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-3">
            {target.label}
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">
            {target.heading}
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            {target.body}
          </p>
        </div>
      </section>

      {/* ── 5. How it Works ── */}
      <section className="py-20 px-4 bg-gray-900">
        <div className="max-w-5xl mx-auto">
          <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-3 text-center">
            {howItWorks.label}
          </p>
          <div className="grid sm:grid-cols-3 gap-8 mt-10">
            {howItWorks.steps.map((step) => (
              <div key={step.number} className="flex flex-col gap-3">
                <span className="text-5xl font-black text-amber-400 opacity-60">
                  {step.number}
                </span>
                <h3 className="text-xl font-bold text-white">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. Featured Categories ── */}
      <section className="py-20 px-4 bg-gray-950">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4 text-center">
            {featuredCategories.heading}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
            {featuredCategories.categories.map((cat) => (
              <Link
                key={cat.id}
                href={cat.href}
                id={`category-${cat.id}`}
                className="group flex flex-col gap-3 p-6 rounded-2xl border border-gray-800 bg-gray-900 hover:border-amber-400 hover:bg-gray-800 transition-all duration-200"
              >
                <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                  {cat.label}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">{cat.description}</p>
                <span className="text-amber-400 text-sm font-semibold mt-auto">
                  Explore →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. Footer ── */}
      <footer className="bg-gray-950 border-t border-gray-800 py-12 px-4">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
          <div>
            <p className="text-xl font-black text-white">
              YO<span className="text-amber-400">MOO</span>
            </p>
            <p className="text-gray-500 text-sm mt-1">{footer.tagline}</p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {footer.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-gray-400 hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="max-w-5xl mx-auto mt-8 border-t border-gray-800 pt-6">
          <p className="text-xs text-gray-600">
            © 2026 YOMOO. This is a demo prototype — all content is mock data.
          </p>
        </div>
      </footer>
    </>
  );
}
