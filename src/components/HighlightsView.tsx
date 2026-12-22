import React, { useState } from 'react';
import { Mountain } from 'lucide-react';
import { LocalHighlight, PHOTOS } from '../data/routeData';

interface HighlightsViewProps {
  highlights: LocalHighlight[];
  activeHighlightId?: string | null;
}

const CATEGORIES: Array<'All' | LocalHighlight['category']> = [
  'All',
  'Village',
  'Culture',
  'Nature',
  'Temple',
  'Viewpoint',
];

export const HighlightsView: React.FC<HighlightsViewProps> = ({ highlights, activeHighlightId }) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | LocalHighlight['category']>('All');

  const filtered =
    selectedCategory === 'All'
      ? highlights
      : highlights.filter((h) => h.category === selectedCategory);

  return (
    <section aria-label="Local highlights around Munsiyari" className="space-y-10">
      {/* Editorial Hero Feature matching the poster's final stay highlight */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 bg-[#FAF6EE] border border-[#DDD2BE] rounded-lg overflow-hidden items-stretch">
        <div className="lg:col-span-7 relative min-h-[280px] sm:min-h-[360px] bg-[#263038]">
          <img
            src={PHOTOS.panchachuli}
            alt="Sunrise over the five snow-capped Panchachuli peaks seen from a stone terrace homestay in Munsiyari"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover lg:absolute lg:inset-0"
          />
        </div>
        <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-center gap-4">
          <div className="text-xs font-medium text-[#A64F27] tabular-nums">
            Base Stay · Munsyari-Madkot Rd · 2,200 m · ₹1,300/room (26 Dec – 2 Jan)
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2429] leading-tight text-balance">
            Brahm Kamal Lodge &amp; Trip Sightseeing
          </h2>
          <p className="text-[15px] leading-relaxed text-[#4A4E52]">
            Anchored along Munsyari-Madkot Rd beneath the Panchachuli massif, the base stay gives direct access to Madkot hot springs, Lilam, Birthi Falls, Kalamuni Pass, local waterfalls, and Nanak Mata en route via Banbasa.
          </p>
          <dl className="grid grid-cols-3 gap-4 pt-4 mt-1 border-t border-[#E2D8C6] tabular-nums">
            <div>
              <dt className="text-[11px] text-[#6B665D]">Sights</dt>
              <dd className="font-condensed text-xl font-semibold text-[#1F2429]">{highlights.length} Spots</dd>
            </div>
            <div>
              <dt className="text-[11px] text-[#6B665D]">Local Loop</dt>
              <dd className="font-condensed text-xl font-semibold text-[#1F2429]">205 km</dd>
            </div>
            <div>
              <dt className="text-[11px] text-[#6B665D]">Peak View</dt>
              <dd className="font-condensed text-xl font-semibold text-[#1F2429]">6,904 m</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Category Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#D8CCB5]">
        <div>
          <h3 className="font-condensed text-2xl font-bold uppercase tracking-wide text-[#1F2429]">
            Local Highlights Directory
          </h3>
          <p className="text-xs text-[#5A5750] mt-1">
            All {highlights.length} grouped sightseeing spots from your updated trip checklist (including Nanak Mata en route).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#E9E0CE] rounded-md self-start sm:self-auto">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#C8683C] ${
                  active
                    ? 'bg-[#FAF6EE] text-[#1F2429] shadow-xs'
                    : 'text-[#5A5750] hover:text-[#1F2429]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Clean editorial grid — zero pill badge clutter */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => {
          const isHighlighted = activeHighlightId === item.id;
          return (
            <article
              key={item.id}
              id={`highlight-${item.id}`}
              className={`bg-[#FAF6EE] border rounded-lg overflow-hidden flex flex-col transition-colors ${
                isHighlighted ? 'border-[#C8683C]' : 'border-[#DDD2BE]'
              }`}
            >
              {item.image ? (
                <div className="aspect-[4/3] w-full bg-[#263038] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="aspect-[4/3] w-full bg-[#EAE1CF] flex flex-col items-center justify-center p-6 text-center border-b border-[#DDD2BE]">
                  <Mountain className="w-8 h-8 text-[#58635A] mb-2" strokeWidth={1.5} />
                  <span className="font-condensed text-sm tracking-widest uppercase text-[#58635A]">
                    {item.category} · Johar Valley
                  </span>
                </div>
              )}

              <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#6B665D] mb-1.5 tabular-nums">
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.distanceLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.bestTime}</span>
                  </div>
                  <h4 className="font-serif text-xl font-bold text-[#1F2429]">
                    {item.name}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#4A4E52] mt-2">
                    {item.summary}
                  </p>
                </div>
                <p className="text-xs leading-relaxed text-[#5A5750] pt-3 border-t border-[#E2D8C6]">
                  <strong className="text-[#1F2429] font-semibold">Tip:</strong> {item.tip}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
