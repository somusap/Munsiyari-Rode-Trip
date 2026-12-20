/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  ChecklistItem,
  DEFAULT_CHECKLIST,
  ITINERARY_DAYS,
  LOCAL_HIGHLIGHTS,
  LocalHighlight,
  ROUTE_STOPS,
} from './data/routeData';
import { RouteMap } from './components/RouteMap';
import { ElevationProfile } from './components/ElevationProfile';
import { StopDetailPanel } from './components/StopDetailPanel';
import { ItineraryView } from './components/ItineraryView';
import { HighlightsView } from './components/HighlightsView';
import { ChecklistView } from './components/ChecklistView';
import { TripEstimatorDrawer } from './components/TripEstimatorDrawer';

type ViewTab = 'map' | 'itinerary' | 'highlights' | 'checklist';

const STORAGE_KEYS = {
  checklist: 'noida_munsiyari_checklist_v1',
  dayNotes: 'noida_munsiyari_day_notes_v1',
  dayTimes: 'noida_munsiyari_day_times_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ViewTab>('map');
  const [selectedStopId, setSelectedStopId] = useState<string>('munsiyari');
  const [hoveredStopId, setHoveredStopId] = useState<string | null>(null);
  const [routeFocus, setRouteFocus] = useState<'all' | 'outbound' | 'return'>('all');
  const [plannerOpen, setPlannerOpen] = useState(false);
  const [activeHighlightId, setActiveHighlightId] = useState<string | null>(null);

  const [checklist, setChecklist] = useState<ChecklistItem[]>(() =>
    readStorage(STORAGE_KEYS.checklist, DEFAULT_CHECKLIST)
  );
  const [dayNotes, setDayNotes] = useState<Record<number, string>>(() =>
    readStorage(STORAGE_KEYS.dayNotes, {})
  );
  const [dayStartTimes, setDayStartTimes] = useState<Record<number, string>>(() =>
    readStorage(STORAGE_KEYS.dayTimes, {})
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.checklist, JSON.stringify(checklist));
    } catch {
      // ignore storage quota errors
    }
  }, [checklist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.dayNotes, JSON.stringify(dayNotes));
    } catch {
      // ignore
    }
  }, [dayNotes]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.dayTimes, JSON.stringify(dayStartTimes));
    } catch {
      // ignore
    }
  }, [dayStartTimes]);

  const selectedIndex = Math.max(
    0,
    ROUTE_STOPS.findIndex((s) => s.id === selectedStopId)
  );
  const selectedStop = ROUTE_STOPS[selectedIndex];

  const handleSelectHighlight = (highlight: LocalHighlight) => {
    setActiveHighlightId(highlight.id);
    setActiveTab('highlights');
    window.setTimeout(() => {
      const el = document.getElementById(`highlight-${highlight.id}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
  };

  const handleToggleChecklistItem = (id: string) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  const handleAddChecklistItem = (
    label: string,
    category: ChecklistItem['category'],
    essential: boolean
  ) => {
    const newItem: ChecklistItem = {
      id: `custom-${Date.now()}`,
      category,
      label,
      essential,
      checked: false,
    };
    setChecklist((prev) => [newItem, ...prev]);
  };

  const handleDeleteChecklistItem = (id: string) => {
    setChecklist((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetChecklist = () => {
    setChecklist(DEFAULT_CHECKLIST);
  };

  const handleResetNotes = () => {
    setDayNotes({});
    setDayStartTimes({});
  };

  const navItems: Array<{ id: ViewTab; label: string }> = [
    { id: 'map', label: 'Route Map' },
    { id: 'itinerary', label: 'Itinerary' },
    { id: 'highlights', label: 'Highlights' },
    { id: 'checklist', label: 'Checklist' },
  ];

  return (
    <div className="min-h-screen topo-canvas flex flex-col">
      {/* Top Bar — Strict 3-zone contract: Wordmark | 4 single-line links | 1 primary CTA */}
      <header className="sticky top-0 z-30 bg-[#F4EEE2]/95 backdrop-blur-sm border-b border-[#DDD2BE] no-print">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-element brand wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('map')}
            className="font-serif text-lg sm:text-xl font-bold tracking-tight text-[#1F2429] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C8683C] rounded"
          >
            Noida to Munsiyari
          </button>

          {/* Zone 2: Clean single-line text nav links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors border-b-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C8683C] ${
                    active
                      ? 'text-[#1F2429] border-[#C8683C]'
                      : 'text-[#5A5750] border-transparent hover:text-[#1F2429] hover:border-[#C8683C]/40'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary CTA */}
          <button
            type="button"
            onClick={() => setPlannerOpen(true)}
            className="px-4 py-2 text-xs font-medium bg-[#1F2429] text-[#FAF6EE] rounded hover:bg-[#32383F] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8683C]"
          >
            Plan Trip
          </button>
        </div>

        {/* Compact mobile navigation row keeping combined height tight */}
        <nav
          className="md:hidden flex items-center gap-5 px-4 pb-2.5 overflow-x-auto border-t border-[#E6DCC8]/70 pt-2"
          aria-label="Mobile navigation"
        >
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`text-xs font-medium whitespace-nowrap shrink-0 pb-0.5 border-b-2 ${
                  active
                    ? 'text-[#1F2429] border-[#C8683C]'
                    : 'text-[#5A5750] border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-8 pt-6 sm:pt-10 pb-16">
        {activeTab === 'map' && (
          <div className="space-y-8 sm:space-y-10">
            {/* Editorial Poster Masthead reproducing the image header faithfully */}
            <div className="text-center pb-5 border-b border-[#D8CCB5]">
              <h1
                className="font-serif font-bold text-[#1F2429] tracking-[0.015em] leading-[1.08] text-balance"
                style={{ fontSize: 'clamp(1.75rem, 3.8vw, 3.35rem)' }}
              >
                NOIDA TO MUNSIYARI — ROAD TRIP ROUTE PLAN
              </h1>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-[13px] font-medium text-[#5A5750] tabular-nums">
                <span>588 km Drive to Munsiyari</span>
                <span aria-hidden="true">·</span>
                <span>21 km Roadhead &amp; Ridge Trek to Zero Point</span>
                <span aria-hidden="true">·</span>
                <span>Peak Altitude 4,000 m</span>
                <span aria-hidden="true">·</span>
                <span>Overnight Kichha · Final Stay Naina Homestay</span>
              </div>
            </div>

            {/* Primary Cartographic Sheet containing Route Map + Elevation Profile */}
            <div className="space-y-8 sm:space-y-10">
              <RouteMap
                stops={ROUTE_STOPS}
                selectedStopId={selectedStopId}
                hoveredStopId={hoveredStopId}
                routeFocus={routeFocus}
                onSelectStop={(id) => setSelectedStopId(id)}
                onHoverStop={setHoveredStopId}
                onToggleRouteFocus={setRouteFocus}
                onSelectHighlight={handleSelectHighlight}
                highlights={LOCAL_HIGHLIGHTS}
              />

              <hr className="border-[#D8CCB5]" />

              <ElevationProfile
                stops={ROUTE_STOPS}
                selectedStopId={selectedStopId}
                hoveredStopId={hoveredStopId}
                onSelectStop={(id) => setSelectedStopId(id)}
                onHoverStop={setHoveredStopId}
              />
            </div>

            {/* Synchronized Field Guide for the Selected Stop */}
            <StopDetailPanel
              stop={selectedStop}
              stopIndex={selectedIndex}
              totalStops={ROUTE_STOPS.length}
              onPrev={() => {
                if (selectedIndex > 0) setSelectedStopId(ROUTE_STOPS[selectedIndex - 1].id);
              }}
              onNext={() => {
                if (selectedIndex < ROUTE_STOPS.length - 1) {
                  setSelectedStopId(ROUTE_STOPS[selectedIndex + 1].id);
                }
              }}
            />

            {/* Clean Stage & Waypoint Ledger Table */}
            <section aria-label="Full waypoint distance table" className="pt-2">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#D8CCB5]">
                <h2 className="font-condensed text-2xl font-bold uppercase tracking-wide text-[#1F2429]">
                  Waypoint Distance Ledger
                </h2>
                <span className="text-xs text-[#6B665D]">
                  Click any row to highlight the stop on the route map above.
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm tabular-nums">
                  <thead>
                    <tr className="border-b border-[#D8CCB5] text-[11px] font-semibold text-[#6B665D] uppercase tracking-wider">
                      <th className="py-3 pr-4">Stop</th>
                      <th className="py-3 px-4">Day</th>
                      <th className="py-3 px-4">Leg</th>
                      <th className="py-3 px-4">Cumulative</th>
                      <th className="py-3 px-4">Elevation</th>
                      <th className="py-3 pl-4 hidden md:table-cell">Est. Time</th>
                      <th className="py-3 pl-4 hidden lg:table-cell">Corridor</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E4DAC7]">
                    {ROUTE_STOPS.map((stop) => {
                      const active = stop.id === selectedStopId;
                      return (
                        <tr
                          key={stop.id}
                          onClick={() => {
                            setSelectedStopId(stop.id);
                            window.scrollTo({ top: 140, behavior: 'smooth' });
                          }}
                          className={`cursor-pointer transition-colors ${
                            active
                              ? 'bg-[#C8683C]/12 text-[#1F2429]'
                              : 'hover:bg-[#EBE3D3]/60 text-[#383C40]'
                          }`}
                        >
                          <td className="py-3 pr-4 font-medium text-[#1F2429] whitespace-nowrap">
                            {stop.name}
                            {stop.badge?.type === 'overnight' && (
                              <span className="text-xs text-[#A64F27] font-normal ml-2">
                                · Overnight
                              </span>
                            )}
                            {stop.badge?.type === 'final' && (
                              <span className="text-xs text-[#2F4234] font-normal ml-2">
                                · Naina Homestay
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-4 whitespace-nowrap">Day {stop.day}</td>
                          <td className="py-3 px-4 whitespace-nowrap text-[#A64F27] font-medium">
                            {stop.legKm === 0 ? '—' : stop.legLabel ?? `${stop.legKm} km`}
                          </td>
                          <td className="py-3 px-4 whitespace-nowrap">{stop.cumulativeKm} km</td>
                          <td className="py-3 px-4 whitespace-nowrap">{stop.elevation.toLocaleString()} m</td>
                          <td className="py-3 pl-4 hidden md:table-cell whitespace-nowrap text-[#5A5750]">
                            {stop.driveTimeFromPrev}
                          </td>
                          <td className="py-3 pl-4 hidden lg:table-cell text-xs text-[#6B665D]">
                            {stop.highway}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'itinerary' && (
          <ItineraryView
            days={ITINERARY_DAYS}
            dayNotes={dayNotes}
            dayStartTimes={dayStartTimes}
            onUpdateNote={(day, note) => setDayNotes((prev) => ({ ...prev, [day]: note }))}
            onUpdateStartTime={(day, time) => setDayStartTimes((prev) => ({ ...prev, [day]: time }))}
            onResetAll={handleResetNotes}
          />
        )}

        {activeTab === 'highlights' && (
          <HighlightsView
            highlights={LOCAL_HIGHLIGHTS}
            activeHighlightId={activeHighlightId}
          />
        )}

        {activeTab === 'checklist' && (
          <ChecklistView
            items={checklist}
            onToggleItem={handleToggleChecklistItem}
            onAddItem={handleAddChecklistItem}
            onDeleteItem={handleDeleteChecklistItem}
            onResetChecklist={handleResetChecklist}
          />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#D8CCB5] bg-[#EFE7D7]/60 no-print">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5A5750]">
          <p className="tabular-nums">
            Noida to Munsiyari Route Plan · Return via Rudrapur &amp; Kichha · Peak 4,000 m Zero Point
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setPlannerOpen(true)}
              className="hover:text-[#1F2429] transition-colors cursor-pointer"
            >
              Budget Estimator
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="hover:text-[#1F2429] transition-colors cursor-pointer"
            >
              Print Route Sheet
            </button>
          </div>
        </div>
      </footer>

      {/* Slide-over Fuel & Trip Budget Estimator */}
      <TripEstimatorDrawer open={plannerOpen} onClose={() => setPlannerOpen(false)} />
    </div>
  );
}
