export interface BudgetDay {
  day: number;
  dateLabel: string;
  dayType: string;
  route: string;
  distanceKm: number;
  stayName: string;
  requiresRoom: boolean;
  places: string;
  notes: string;
  foodPerRider: number;
  stayPerRoom: number;
  fuelPerBike: number;
  miscPerRider: number;
  actualGroupSpend: number | null;
}

export interface TripBudgetParams {
  riders: number;
  bikes: number;
  mileageKmPerL: number;
  fuelPricePerL: number;
}

export interface DayBudgetBreakdown {
  roomsForNight: number;
  foodGroup: number;
  stayGroup: number;
  fuelGroup: number;
  miscGroup: number;
  plannedGroupTotal: number;
  plannedPerRider: number;
}

export interface TripBudgetSummary {
  totalDistanceKm: number;
  totalRoomNights: number;
  totalFoodGroup: number;
  totalStayGroup: number;
  totalFuelGroup: number;
  totalMiscGroup: number;
  plannedGroupTotal: number;
  plannedPerRider: number;
  actualDaysEntered: number;
  actualGroupTotal: number;
  estimatedFuelPerBikeForTrip: number;
}

export const TRIP_TOTALS = {
  datesLabel: '25 Dec 2026 – 3 Jan 2027',
  totalDays: 10,
  totalNights: 9,
  outboundDay1Km: 306, // Noida -> Vivek Hotel, Banbasa
  outboundDay2Km: 292, // Banbasa -> Brahm Kamal Lodge, Munsiyari
  outboundToMunsiyariKm: 598, // 306 + 292
  returnToNoidaKm: 598, // 292 + 306
  localRidingKm: 205, // 25 + 10 + 65 + 60 + 45 + 0
  totalRideKm: 1401, // 598 + 205 + 598
  khaliyaTrekRoundTripKm: 15, // ~6.5 km to Khaliya Top + ~1 km ridge to Zero Point each way
  munsiyariElevationM: 2200,
  kalamuniElevationM: 2740,
  khaliyaElevationM: 3500,
  zeroPointElevationM: 3700,
} as const;

export function calculateRoomsNeeded(riders: number): number {
  const safeRiders = Math.max(1, Math.floor(riders));
  return Math.ceil(safeRiders / 2);
}

export function calculateFuelPerBike(
  distanceKm: number,
  mileageKmPerL: number,
  fuelPricePerL: number
): number {
  if (distanceKm <= 0) return 0;
  const safeMileage = Math.max(1, mileageKmPerL);
  const safePrice = Math.max(0, fuelPricePerL);
  return Math.round((distanceKm / safeMileage) * safePrice);
}

export function calculateDayBudget(
  day: BudgetDay,
  riders: number,
  bikes: number
): DayBudgetBreakdown {
  const safeRiders = Math.max(1, Math.floor(riders));
  const safeBikes = Math.max(1, Math.floor(bikes));
  const roomsForNight = day.requiresRoom && day.stayPerRoom > 0 ? calculateRoomsNeeded(safeRiders) : 0;

  const foodGroup = Math.max(0, day.foodPerRider) * safeRiders;
  const stayGroup = Math.max(0, day.stayPerRoom) * roomsForNight;
  const fuelGroup = Math.max(0, day.fuelPerBike) * safeBikes;
  const miscGroup = Math.max(0, day.miscPerRider) * safeRiders;
  const plannedGroupTotal = foodGroup + stayGroup + fuelGroup + miscGroup;
  const plannedPerRider = Math.round(plannedGroupTotal / safeRiders);

  return {
    roomsForNight,
    foodGroup,
    stayGroup,
    fuelGroup,
    miscGroup,
    plannedGroupTotal,
    plannedPerRider,
  };
}

export function summarizeTripBudget(
  days: BudgetDay[],
  params: TripBudgetParams
): TripBudgetSummary {
  const safeRiders = Math.max(1, Math.floor(params.riders));
  const safeBikes = Math.max(1, Math.floor(params.bikes));

  let totalDistanceKm = 0;
  let totalRoomNights = 0;
  let totalFoodGroup = 0;
  let totalStayGroup = 0;
  let totalFuelGroup = 0;
  let totalMiscGroup = 0;
  let plannedGroupTotal = 0;
  let actualDaysEntered = 0;
  let actualGroupTotal = 0;

  for (const day of days) {
    const b = calculateDayBudget(day, safeRiders, safeBikes);
    totalDistanceKm += day.distanceKm;
    totalRoomNights += b.roomsForNight;
    totalFoodGroup += b.foodGroup;
    totalStayGroup += b.stayGroup;
    totalFuelGroup += b.fuelGroup;
    totalMiscGroup += b.miscGroup;
    plannedGroupTotal += b.plannedGroupTotal;

    if (day.actualGroupSpend !== null && Number.isFinite(day.actualGroupSpend) && day.actualGroupSpend > 0) {
      actualDaysEntered += 1;
      actualGroupTotal += day.actualGroupSpend;
    }
  }

  return {
    totalDistanceKm,
    totalRoomNights,
    totalFoodGroup,
    totalStayGroup,
    totalFuelGroup,
    totalMiscGroup,
    plannedGroupTotal,
    plannedPerRider: Math.round(plannedGroupTotal / safeRiders),
    actualDaysEntered,
    actualGroupTotal,
    estimatedFuelPerBikeForTrip: calculateFuelPerBike(
      totalDistanceKm,
      params.mileageKmPerL,
      params.fuelPricePerL
    ),
  };
}

export function applyAutoFuel(
  days: BudgetDay[],
  mileageKmPerL: number,
  fuelPricePerL: number
): BudgetDay[] {
  return days.map((day) => ({
    ...day,
    fuelPerBike: calculateFuelPerBike(day.distanceKm, mileageKmPerL, fuelPricePerL),
  }));
}

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}
