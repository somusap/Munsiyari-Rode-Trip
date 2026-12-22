import React from 'react';
import { ChevronLeft, ChevronRight, Mountain } from 'lucide-react';
import { RouteStop } from '../data/routeData';

interface StopDetailPanelProps {
  stop: RouteStop;
  stopIndex: number;
  totalStops: number;
  onPrev: () => void;
  onNext: () => void;
}

const stageLabels: Record<RouteStop['stage'], string> = {
  plains: 'Gangetic Plains',
  foothills: 'Terai Foothills',
  'mid-himalaya': 'Kumaon Mid-Himalaya',
  'high-pass': 'High Mountain Pass',
  trek: 'Alpine Ridge Trek',
};

export const StopDetailPanel: React.FC<StopDetailPanelProps> = ({
  stop,
  stopIndex,
  totalStops,
  onPrev,
  onNext,
}) => {
  return (
    <article
      aria-label={`Field guide for ${stop.name}`}
      className="bg-[#FAF6EE] border border-[#DDD2BE] rounded-lg overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left editorial content column */}
        <div className={`${stop.image ? 'lg:col-span-7' : 'lg:col-span-12'} p-6 sm:p-8 flex flex-col justify-between gap-6`}>
          <div>
            {/* Quiet unboxed metadata line */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#5A5750] tabular-nums">
                <span>Stop {String(stopIndex + 1).padStart(2, '0')} of {totalStops}</span>
                <span aria-hidden="true">·</span>
                <span>Day {stop.day}</span>
                <span aria-hidden="true">·</span>
                <span>{stageLabels[stop.stage]}</span>
                {stop.badge && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#A64F27] font-semibold">
                      {stop.badge.type === 'overnight' ? 'Overnight Stay · Vivek Hotel' : 'Base Stay: Brahm Kamal Lodge'}
                    </span>
                  </>
                )}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={onPrev}
                  disabled={stopIndex === 0}
                  aria-label="Previous stop"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#1F2429] border border-[#D4C7AF] rounded hover:bg-[#EBE3D3] disabled:opacity-35 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C8683C]"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  disabled={stopIndex === totalStops - 1}
                  aria-label="Next stop"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#1F2429] border border-[#D4C7AF] rounded hover:bg-[#EBE3D3] disabled:opacity-35 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C8683C]"
                >
                  Next
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2429] tracking-tight text-balance">
              {stop.name}
            </h3>

            {/* 4-column hairline stat strip */}
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 my-4 border-y border-[#E2D8C6] tabular-nums">
              <div>
                <dt className="text-[11px] font-medium text-[#6B665D]">Elevation</dt>
                <dd className="font-condensed text-xl font-semibold text-[#1F2429] mt-0.5">
                  {stop.elevation.toLocaleString()} m
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium text-[#6B665D]">From Noida</dt>
                <dd className="font-condensed text-xl font-semibold text-[#1F2429] mt-0.5">
                  {stop.cumulativeKm} km
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium text-[#6B665D]">Leg Distance</dt>
                <dd className="font-condensed text-xl font-semibold text-[#C8683C] mt-0.5">
                  {stop.legKm === 0 ? 'Start' : stop.legLabel ?? `${stop.legKm} km`}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium text-[#6B665D]">Est. Time</dt>
                <dd className="font-condensed text-xl font-semibold text-[#1F2429] mt-0.5">
                  {stop.driveTimeFromPrev}
                </dd>
              </div>
            </dl>

            <p className="text-[15px] leading-relaxed text-[#383C40] max-w-[66ch]">
              {stop.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-[#E2D8C6]">
            <div>
              <h4 className="font-condensed text-sm font-semibold tracking-wide text-[#1F2429] uppercase mb-2">
                Route Notes
              </h4>
              <ul className="space-y-1.5 text-[13px] leading-snug text-[#4A4E52]">
                {stop.tips.map((tip, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-[#C8683C] font-semibold shrink-0" aria-hidden="true">—</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-condensed text-sm font-semibold tracking-wide text-[#1F2429] uppercase mb-2">
                Road &amp; Provisions
              </h4>
              <p className="text-[13px] leading-snug text-[#4A4E52] mb-2">
                <strong className="text-[#1F2429] font-semibold">Corridor:</strong> {stop.highway}
              </p>
              <p className="text-[13px] leading-snug text-[#4A4E52]">
                <strong className="text-[#1F2429] font-semibold">Food &amp; Fuel:</strong> {stop.foodAndFuel}
              </p>
            </div>
          </div>
        </div>

        {/* Optional editorial photograph column for major scenic landmarks */}
        {stop.image && (
          <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-[#263038] flex flex-col">
            <img
              src={stop.image}
              alt={stop.imageCaption ?? stop.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover lg:absolute lg:inset-0"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5">
              <p className="text-xs leading-relaxed text-[#FAF6EE] font-sans">
                {stop.imageCaption}
              </p>
            </div>
            {/* Zero-broken-image fallback hidden behind img if loading fails */}
            <noscript>
              <div className="p-6 flex items-center justify-center text-[#FAF6EE] gap-2">
                <Mountain className="w-5 h-5" />
                <span>{stop.name}</span>
              </div>
            </noscript>
          </div>
        )}
      </div>
    </article>
  );
};
