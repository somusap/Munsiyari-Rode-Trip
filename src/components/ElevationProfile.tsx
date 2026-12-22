import React, { useRef, useState } from 'react';
import { ELEVATION_STATIONS, RouteStop } from '../data/routeData';

interface ElevationProfileProps {
  stops: RouteStop[];
  selectedStopId: string;
  hoveredStopId: string | null;
  onSelectStop: (id: string) => void;
  onHoverStop: (id: string | null) => void;
}

const CHART_LEFT = 56;
const CHART_RIGHT = 1320;
const BASE_Y = 266;
const TOP_Y = 66; // 4,000m altitude line
const MAX_ELEV = 4000;

function elevToY(elev: number): number {
  const ratio = Math.max(0, Math.min(1, elev / MAX_ELEV));
  return BASE_Y - ratio * (BASE_Y - TOP_Y);
}

// Interpolate elevation along the key stations for interactive crosshair readout
function interpolateElevation(x: number): { elev: number; nearestId: string; approxKm: number } {
  const clamped = Math.max(ELEVATION_STATIONS[0].x, Math.min(ELEVATION_STATIONS[ELEVATION_STATIONS.length - 1].x, x));

  // Find segment
  let left = ELEVATION_STATIONS[0];
  let right = ELEVATION_STATIONS[ELEVATION_STATIONS.length - 1];
  for (let i = 0; i < ELEVATION_STATIONS.length - 1; i++) {
    if (clamped >= ELEVATION_STATIONS[i].x && clamped <= ELEVATION_STATIONS[i + 1].x) {
      left = ELEVATION_STATIONS[i];
      right = ELEVATION_STATIONS[i + 1];
      break;
    }
  }
  const span = right.x - left.x || 1;
  const t = (clamped - left.x) / span;
  const elev = Math.round(left.yElev + t * (right.yElev - left.yElev));
  const nearestId = t < 0.5 ? left.id : right.id;

  const kmLookup: Record<string, number> = {
    noida: 0,
    tanakpur: 318,
    champawat: 393,
    lohaghat: 407,
    pithoragarh: 469,
    'birthi-falls': 556,
    'kalamuni-top': 580,
    munsiyari: 598,
    'khaliya-top': 615,
    'zero-point': 616,
  };
  const approxKm = Math.round((kmLookup[left.id] ?? 0) + t * ((kmLookup[right.id] ?? 0) - (kmLookup[left.id] ?? 0)));

  return { elev, nearestId, approxKm };
}

