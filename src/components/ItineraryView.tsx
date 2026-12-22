import React, { useState } from 'react';
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import { DayPlan } from '../data/routeData';

interface ItineraryViewProps {
  days: DayPlan[];
  dayNotes: Record<number, string>;
  dayStartTimes: Record<number, string>;
  onUpdateNote: (day: number, note: string) => void;
  onUpdateStartTime: (day: number, time: string) => void;
  onResetAll: () => void;
}

export const ItineraryView: React.FC<ItineraryViewProps> = ({
  days,
  dayNotes,
  dayStartTimes,
  onUpdateNote,
  onUpdateStartTime,
  onResetAll,
}) => {
  const [expandedDay, setExpandedDay] = useState<number>(1);
  const totalTripKm = days.reduce((acc, d) => acc + d.distanceKm, 0);

  return (
    <section aria-label="Ten-day motorcycle trip itinerary" className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#D8CCB5]">
        <div>
          <p className="text-xs font-medium tracking-wider uppercase text-[#A64F27] tabular-nums">
            25 Dec 2026 – 3 Jan 2027 · 9 Nights
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2429] text-balance mt-1">
            Ten-Day Kumaon Motorcycle Plan
          </h2>
          <p className="text-sm text-[#5A5750] mt-2 tabular-nums">
            {days.length} Days · {totalTripKm.toLocaleString('en-IN')} km full circuit · Stop at Vivek Hotel, Banbasa (₹650) · Base stay at Brahm Kamal Lodge, Munsyari-Madkot Rd (₹1,300)
          </p>
        </div>
        <button
          type="button"
          onClick={onResetAll}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#4A4E52] border border-[#D4C7AF] rounded hover:bg-[#EBE3D3] transition-colors self-start sm:self-auto whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C8683C]"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Notes
        </button>
      </div>

      <div className="divide-y divide-[#D8CCB5] border-y border-[#D8CCB5]">
        {days.map((plan) => {
          const isOpen = expandedDay === plan.day;
          const note = dayNotes[plan.day] ?? plan.defaultNotes;
          const startTime = dayStartTimes[plan.day] ?? plan.defaultStartTime;

          return (
            <div key={plan.day} className="bg-transparent">
              <button
                type="button"
                onClick={() => setExpandedDay(isOpen ? 0 : plan.day)}
                aria-expanded={isOpen}
                className="w-full py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 text-left hover:bg-[#EBE3D3]/45 px-3 -mx-3 rounded transition-colors focus-visible:outline-2 focus-visible:outline-[#C8683C]"
              >
                <div className="flex items-start sm:items-baseline gap-4 min-w-0">
                  <span className="font-condensed text-2xl font-bold text-[#C8683C] tabular-nums whitespace-nowrap shrink-0 w-[78px]">
                    Day {String(plan.day).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1F2429]">
                      {plan.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5A5750] mt-1">
                      {plan.routeSummary}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-6 pl-20 md:pl-0 shrink-0">
                  <div className="text-xs text-[#4A4E52] tabular-nums text-left md:text-right">
                    <div className="font-semibold text-[#1F2429]">{plan.distanceKm} km · {plan.duration}</div>
                    <div className="mt-0.5 text-[#6B665D]">Stay: {plan.nightStay}</div>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#5A5750] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#5A5750] shrink-0" />
                  )}
                </div>
              </button>

              {isOpen && (
                <div className="pb-7 pt-2 pl-3 sm:pl-[94px] pr-3 grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-7 space-y-4">
                    <div>
                      <h4 className="font-condensed text-xs font-semibold tracking-wider text-[#6B665D] uppercase mb-1.5">
                        Road Conditions
                      </h4>
                      <p className="text-sm leading-relaxed text-[#383C40]">
                        {plan.roadCondition}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-condensed text-xs font-semibold tracking-wider text-[#6B665D] uppercase mb-1.5">
                        Key Moments
                      </h4>
                      <ul className="space-y-1 text-sm text-[#383C40]">
                        {plan.highlights.map((item, idx) => (
                          <li key={idx} className="flex gap-2">
                            <span className="text-[#C8683C] font-semibold" aria-hidden="true">—</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-condensed text-xs font-semibold tracking-wider text-[#6B665D] uppercase mb-1.5">
                        Waypoints
                      </h4>
                      <p className="text-xs text-[#5A5750] leading-relaxed">
                        {plan.stops.join(' · ')}
                      </p>
                    </div>
                  </div>

                  {/* Personal editable departure time & day notes */}
                  <div className="lg:col-span-5 bg-[#FAF6EE] border border-[#DDD2BE] rounded-lg p-4 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <label
                        htmlFor={`start-time-${plan.day}`}
                        className="font-condensed text-xs font-semibold tracking-wide text-[#1F2429] uppercase"
                      >
                        Departure Time
                      </label>
                      <input
                        id={`start-time-${plan.day}`}
                        type="time"
                        value={startTime}
                        onChange={(e) => onUpdateStartTime(plan.day, e.target.value)}
                        className="px-2.5 py-1 text-xs font-medium bg-[#F4EEE2] border border-[#D4C7AF] rounded text-[#1F2429] tabular-nums focus:outline-none focus:border-[#C8683C]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`day-note-${plan.day}`}
                        className="block font-condensed text-xs font-semibold tracking-wide text-[#1F2429] uppercase mb-1.5"
                      >
                        Trip Notes
                      </label>
                      <textarea
                        id={`day-note-${plan.day}`}
                        rows={4}
                        value={note}
                        onChange={(e) => onUpdateNote(plan.day, e.target.value)}
                        placeholder="Add homestay contacts, lunch stops, or fuel reminders..."
                        className="w-full px-3 py-2 text-xs leading-relaxed bg-[#F4EEE2] border border-[#D4C7AF] rounded text-[#1F2429] resize-y focus:outline-none focus:border-[#C8683C]"
                      />
                    </div>
                    <p className="text-[11px] text-[#6B665D]">
                      Saved automatically on this device.
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
