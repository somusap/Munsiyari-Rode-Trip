import React from 'react';
import { Download, Fuel, RotateCcw } from 'lucide-react';
import {
  BudgetDay,
  TRIP_TOTALS,
  TripBudgetParams,
  calculateDayBudget,
  formatINR,
  summarizeTripBudget,
} from '../utils/tripMath';

interface BudgetBreakupViewProps {
  days: BudgetDay[];
  params: TripBudgetParams;
  onUpdateParams: (next: Partial<TripBudgetParams>) => void;
  onUpdateDay: (dayNumber: number, patch: Partial<BudgetDay>) => void;
  onAutoFillFuel: () => void;
  onResetDefaults: () => void;
  onResetWithoutFuel: () => void;
}

function escapeCsvCell(value: string | number): string {
  const str = String(value);
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export const BudgetBreakupView: React.FC<BudgetBreakupViewProps> = ({
  days,
  params,
  onUpdateParams,
  onUpdateDay,
  onAutoFillFuel,
  onResetDefaults,
  onResetWithoutFuel,
}) => {
  const summary = summarizeTripBudget(days, params);

  let runningKm = 0;
  const rowsWithCumulative = days.map((day) => {
    runningKm += day.distanceKm;
    return {
      day,
      cumulativeKm: runningKm,
      breakdown: calculateDayBudget(day, params.riders, params.bikes),
    };
  });

  const handleExportCsv = () => {
    const header = [
      'Day',
      'Date',
      'Route',
      'Distance (km)',
      'Cumulative (km)',
      'Stay',
      'Rooms',
      'Food/Rider',
      'Stay/Room',
      'Fuel/Bike',
      'Misc/Rider',
      'Planned Group Total',
      'Planned Per Rider',
      'Actual Group Spend',
    ];
    const lines = [
      header.join(','),
      ...rowsWithCumulative.map(({ day, cumulativeKm, breakdown }) =>
        [
          day.day,
          day.dateLabel,
          day.route,
          day.distanceKm,
          cumulativeKm,
          day.stayName,
          breakdown.roomsForNight,
          day.foodPerRider,
          day.stayPerRoom,
          day.fuelPerBike,
          day.miscPerRider,
          breakdown.plannedGroupTotal,
          breakdown.plannedPerRider,
          day.actualGroupSpend ?? '',
        ]
          .map(escapeCsvCell)
          .join(',')
      ),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'munsiyari-trip-budget.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const parseNonNegativeNumber = (raw: string): number => {
    const parsed = Number(raw);
    if (!Number.isFinite(parsed) || parsed < 0) return 0;
    return Math.round(parsed);
  };

  return (
    <section aria-label="Trip Budget Breakup" className="space-y-8">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#D8CCB5]">
        <div>
          <p className="text-xs font-medium tracking-wider uppercase text-[#A64F27] tabular-nums">
            {TRIP_TOTALS.datesLabel} · {summary.totalDistanceKm.toLocaleString('en-IN')} km
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2429] mt-1">
            Trip Budget Breakup
          </h2>
          <p className="text-sm text-[#5A5750] mt-1.5">
            Synced daily plan with automatic motorcycle fuel estimates, twin-sharing room math, and actual group spend tracking.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#1F2429] bg-[#FAF6EE] border border-[#D4C7AF] rounded hover:bg-[#EBE3D3] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C8683C]"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={onResetWithoutFuel}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#5A5750] border border-[#D4C7AF] rounded hover:bg-[#EBE3D3] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C8683C]"
          >
            Exclude Fuel
          </button>
          <button
            type="button"
            onClick={onResetDefaults}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#4A4E52] border border-[#D4C7AF] rounded hover:bg-[#EBE3D3] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C8683C]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Defaults
          </button>
        </div>
      </div>

      {/* Controls & KPI Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Editable Group & Fuel Inputs */}
        <div className="lg:col-span-7 bg-[#FAF6EE] border border-[#DDD2BE] rounded-lg p-5 grid grid-cols-2 sm:grid-cols-4 gap-4 items-end">
          <div>
            <label htmlFor="budget-riders" className="block text-xs font-medium text-[#5A5750] mb-1.5">
              Number of riders
            </label>
            <input
              id="budget-riders"
              type="number"
              min={1}
              max={20}
              value={params.riders}
              onChange={(e) => onUpdateParams({ riders: Math.max(1, parseInt(e.target.value, 10) || 1) })}
              className="w-full px-3 py-2 text-sm font-medium tabular-nums bg-[#F4EEE2] border border-[#D4C7AF] rounded text-[#1F2429] focus:outline-none focus:border-[#C8683C]"
            />
          </div>

          <div>
            <label htmlFor="budget-bikes" className="block text-xs font-medium text-[#5A5750] mb-1.5">
              Number of bikes
            </label>
            <input
              id="budget-bikes"
              type="number"
              min={1}
              max={20}
              value={params.bikes}
              onChange={(e) => onUpdateParams({ bikes: Math.max(1, parseInt(e.target.value, 10) || 1) })}
              className="w-full px-3 py-2 text-sm font-medium tabular-nums bg-[#F4EEE2] border border-[#D4C7AF] rounded text-[#1F2429] focus:outline-none focus:border-[#C8683C]"
            />
          </div>

          <div>
            <label htmlFor="budget-mileage" className="block text-xs font-medium text-[#5A5750] mb-1.5">
              Mileage (km/L)
            </label>
            <input
              id="budget-mileage"
              type="number"
              min={8}
              max={70}
              value={params.mileageKmPerL}
              onChange={(e) =>
                onUpdateParams({ mileageKmPerL: Math.max(8, Number(e.target.value) || 32) })
              }
              className="w-full px-3 py-2 text-sm font-medium tabular-nums bg-[#F4EEE2] border border-[#D4C7AF] rounded text-[#1F2429] focus:outline-none focus:border-[#C8683C]"
            />
          </div>

          <div>
            <label htmlFor="budget-fuel-price" className="block text-xs font-medium text-[#5A5750] mb-1.5">
              Fuel price (₹/L)
            </label>
            <input
              id="budget-fuel-price"
              type="number"
              min={50}
              max={180}
              value={params.fuelPricePerL}
              onChange={(e) =>
                onUpdateParams({ fuelPricePerL: Math.max(50, Number(e.target.value) || 96) })
              }
              className="w-full px-3 py-2 text-sm font-medium tabular-nums bg-[#F4EEE2] border border-[#D4C7AF] rounded text-[#1F2429] focus:outline-none focus:border-[#C8683C]"
            />
          </div>

          <div className="col-span-2 sm:col-span-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E6DCC8]">
            <p className="text-xs text-[#5A5750] tabular-nums">
              Estimated rooms: <strong className="text-[#1F2429]">{summary.totalRoomNights} room-nights</strong> (twin-sharing, excludes Home return)
            </p>
            <button
              type="button"
              onClick={onAutoFillFuel}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#1F2429] text-[#FAF6EE] rounded hover:bg-[#32383F] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C8683C]"
            >
              <Fuel className="w-3.5 h-3.5" />
              Auto-fill fuel ({formatINR(summary.estimatedFuelPerBikeForTrip)}/bike)
            </button>
          </div>
        </div>

        {/* Summary Highlight Card */}
        <div className="lg:col-span-5 bg-[#1F2429] text-[#FAF6EE] rounded-lg p-5 flex flex-col justify-between gap-4 tabular-nums">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs text-[#D4C7AF]">Planned budget · full group</p>
              <p className="font-condensed text-4xl font-bold tracking-tight mt-0.5">
                {formatINR(summary.plannedGroupTotal)}
              </p>
              <p className="text-sm text-[#E9DFC9] mt-0.5">
                {formatINR(summary.plannedPerRider)} per rider
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-[#D4C7AF]">Actuals entered</p>
              <p className="font-condensed text-2xl font-semibold text-[#F0C29F] mt-0.5">
                {formatINR(summary.actualGroupTotal)}
              </p>
              <p className="text-[11px] text-[#C8BEAA]">
                {summary.actualDaysEntered} of {days.length} days
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-4 gap-2 pt-3 border-t border-white/15 text-xs">
            <div>
              <dt className="text-[#C8BEAA]">Food</dt>
              <dd className="font-semibold mt-0.5">{formatINR(summary.totalFoodGroup)}</dd>
            </div>
            <div>
              <dt className="text-[#C8BEAA]">Stay</dt>
              <dd className="font-semibold mt-0.5">{formatINR(summary.totalStayGroup)}</dd>
            </div>
            <div>
              <dt className="text-[#C8BEAA]">Fuel</dt>
              <dd className="font-semibold text-[#F0C29F] mt-0.5">{formatINR(summary.totalFuelGroup)}</dd>
            </div>
            <div>
              <dt className="text-[#C8BEAA]">Misc</dt>
              <dd className="font-semibold mt-0.5">{formatINR(summary.totalMiscGroup)}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Daily Editable Cards */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h3 className="font-condensed text-2xl font-bold uppercase tracking-wide text-[#1F2429]">
              Daily Budget &amp; Actuals
            </h3>
            <p className="text-xs text-[#5A5750] mt-0.5">
              Edit per-rider, per-room, or per-bike estimates. Enter actual spend as the combined amount paid by the group.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {rowsWithCumulative.map(({ day, cumulativeKm, breakdown }) => {
            const roomLabel =
              breakdown.roomsForNight === 1
                ? '1 twin-sharing room'
                : `${breakdown.roomsForNight} twin-sharing rooms`;

            return (
              <article
                key={day.day}
                className="bg-[#FAF6EE] border border-[#DDD2BE] rounded-lg p-5 space-y-4"
              >
                {/* Day Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-3 border-b border-[#E8DFCE]">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#A64F27] tabular-nums">
                      Day {day.day} · {day.dateLabel} · {day.dayType}
                    </p>
                    <h4 className="font-serif text-lg font-bold text-[#1F2429] mt-0.5">
                      {day.route}
                    </h4>
                    <p className="text-xs text-[#6B665D] mt-0.5 tabular-nums">
                      {day.distanceKm} km today · {cumulativeKm.toLocaleString('en-IN')} km cumulative
                    </p>
                  </div>

                  <div className="sm:text-right bg-[#F4EEE2] border border-[#E2D8C6] rounded px-3.5 py-2 shrink-0 tabular-nums">
                    <div className="text-[11px] text-[#6B665D]">Planned · group</div>
                    <div className="font-condensed text-xl font-bold text-[#1F2429] leading-tight">
                      {formatINR(breakdown.plannedGroupTotal)}
                    </div>
                    <div className="text-[11px] text-[#5A5750]">
                      {formatINR(breakdown.plannedPerRider)} per rider
                    </div>
                  </div>
                </div>

                {/* Editable numeric inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  <div>
                    <label
                      htmlFor={`d${day.day}-food`}
                      className="block text-[11px] font-medium text-[#5A5750] mb-1"
                    >
                      Food · per rider
                    </label>
                    <div className="relative">
                      <span aria-hidden="true" className="absolute left-2.5 top-2 text-xs text-[#6B665D]">
                        ₹
                      </span>
                      <input
                        id={`d${day.day}-food`}
                        type="number"
                        min={0}
                        value={day.foodPerRider}
                        onChange={(e) =>
                          onUpdateDay(day.day, { foodPerRider: parseNonNegativeNumber(e.target.value) })
                        }
                        className="w-full pl-6 pr-2.5 py-1.5 text-sm tabular-nums bg-[#FFFFFF] border border-[#D4C7AF] rounded text-[#1F2429] focus:outline-none focus:border-[#C8683C]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor={`d${day.day}-stay`}
                      className="block text-[11px] font-medium text-[#5A5750] mb-1"
                    >
                      {day.requiresRoom
                        ? `Stay · per room (${roomLabel})`
                        : 'Stay · returning home'}
                    </label>
                    {day.requiresRoom ? (
                      <div className="relative">
                        <span aria-hidden="true" className="absolute left-2.5 top-2 text-xs text-[#6B665D]">
                          ₹
                        </span>
                        <input
                          id={`d${day.day}-stay`}
                          type="number"
                          min={0}
                          value={day.stayPerRoom}
                          onChange={(e) =>
                            onUpdateDay(day.day, { stayPerRoom: parseNonNegativeNumber(e.target.value) })
                          }
                          className="w-full pl-6 pr-2.5 py-1.5 text-sm tabular-nums bg-[#FFFFFF] border border-[#D4C7AF] rounded text-[#1F2429] focus:outline-none focus:border-[#C8683C]"
                        />
                      </div>
                    ) : (
                      <div className="px-3 py-1.5 text-sm bg-[#EFE8DA] border border-[#DDD2BE] rounded text-[#6B665D]">
                        No room needed
                      </div>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor={`d${day.day}-fuel`}
                      className="block text-[11px] font-medium text-[#5A5750] mb-1"
                    >
                      Fuel · per bike
                    </label>
                    <div className="relative">
                      <span aria-hidden="true" className="absolute left-2.5 top-2 text-xs text-[#6B665D]">
                        ₹
                      </span>
                      <input
                        id={`d${day.day}-fuel`}
                        type="number"
                        min={0}
                        value={day.fuelPerBike}
                        onChange={(e) =>
                          onUpdateDay(day.day, { fuelPerBike: parseNonNegativeNumber(e.target.value) })
                        }
                        className="w-full pl-6 pr-2.5 py-1.5 text-sm tabular-nums bg-[#FFFFFF] border border-[#D4C7AF] rounded text-[#1F2429] focus:outline-none focus:border-[#C8683C]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor={`d${day.day}-misc`}
                      className="block text-[11px] font-medium text-[#5A5750] mb-1"
                    >
                      Toll / parking / misc · rider
                    </label>
                    <div className="relative">
                      <span aria-hidden="true" className="absolute left-2.5 top-2 text-xs text-[#6B665D]">
                        ₹
                      </span>
                      <input
                        id={`d${day.day}-misc`}
                        type="number"
                        min={0}
                        value={day.miscPerRider}
                        onChange={(e) =>
                          onUpdateDay(day.day, { miscPerRider: parseNonNegativeNumber(e.target.value) })
                        }
                        className="w-full pl-6 pr-2.5 py-1.5 text-sm tabular-nums bg-[#FFFFFF] border border-[#D4C7AF] rounded text-[#1F2429] focus:outline-none focus:border-[#C8683C]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor={`d${day.day}-actual`}
                      className="block text-[11px] font-medium text-[#A64F27] mb-1"
                    >
                      Actual spend · whole group
                    </label>
                    <div className="relative">
                      <span aria-hidden="true" className="absolute left-2.5 top-2 text-xs text-[#6B665D]">
                        ₹
                      </span>
                      <input
                        id={`d${day.day}-actual`}
                        type="number"
                        min={0}
                        placeholder="Optional"
                        value={day.actualGroupSpend ?? ''}
                        onChange={(e) => {
                          const raw = e.target.value;
                          onUpdateDay(day.day, {
                            actualGroupSpend: raw === '' ? null : parseNonNegativeNumber(raw),
                          });
                        }}
                        className="w-full pl-6 pr-2.5 py-1.5 text-sm tabular-nums bg-[#FFFFFF] border border-[#C8683C]/50 rounded text-[#1F2429] focus:outline-none focus:border-[#C8683C]"
                      />
                    </div>
                  </div>
                </div>

                {/* Stay, Places & Notes */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1 text-xs text-[#4A4E52] pt-2 border-t border-[#ECE4D5]">
                  <p>
                    <strong className="text-[#1F2429] font-semibold">Stay:</strong> {day.stayName}
                    {day.requiresRoom && breakdown.roomsForNight > 0
                      ? ` · ${breakdown.roomsForNight} ${breakdown.roomsForNight === 1 ? 'room' : 'rooms'}`
                      : ''}
                  </p>
                  <p>
                    <strong className="text-[#1F2429] font-semibold">Places:</strong> {day.places}
                  </p>
                  <p className="md:col-span-2 text-[#5A5750]">
                    <strong className="text-[#1F2429] font-semibold">Notes:</strong> {day.notes}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Bottom Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-[#EFE7D7] border border-[#D8CCB5] rounded-lg p-5 tabular-nums">
        <div>
          <p className="text-xs text-[#5A5750]">Planned total · group</p>
          <p className="font-condensed text-2xl font-bold text-[#1F2429] mt-0.5">
            {formatINR(summary.plannedGroupTotal)}
          </p>
        </div>
        <div>
          <p className="text-xs text-[#5A5750]">Planned total · per rider</p>
          <p className="font-condensed text-2xl font-bold text-[#A64F27] mt-0.5">
            {formatINR(summary.plannedPerRider)}
          </p>
        </div>
        <div>
          <p className="text-xs text-[#5A5750]">
            Actuals entered · {summary.actualDaysEntered} of {days.length} days
          </p>
          <p className="font-condensed text-2xl font-bold text-[#1F2429] mt-0.5">
            {formatINR(summary.actualGroupTotal)}
          </p>
        </div>
      </div>

      <p className="text-xs text-[#6B665D]">
        Default budget includes updated room fares (Vivek Hotel ₹650 × 2 nights + Brahm Kamal Lodge ₹1,300 × 7 nights), food, and misc costs (₹21,240 group without fuel) plus auto-estimated motorcycle fuel ({params.mileageKmPerL} km/L at ₹{params.fuelPricePerL}/L). Changes save automatically in this browser. Confirm lodging and winter pass status before travel.
      </p>
    </section>
  );
};