export const ElevationProfile: React.FC<ElevationProfileProps> = ({
  selectedStopId,
  hoveredStopId,
  onSelectStop,
  onHoverStop,
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [scrubX, setScrubX] = useState<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const scaleX = 1360 / rect.width;
    const x = (e.clientX - rect.left) * scaleX;
    if (x >= 70 && x <= 1280) {
      setScrubX(x);
      const { nearestId } = interpolateElevation(x);
      onHoverStop(nearestId);
    } else {
      setScrubX(null);
      onHoverStop(null);
    }
  };

  const handleMouseLeave = () => {
    setScrubX(null);
    onHoverStop(null);
  };

  const handleClickProfile = () => {
    if (scrubX !== null) {
      const { nearestId } = interpolateElevation(scrubX);
      onSelectStop(nearestId);
    }
  };

  const pts = ELEVATION_STATIONS.map((s) => ({ ...s, y: elevToY(s.yElev) }));

  // Build individual layered mountain slope polygons for faithful poster shading
  const slopeColors = [
    '#C4A46A', // Noida -> Tanakpur
    '#CC7B46', // Tanakpur -> Champawat
    '#C9864C', // Champawat -> Lohaghat
    '#B17D56', // Lohaghat -> Pithoragarh
    '#79817A', // Pithoragarh -> Birthi Falls
    '#5E6861', // Birthi Falls -> Kalamuni Top
    '#677068', // Kalamuni Top -> Munsiyari
    '#BD643A', // Munsiyari -> Khaliya Top
    '#4A575E', // Khaliya Top -> Zero Point (Trekking slope)
  ];

  // Continuous line path from Noida to Zero Point plus trailing right shoulder
  const ridgeLine =
    `M ${pts[0].x},${pts[0].y} ` +
    pts.slice(1).map((p) => `L ${p.x},${p.y}`).join(' ') +
    ` L ${CHART_RIGHT},${elevToY(3250)}`;

  const scrubInfo = scrubX !== null ? interpolateElevation(scrubX) : null;
  const scrubY = scrubInfo ? elevToY(scrubInfo.elev) : 0;

  return (
    <section aria-label="Interactive Elevation Profile" className="w-full mt-2">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-2 px-1">
        <h2 className="font-condensed text-[28px] sm:text-[32px] font-bold tracking-[0.02em] text-[#1F2429] leading-none uppercase">
          Elevation Profile
        </h2>
        <div className="flex items-center gap-3 text-xs text-[#5A5750] tabular-nums">
          <span>Start: 200m</span>
          <span aria-hidden="true">·</span>
          <span>Pass: Kalamuni 2,740m</span>
          <span aria-hidden="true">·</span>
          <span>Summit: Zero Point 3,700m</span>
        </div>
      </div>

      <div className="w-full overflow-x-auto map-scroll pb-2">
        <div className="min-w-[1040px] lg:min-w-full">
          <svg
            ref={svgRef}
            viewBox="0 0 1360 286"
            className="w-full h-auto block select-none cursor-crosshair"
            role="img"
            aria-label="Elevation profile graph from Noida at 200 meters rising through Tanakpur, Champawat, Lohaghat, Pithoragarh, Birthi Falls, Kalamuni Top, Munsiyari, Khaliya Top, to Zero Point at 3,700 meters"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={handleClickProfile}
          >
            {/* Background pale Himalayan mountain range on the left side */}
            <g opacity={0.86}>
              <polygon
                points="60,264 134,158 190,210 264,108 358,200 412,164 470,224 470,264"
                fill="#A7B0B5"
                stroke="#6E777C"
                strokeWidth={0.9}
              />
              {/* Snow caps matching poster illustration */}
              <polygon points="134,158 106,198 124,192 135,204 148,190 162,196" fill="#FAF6EE" />
              <polygon points="264,108 214,174 242,164 256,184 268,158 292,182 318,162" fill="#FAF6EE" />
              <polygon points="412,164 388,194 404,190 416,198 430,188 446,198" fill="#FAF6EE" />
              {/* Shaded rocky ridge strokes */}
              <polygon points="264,108 292,182 358,200 318,162" fill="#8C969C" opacity={0.5} />
              <polygon points="134,158 162,196 190,210" fill="#8C969C" opacity={0.45} />
            </g>

            {/* Horizontal reference gridlines at 2,000m, 3,000m, 4,000m */}
            {[2000, 3000, 4000].map((alt) => {
              const y = elevToY(alt);
              return (
                <g key={alt}>
                  <line
                    x1={CHART_LEFT}
                    y1={y}
                    x2={CHART_RIGHT}
                    y2={y}
                    stroke="#C6B9A4"
                    strokeWidth={0.9}
                    strokeDasharray={alt === 4000 ? '0' : '4 4'}
                    opacity={0.7}
                  />
                  <text
                    x={CHART_LEFT + 6}
                    y={y - 6}
                    className="font-sans tabular-nums"
                    fontSize={12}
                    fontWeight={600}
                    fill="#34383C"
                  >
                    {alt.toLocaleString()}m
                  </text>
                </g>
              );
            })}

            {/* Layered mountain fill polygons matching poster color transitions */}
            {pts.slice(0, -1).map((p, idx) => {
              const next = pts[idx + 1];
              const isHighlighted =
                selectedStopId === p.id ||
                selectedStopId === next.id ||
                hoveredStopId === p.id ||
                hoveredStopId === next.id;
              return (
                <polygon
                  key={p.id}
                  points={`${p.x},${p.y} ${next.x},${next.y} ${next.x},${BASE_Y} ${p.x},${BASE_Y}`}
                  fill={slopeColors[idx] ?? '#5E6861'}
                  fillOpacity={idx === 0 ? 0.52 : isHighlighted ? 0.98 : 0.88}
                  style={{ transition: 'fill-opacity 180ms ease' }}
                />
              );
            })}

            {/* Far-right descending shoulder past Zero Point */}
            <polygon
              points={`${pts[pts.length - 1].x},${pts[pts.length - 1].y} ${CHART_RIGHT},${elevToY(3250)} ${CHART_RIGHT},${BASE_Y} ${pts[pts.length - 1].x},${BASE_Y}`}
              fill="#3F4B52"
              fillOpacity={0.92}
            />

            {/* "Trekking" label inside the right-hand high-altitude slope */}
            <text
              x={1242}
              y={178}
              textAnchor="middle"
              transform="rotate(-90 1242 178)"
              className="font-sans"
              fontSize={12.5}
              fontWeight={600}
              letterSpacing={1}
              fill="#FAF6EE"
              opacity={0.92}
            >
              Trekking
            </text>

            {/* Thick dark ridge silhouette stroke */}
            <path
              d={ridgeLine}
              fill="none"
              stroke="#262B30"
              strokeWidth={3.2}
              strokeLinejoin="round"
              strokeLinecap="round"
            />

            {/* Left Y-axis & baseline frame */}
            <line x1={CHART_LEFT} y1={TOP_Y - 12} x2={CHART_LEFT} y2={BASE_Y} stroke="#262B30" strokeWidth={1.8} />
            <line x1={CHART_LEFT} y1={BASE_Y} x2={CHART_RIGHT} y2={BASE_Y} stroke="#262B30" strokeWidth={2.2} />

            {/* Subtle foreground Panchachuli snow-capped peaks anchored bottom-right */}
            <g pointerEvents="none">
              <polygon
                points="908,266 1018,196 1068,224 1142,150 1208,214 1242,178 1318,226 1358,194 1358,266"
                fill="#222C33"
                stroke="#FAF6EE"
                strokeWidth={1.2}
                strokeLinejoin="round"
              />
              {/* Crisp white snow faces */}
              <polygon points="1018,196 974,238 1002,226 1018,236 1034,218 1046,228" fill="#FAF6EE" />
              <polygon points="1142,150 1094,204 1126,188 1138,208 1152,182 1178,204" fill="#FAF6EE" />
              <polygon points="1242,178 1218,212 1236,204 1252,216 1272,202" fill="#FAF6EE" />
              <polygon points="1358,194 1326,228 1344,224 1358,234" fill="#FAF6EE" />
              {/* Subtle inner facets */}
              <polygon points="1142,150 1126,188 1142,174 1142,208" fill="#CFD8DD" opacity={0.4} />
              <polygon points="1018,196 1002,226 1020,214" fill="#CFD8DD" opacity={0.35} />
            </g>

            {/* Vertical dashed drop lines, nodes, and clickable station labels */}
            {pts.map((p) => {
              const active = p.id === selectedStopId;
              const hovered = p.id === hoveredStopId;
              const labelYOffset = p.id === 'khaliya-top' ? -30 : p.id === 'zero-point' ? -30 : p.id === 'noida' ? -30 : -28;
              return (
                <g
                  key={p.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectStop(p.id);
                  }}
                  onMouseEnter={() => onHoverStop(p.id)}
                  style={{ cursor: 'pointer' }}
                >
                  {/* Vertical dashed guide line */}
                  <line
                    x1={p.x}
                    y1={p.y}
                    x2={p.x}
                    y2={BASE_Y}
                    stroke={active ? '#FAF6EE' : '#FAF6EE'}
                    strokeWidth={active ? 2 : 1.1}
                    strokeDasharray="3.5 3.5"
                    opacity={active ? 0.95 : 0.72}
                  />
                  {/* Node dot */}
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={active ? 7 : hovered ? 6 : 4.5}
                    fill={active ? '#C8683C' : '#1F2429'}
                    stroke="#FAF6EE"
                    strokeWidth={active ? 2.2 : 1.6}
                    style={{ transition: 'r 150ms ease, fill 150ms ease' }}
                  />
                  {/* Label */}
                  <text
                    x={p.id === 'khaliya-top' ? p.x - 10 : p.id === 'noida' ? p.x + 8 : p.x}
                    y={p.y + labelYOffset}
                    textAnchor={p.id === 'noida' ? 'start' : 'middle'}
                    className="font-condensed"
                    fontSize={14}
                    fontWeight={active ? 700 : 600}
                    fill={active ? '#A64F27' : '#1F2429'}
                  >
                    {p.label}
                  </text>
                  <text
                    x={p.id === 'khaliya-top' ? p.x - 10 : p.id === 'noida' ? p.x + 8 : p.x}
                    y={p.y + labelYOffset + 15}
                    textAnchor={p.id === 'noida' ? 'start' : 'middle'}
                    className="font-sans tabular-nums"
                    fontSize={11.5}
                    fontWeight={600}
                    fill={active ? '#A64F27' : '#3E4246'}
                  >
                    {p.elev}
                  </text>
                </g>
              );
            })}

            {/* Interactive Hover Scrubbing Crosshair */}
            {scrubX !== null && scrubInfo && (
              <g pointerEvents="none">
                <line
                  x1={scrubX}
                  y1={TOP_Y}
                  x2={scrubX}
                  y2={BASE_Y}
                  stroke="#A64F27"
                  strokeWidth={1.2}
                  strokeDasharray="3 3"
                />
                <circle
                  cx={scrubX}
                  cy={scrubY}
                  r={4.5}
                  fill="#C8683C"
                  stroke="#FAF6EE"
                  strokeWidth={1.6}
                />
                <g transform={`translate(${Math.min(1195, Math.max(72, scrubX - 72))}, ${Math.max(12, scrubY - 56)})`}>
                  <rect width={144} height={36} rx={6} fill="#1F2429" fillOpacity={0.93} />
                  <text
                    x={72}
                    y={15}
                    textAnchor="middle"
                    className="font-condensed tabular-nums"
                    fontSize={12}
                    fontWeight={600}
                    fill="#FAF6EE"
                  >
                    {scrubInfo.elev.toLocaleString()}m elev · ~{scrubInfo.approxKm}km
                  </text>
                  <text
                    x={72}
                    y={29}
                    textAnchor="middle"
                    className="font-sans"
                    fontSize={9.5}
                    fill="#D8D2C5"
                  >
                    Click to inspect stop
                  </text>
                </g>
              </g>
            )}
          </svg>
        </div>
      </div>
    </section>
  );
};
