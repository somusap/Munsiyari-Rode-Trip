import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TRIP_TOTALS,
  applyAutoFuel,
  calculateDayBudget,
  calculateFuelPerBike,
  calculateRoomsNeeded,
  summarizeTripBudget,
} from './tripMath';
import {
  BASE_SPREADSHEET_DAYS_WITHOUT_FUEL,
  DEFAULT_BUDGET_DAYS,
  DEFAULT_BUDGET_PARAMS,
} from '../data/budgetData';

test('total ride distances are mathematically synced to 1,401 km (306 + 292 + 205 + 292 + 306)', () => {
  assert.equal(TRIP_TOTALS.outboundDay1Km + TRIP_TOTALS.outboundDay2Km, TRIP_TOTALS.outboundToMunsiyariKm);
  assert.equal(TRIP_TOTALS.outboundToMunsiyariKm, 598);
  assert.equal(
    TRIP_TOTALS.outboundToMunsiyariKm + TRIP_TOTALS.localRidingKm + TRIP_TOTALS.returnToNoidaKm,
    TRIP_TOTALS.totalRideKm
  );
  const sumDays = DEFAULT_BUDGET_DAYS.reduce((acc, d) => acc + d.distanceKm, 0);
  assert.equal(sumDays, 1401);
});

test('updated hotels and room fares match Vivek Hotel (₹650) and Brahm Kamal Lodge (₹1,300)', () => {
  assert.match(DEFAULT_BUDGET_DAYS[0].stayName, /Vivek Hotel and Aqua Swimming Pool/);
  assert.equal(DEFAULT_BUDGET_DAYS[0].stayPerRoom, 650);
  assert.equal(DEFAULT_BUDGET_DAYS[0].distanceKm, 306);

  for (let i = 1; i <= 7; i++) {
    assert.match(DEFAULT_BUDGET_DAYS[i].stayName, /Brahm Kamal Lodge/);
    assert.equal(DEFAULT_BUDGET_DAYS[i].stayPerRoom, 1300);
  }
  assert.equal(DEFAULT_BUDGET_DAYS[1].distanceKm, 292);
  assert.match(DEFAULT_BUDGET_DAYS[8].stayName, /Vivek Hotel and Aqua Swimming Pool/);
  assert.equal(DEFAULT_BUDGET_DAYS[8].stayPerRoom, 650);
});

test('Zero Point elevation standardizes at 3,700 m above Khaliya Top (3,500 m)', () => {
  assert.equal(TRIP_TOTALS.khaliyaElevationM, 3500);
  assert.equal(TRIP_TOTALS.zeroPointElevationM, 3700);
});

test('rooms round up for twin sharing and stay zero on Home return day', () => {
  assert.equal(calculateRoomsNeeded(1), 1);
  assert.equal(calculateRoomsNeeded(2), 1);
  assert.equal(calculateRoomsNeeded(3), 2);
  assert.equal(calculateRoomsNeeded(4), 2);

  const day10 = DEFAULT_BUDGET_DAYS[9];
  const breakdown = calculateDayBudget(day10, 4, 2);
  assert.equal(day10.stayName, 'Home');
  assert.equal(breakdown.roomsForNight, 0);
  assert.equal(breakdown.stayGroup, 0);
});

test('base totals without fuel match updated fares: ₹21,240 group / ₹10,620 per rider for 2 riders', () => {
  const summary = summarizeTripBudget(BASE_SPREADSHEET_DAYS_WITHOUT_FUEL, {
    ...DEFAULT_BUDGET_PARAMS,
    riders: 2,
    bikes: 2,
  });
  assert.equal(summary.totalRoomNights, 9);
  assert.equal(summary.totalStayGroup, 10400); // 650 + 7*1300 + 650
  assert.equal(summary.plannedGroupTotal, 21240);
  assert.equal(summary.plannedPerRider, 10620);
  assert.equal(summary.totalFuelGroup, 0);
});

test('default budget includes motorcycle fuel automatically across 1,401 km', () => {
  const summary = summarizeTripBudget(DEFAULT_BUDGET_DAYS, DEFAULT_BUDGET_PARAMS);
  assert.equal(calculateFuelPerBike(0, 32, 96), 0);
  assert.equal(calculateFuelPerBike(306, 32, 96), 918);
  assert.equal(calculateFuelPerBike(292, 32, 96), 876);
  assert.equal(summary.totalFuelGroup, 8406);
  assert.equal(summary.plannedGroupTotal, 29646);
  assert.equal(summary.plannedPerRider, 14823);
});

test('applying auto fuel with different mileage recalculates totals cleanly', () => {
  const updated = applyAutoFuel(DEFAULT_BUDGET_DAYS, 24, 96);
  const summary = summarizeTripBudget(updated, {
    riders: 3,
    bikes: 3,
    mileageKmPerL: 24,
    fuelPricePerL: 96,
  });
  assert.equal(summary.totalRoomNights, 18); // 2 rooms x 9 nights
  assert.ok(summary.totalFuelGroup > 15000);
});

test('actual group spend tracks only positive entered days', () => {
  const withActuals = DEFAULT_BUDGET_DAYS.map((d) =>
    d.day === 1 ? { ...d, actualGroupSpend: 2500 } : d.day === 2 ? { ...d, actualGroupSpend: 0 } : d
  );
  const summary = summarizeTripBudget(withActuals, DEFAULT_BUDGET_PARAMS);
  assert.equal(summary.actualDaysEntered, 1);
  assert.equal(summary.actualGroupTotal, 2500);
});
