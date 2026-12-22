import React, { useMemo, useState } from 'react';
import { Printer, X } from 'lucide-react';
import { RETURN_ROUTE_SUMMARY } from '../data/routeData';

interface TripEstimatorDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const TripEstimatorDrawer: React.FC<TripEstimatorDrawerProps> = ({ open, onClose }) => {
  const [roundTrip, setRoundTrip] = useState(true);
  const [includeLocal, setIncludeLocal] = useState(true);
  const [travelers, setTravelers] = useState(2);
  const [nights, setNights] = useState(9);
  const [mileage, setMileage] = useState(32);
  const [fuelPrice, setFuelPrice] = useState(96);
  const [stayPerNight, setStayPerNight] = useState(1156);
  const [mealPerPersonDay, setMealPerPersonDay] = useState(410);

  const metrics = useMemo(() => {
    const driveDistance =
      RETURN_ROUTE_SUMMARY.drivingToMunsiyariKm +
      (roundTrip ? RETURN_ROUTE_SUMMARY.returnKm : 0) +
      (includeLocal ? RETURN_ROUTE_SUMMARY.localSightseeingKm : 0);

    const fuelLitres = driveDistance / Math.max(1, mileage);
    const fuelCost = Math.round(fuelLitres * fuelPrice) * travelers;
    const estimatedTolls = roundTrip ? 600 * travelers : 300 * travelers;
    const roomsNeeded = Math.max(1, Math.ceil(travelers / 2));
    const stayCost = roomsNeeded * nights * stayPerNight;
    const foodCost = travelers * (nights + 1) * mealPerPersonDay;
    const totalCost = fuelCost + estimatedTolls + stayCost + foodCost;
    const perPerson = Math.round(totalCost / Math.max(1, travelers));

    return {
      driveDistance,
      fuelLitres: Math.round(fuelLitres),
      fuelCost,
      estimatedTolls,
      roomsNeeded,
      stayCost,
      foodCost,
      totalCost,
      perPerson,
    };
  }, [roundTrip, includeLocal, travelers, nights, mileage, fuelPrice, stayPerNight, mealPerPersonDay]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1F2429]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Trip fuel and budget estimator"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-[#FAF6EE] h-full overflow-y-auto border-l border-[#D4C7AF] shadow-xl flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="sticky top-0 bg-[#FAF6EE] border-b border-[#DDD2BE] px-6 py-4 flex items-center justify-between z-10">
            <div>
              <h2 className="font-serif text-xl font-bold text-[#1F2429]">Quick Trip Estimator</h2>
              <p className="text-xs text-[#6B665D]">Estimate per-bike fuel, stays &amp; meals</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close planner drawer"
              className="p-2 text-[#4A4E52] hover:text-[#1F2429] rounded hover:bg-[#EBE3D3] transition-colors focus-visible:outline-2 focus-visible:outline-[#C8683C]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 space-y-6">
            {/* Route toggles */}
            <div className="space-y-3 pb-5 border-b border-[#E2D8C6]">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-[#1F2429]">Include Return Route (+598 km)</label>
                <input
                  type="checkbox"
                  checked={roundTrip}
                  onChange={(e) => setRoundTrip(e.target.checked)}
                  className="w-4 h-4 accent-[#C8683C]"
                />
              </div>
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-[#1F2429]">Add Munsiyari Local Loops (+205 km)</label>
                <input
                  type="checkbox"
                  checked={includeLocal}
                  onChange={(e) => setIncludeLocal(e.target.checked)}
                  className="w-4 h-4 accent-[#C8683C]"
                />
              </div>
            </div>

            {/* Numeric inputs */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="est-travelers" className="block text-xs font-medium text-[#5A5750] mb-1">
                  Travelers
                </label>
                <input
                  id="est-travelers"
                  type="number"
                  min={1}
                  max={16}
                  value={travelers}
                  onChange={(e) => setTravelers(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full px-3 py-2 text-sm tabular-nums bg-[#F4EEE2] border border-[#D4C7AF] rounded text-[#1F2429] focus:outline-none focus:border-[#C8683C]"
                />
              </div>
              <div>
                <label htmlFor="est-nights" className="block text-xs font-medium text-[#5A5750] mb-1">
                  Nights Stay
                </label>
                <input
                  id="est-nights"
                  type="number"
                  min={1}
                  max={14}
                  value={nights}
                  onChange={(e) => setNights(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full px-3 py-2 text-sm tabular-nums bg-[#F4EEE2] border border-[#D4C7AF] rounded text-[#1F2429] focus:outline-none focus:border-[#C8683C]"
                />
              </div>
              <div>
                <label htmlFor="est-mileage" className="block text-xs font-medium text-[#5A5750] mb-1">
                  Mileage (km/L)
                </label>
                <input
                  id="est-mileage"
                  type="number"
                  min={8}
                  max={70}
                  value={mileage}
                  onChange={(e) => setMileage(Math.max(8, Number(e.target.value) || 32))}
                  className="w-full px-3 py-2 text-sm tabular-nums bg-[#F4EEE2] border border-[#D4C7AF] rounded text-[#1F2429] focus:outline-none focus:border-[#C8683C]"
                />
              </div>
              <div>
                <label htmlFor="est-fuel-price" className="block text-xs font-medium text-[#5A5750] mb-1">
                  Fuel Price (₹/L)
                </label>
                <input
                  id="est-fuel-price"
                  type="number"
                  min={50}
                  max={160}
                  value={fuelPrice}
                  onChange={(e) => setFuelPrice(Math.max(50, Number(e.target.value) || 96))}
                  className="w-full px-3 py-2 text-sm tabular-nums bg-[#F4EEE2] border border-[#D4C7AF] rounded text-[#1F2429] focus:outline-none focus:border-[#C8683C]"
                />
              </div>
              <div>
                <label htmlFor="est-stay" className="block text-xs font-medium text-[#5A5750] mb-1">
                  Room / Night (₹)
                </label>
                <input
                  id="est-stay"
                  type="number"
                  min={500}
                  step={100}
                  value={stayPerNight}
                  onChange={(e) => setStayPerNight(Math.max(500, Number(e.target.value) || 1156))}
                  className="w-full px-3 py-2 text-sm tabular-nums bg-[#F4EEE2] border border-[#D4C7AF] rounded text-[#1F2429] focus:outline-none focus:border-[#C8683C]"
                />
              </div>
              <div>
                <label htmlFor="est-meal" className="block text-xs font-medium text-[#5A5750] mb-1">
                  Meals / Person / Day (₹)
                </label>
                <input
                  id="est-meal"
                  type="number"
                  min={200}
                  step={50}
                  value={mealPerPersonDay}
                  onChange={(e) => setMealPerPersonDay(Math.max(200, Number(e.target.value) || 410))}
                  className="w-full px-3 py-2 text-sm tabular-nums bg-[#F4EEE2] border border-[#D4C7AF] rounded text-[#1F2429] focus:outline-none focus:border-[#C8683C]"
                />
              </div>
            </div>

            {/* Summary Breakdown */}
            <div className="bg-[#F4EEE2] border border-[#DDD2BE] rounded-lg p-5 space-y-3 tabular-nums">
              <h3 className="font-condensed text-sm font-semibold uppercase tracking-wide text-[#1F2429] pb-2 border-b border-[#DDD2BE]">
                Estimated Summary
              </h3>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#5A5750]">Riding Distance</dt>
                  <dd className="font-medium text-[#1F2429]">{metrics.driveDistance.toLocaleString('en-IN')} km</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#5A5750]">Fuel (~{metrics.fuelLitres} L / bike)</dt>
                  <dd className="font-medium text-[#1F2429]">₹{metrics.fuelCost.toLocaleString('en-IN')}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#5A5750]">Highway Tolls (est.)</dt>
                  <dd className="font-medium text-[#1F2429]">₹{metrics.estimatedTolls.toLocaleString('en-IN')}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#5A5750]">Stay ({metrics.roomsNeeded} rooms × {nights} nights)</dt>
                  <dd className="font-medium text-[#1F2429]">₹{metrics.stayCost.toLocaleString('en-IN')}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#5A5750]">Meals ({travelers} travelers)</dt>
                  <dd className="font-medium text-[#1F2429]">₹{metrics.foodCost.toLocaleString('en-IN')}</dd>
                </div>
                <div className="flex justify-between pt-3 mt-2 border-t border-[#D4C7AF] items-baseline">
                  <dt className="font-serif font-bold text-[#1F2429] text-base">Total Estimate</dt>
                  <dd className="font-condensed font-bold text-[#C8683C] text-2xl">
                    ₹{metrics.totalCost.toLocaleString('en-IN')}
                  </dd>
                </div>
                <div className="flex justify-between text-xs text-[#5A5750]">
                  <dt>Split Per Traveler</dt>
                  <dd className="font-semibold text-[#1F2429]">₹{metrics.perPerson.toLocaleString('en-IN')} / person</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-[#DDD2BE] bg-[#FAF6EE] flex items-center gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#1F2429] text-[#FAF6EE] rounded hover:bg-[#32383F] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#C8683C]"
          >
            <Printer className="w-4 h-4" />
            Print Route Plan
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-xs font-medium text-[#4A4E52] border border-[#D4C7AF] rounded hover:bg-[#EBE3D3] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#C8683C]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
