import React from 'react';
import { RouteStop, LocalHighlight } from '../data/routeData';

interface RouteMapProps {
  stops: RouteStop[];
  selectedStopId: string;
  hoveredStopId: string | null;
  routeFocus: 'all' | 'outbound' | 'return';
  onSelectStop: (id: string) => void;
  onHoverStop: (id: string | null) => void;
  onToggleRouteFocus: (focus: 'all' | 'outbound' | 'return') => void;
  onSelectHighlight: (highlight: LocalHighlight) => void;
  highlights: LocalHighlight[];
}

// Reusable illustrated pin icon matching the poster's bold charcoal teardrop pin
function MapPin({
  x,
  y,
  active,
  hovered,
  isMajor,
  isTrek,
}: {
  x: number;
  y: number;
  active: boolean;
  hovered: boolean;
  isMajor?: boolean;
  isTrek?: boolean;
}) {
  const scale = active ? 1.24 : hovered ? 1.14 : isMajor ? 1.06 : 0.88;
  const fill = active ? '#C8683C' : isTrek ? '#2F4234' : '#262B30';
  return (
    <g
      transform={`translate(${x}, ${y}) scale(${scale})`}
      style={{
        transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        transformOrigin: '0px 0px',
      }}
    >
      {active && (
        <circle
          cx={0}
          cy={-16}
          r={15}
          fill="#C8683C"
          fillOpacity={0.22}
          stroke="#C8683C"
          strokeWidth={1.5}
          strokeDasharray="3 2"
        />
      )}
      <path
        d="M0 0 C-2 -6, -10 -12, -10 -20 A10 10 0 1 1 10 -20 C10 -12, 2 -6, 0 0 Z"
        fill={fill}
        stroke="#FAF6EE"
        strokeWidth={1.2}
      />
      <circle cx={0} cy={-20} r={4} fill="#FAF6EE" />
    </g>
  );
}

// Illustrated pine tree silhouette
function PineTree({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={0.92}>
      <rect x={-2} y={0} width={4} height={9} fill="#3A2F26" />
      <polygon points="0,-32 -11,-17 11,-17" fill="#354C3B" />
      <polygon points="0,-24 -13,-8 13,-8" fill="#2A3E30" />
      <polygon points="0,-15 -14,1 14,1" fill="#354C3B" />
    </g>
  );
}

// Illustrated snow-capped mountain cluster
function MountainRange({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Left rear peak */}
      <polygon points="-44,18 -14,-18 16,18" fill="#A8B0B2" stroke="#262B30" strokeWidth={1.4} strokeLinejoin="round" />
      <polygon points="-14,-18 -24,-6 -16,-3 -11,-8 -4,-4 0,-2" fill="#FAF6EE" />
      {/* Center dominant peak */}
      <polygon points="-24,18 12,-30 48,18" fill="#8C969A" stroke="#262B30" strokeWidth={1.5} strokeLinejoin="round" />
      <polygon points="12,-30 0,-14 7,-12 13,-17 19,-11 26,-12" fill="#FAF6EE" />
      <polygon points="12,-30 26,-12 36,1 22,2 14,-8" fill="#DCE2E3" opacity={0.65} />
      {/* Right low shoulder peak */}
      <polygon points="18,18 42,-8 66,18" fill="#9DA6A8" stroke="#262B30" strokeWidth={1.3} strokeLinejoin="round" />
      <polygon points="42,-8 34,1 41,2 47,-1 51,2" fill="#FAF6EE" />
    </g>
  );
}

// Winding road vignette ornament matching the poster's plains accents
function RoadVignette({ x, y, flip = false }: { x: number; y: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x}, ${y}) ${flip ? 'scale(-1,1)' : ''}`} opacity={0.9}>
      <path
        d="M-38,26 C-12,18 24,20 14,6 C4,-8 -22,-2 -12,-14 C-4,-22 14,-22 24,-28"
        fill="none"
        stroke="#2B2E31"
        strokeWidth={11}
        strokeLinecap="round"
      />
      <path
        d="M-38,26 C-12,18 24,20 14,6 C4,-8 -22,-2 -12,-14 C-4,-22 14,-22 24,-28"
        fill="none"
        stroke="#FAF6EE"
        strokeWidth={1.3}
        strokeDasharray="4 4"
        strokeLinecap="round"
      />
      {/* Grass tufts */}
      <path d="M-24,14 l-3,-5 m3,5 l2,-6 m28,8 l-2,-5 m2,5 l3,-4" stroke="#4D6644" strokeWidth={1.4} strokeLinecap="round" />
    </g>
  );
}

// Vintage Compass Rose matching top-left of the poster
function CompassRose({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle cx={0} cy={0} r={22} fill="none" stroke="#262B30" strokeWidth={1.3} />
      <circle cx={0} cy={0} r={19} fill="none" stroke="#262B30" strokeWidth={0.6} />
      {/* Cardinal 4-point star */}
      <polygon points="0,-21 5,-5 0,0" fill="#262B30" />
      <polygon points="0,-21 -5,-5 0,0" fill="#FAF6EE" stroke="#262B30" strokeWidth={0.8} />
      <polygon points="0,21 5,5 0,0" fill="#FAF6EE" stroke="#262B30" strokeWidth={0.8} />
      <polygon points="0,21 -5,5 0,0" fill="#262B30" />
      <polygon points="21,0 5,5 0,0" fill="#262B30" />
      <polygon points="21,0 5,-5 0,0" fill="#FAF6EE" stroke="#262B30" strokeWidth={0.8} />
      <polygon points="-21,0 -5,-5 0,0" fill="#262B30" />
      <polygon points="-21,0 -5,5 0,0" fill="#FAF6EE" stroke="#262B30" strokeWidth={0.8} />
      {/* Diagonal minor points */}
      <polygon points="10,-10 3,-1 0,0 1,-3" fill="#262B30" opacity={0.7} />
      <polygon points="-10,-10 -1,-3 0,0 -3,-1" fill="#262B30" opacity={0.7} />
      <polygon points="10,10 1,3 0,0 3,1" fill="#262B30" opacity={0.7} />
      <polygon points="-10,10 -3,1 0,0 -1,3" fill="#262B30" opacity={0.7} />
      <circle cx={0} cy={0} r={2.2} fill="#C8683C" />
      <text x={0} y={-28} textAnchor="middle" className="font-condensed" fontSize={12} fontWeight={700} fill="#1F2429">N</text>
      <text x={0} y={37} textAnchor="middle" className="font-condensed" fontSize={11} fontWeight={600} fill="#1F2429">S</text>
      <text x={30} y={4} textAnchor="middle" className="font-condensed" fontSize={11} fontWeight={600} fill="#1F2429">E</text>
      <text x={-30} y={4} textAnchor="middle" className="font-condensed" fontSize={11} fontWeight={600} fill="#1F2429">W</text>
    </g>
  );
}

// Hiker illustration beside Zero Point (4,000m)
function HikerIcon({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Summit slope grass */}
      <path d="M-16,18 Q0,13 18,19" fill="none" stroke="#354C3B" strokeWidth={3.5} strokeLinecap="round" />
      {/* Backpack */}
      <rect x={-10} y={-14} width={7} height={14} rx={2} fill="#2A3E30" />
      {/* Torso */}
      <path d="M-3,-13 L5,-11 L3,2 L-4,2 Z" fill="#354C3B" />
      {/* Head */}
      <circle cx={1} cy={-18} r={4} fill="#2A3E30" />
      {/* Legs striding */}
      <path d="M-2,2 L-6,15 M2,2 L7,15" stroke="#262B30" strokeWidth={2.6} strokeLinecap="round" />
      {/* Trekking pole arm & pole */}
      <path d="M4,-10 L12,-4 L12,16" stroke="#262B30" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M-2,-10 L-8,-1 L-12,16" stroke="#525659" strokeWidth={1.4} strokeLinecap="round" fill="none" />
    </g>
  );
}

export const RouteMap: React.FC<RouteMapProps> = ({
  stops,
  selectedStopId,
  hoveredStopId,
  routeFocus,
  onSelectStop,
  onHoverStop,
  onToggleRouteFocus,
  onSelectHighlight,
  highlights,
}) => {
  // Exact main outbound road path matching the winding poster curve
  const outboundDrivePath =
    'M 62,185 C 102,175 124,186 158,196 C 188,200 208,162 238,164 C 276,162 296,138 332,145 C 362,150 384,174 414,173 C 452,172 470,152 506,158 C 538,164 552,198 580,199 C 598,199 604,176 616,170 C 632,164 636,220 656,226 C 686,232 698,176 734,168 C 758,164 770,182 792,185 C 822,189 846,184 874,193 C 910,202 938,154 966,152 C 986,150 998,170 1018,174 C 1044,178 1060,154 1084,152 C 1118,152 1134,164 1162,162';

  const balatiDrivePath = 'M 1162,162 C 1206,168 1244,166 1272,146';
  const trekPath = 'M 1272,146 C 1266,128 1256,118 1246,106 C 1248,89 1260,78 1272,70';
  // Start return arc cleanly left of the Munsiyari label and Final Stay badge so it never crosses text
  const returnArcPath = 'M 1104,228 C 986,342 360,346 66,248';

  const isOutboundDimmed = routeFocus === 'return';
  const isReturnDimmed = routeFocus === 'outbound';

  // Exact synced leg distance annotations positioned cleanly off pins and lines
  const legAnnotations = [
    { label: '58km', x: 112, y: 175, rot: 4 },
    { label: '52km', x: 198, y: 172, rot: -20 },
    { label: '56km', x: 280, y: 146, rot: -15 },
    { label: '32km', x: 376, y: 150, rot: 19 },
    { label: '46km', x: 456, y: 154, rot: -12 },
    { label: '26km', x: 548, y: 168, rot: 28 },
    { label: '36km', x: 604, y: 208, rot: -38 },
    { label: '12km', x: 642, y: 196, rot: 56 },
    { label: '75km', x: 690, y: 194, rot: -36 },
    { label: '14km', x: 764, y: 164, rot: 14 },
    { label: '62km', x: 834, y: 181, rot: 6 },
    { label: '62km', x: 912, y: 164, rot: -28 },
    { label: '25km', x: 996, y: 158, rot: 22 },
    { label: '24km', x: 1052, y: 152, rot: -26 },
    { label: '18km', x: 1124, y: 149, rot: 8 },
    { label: '10km', x: 1218, y: 178, rot: -4 },
    { label: '6.5km trek', x: 1286, y: 124, rot: 0, isSmall: true, anchor: 'start' as const },
    { label: '1km trek', x: 1284, y: 86, rot: 0, isSmall: true, anchor: 'start' as const },
  ];

  // Specific label offsets so zero text collides with pins, roads, or badges
  const getLabelCoords = (stop: RouteStop): { x: number; y: number; anchor: 'start' | 'middle' | 'end' } => {
    switch (stop.id) {
      case 'noida': return { x: 62, y: 206, anchor: 'middle' };
      case 'hapur': return { x: 158, y: 220, anchor: 'middle' };
      case 'gajraula': return { x: 238, y: 186, anchor: 'middle' };
      case 'moradabad': return { x: 332, y: 114, anchor: 'middle' };
      case 'rampur': return { x: 414, y: 196, anchor: 'middle' };
      case 'kichha': return { x: 506, y: 182, anchor: 'middle' };
      case 'sitarganj': return { x: 562, y: 224, anchor: 'middle' };
      case 'banbasa': return { x: 616, y: 127, anchor: 'middle' };
      case 'tanakpur': return { x: 656, y: 249, anchor: 'middle' };
      case 'champawat': return { x: 734, y: 124, anchor: 'middle' };
      case 'lohaghat': return { x: 792, y: 208, anchor: 'middle' };
      case 'pithoragarh': return { x: 874, y: 217, anchor: 'middle' };
      case 'thal': return { x: 966, y: 175, anchor: 'middle' };
      case 'birthi-falls': return { x: 1018, y: 198, anchor: 'middle' };
      case 'kalamuni-top': return { x: 1074, y: 108, anchor: 'middle' };
      case 'munsiyari': return { x: 1162, y: 185, anchor: 'middle' };
      case 'balati-bend': return { x: 1280, y: 170, anchor: 'middle' };
      case 'khaliya-top': return { x: 1226, y: 98, anchor: 'end' };
      case 'zero-point': return { x: 1272, y: 21, anchor: 'middle' };
      default: return { x: stop.mapX, y: stop.mapY + 22, anchor: 'middle' };
    }
  };

  return (
    <section aria-label="Interactive Route Map" className="w-full">
      {/* Section Header row with subtle interactive route focus segmented tabs */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-3 px-1">
        <div>
          <h2 className="font-condensed text-[28px] sm:text-[32px] font-bold tracking-[0.02em] text-[#1F2429] leading-none uppercase">
            Route Map
          </h2>
          <p className="text-xs text-[#5A5750] mt-1.5">
            Select any pin along the route to inspect elevation, drive time, and road notes.
          </p>
        </div>
        <div
          className="inline-flex items-center p-1 bg-[#E9E0CE] rounded-md self-start sm:self-auto"
          role="group"
          aria-label="Route path visibility"
        >
          {(
            [
              { id: 'all', label: 'Full Circuit' },
              { id: 'outbound', label: 'Outbound' },
              { id: 'return', label: 'Return Arc' },
            ] as const
          ).map((item) => {
            const active = routeFocus === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onToggleRouteFocus(item.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8683C] ${
                  active
                    ? 'bg-[#FAF6EE] text-[#1F2429] shadow-xs'
                    : 'text-[#5A5750] hover:text-[#1F2429]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Scrollable wrapper on mobile so labels never crush or collide */}
      <div className="w-full overflow-x-auto map-scroll pb-2">
        <div className="min-w-[1040px] lg:min-w-full relative">
          <svg
            viewBox="0 0 1360 358"
            className="w-full h-auto block select-none"
            role="img"
            aria-label="Illustrated cartographic road trip map from Noida to Munsiyari and Zero Point with overnight stop at Banbasa and return route via Banbasa and Rudrapur"
          >
            <defs>
              <marker
                id="returnArrowLeft"
                viewBox="0 0 10 10"
                refX="3"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto-start-reverse"
              >
                <path d="M 10 1 L 0 5 L 10 9 z" fill="#B55B34" />
              </marker>
            </defs>

            {/* Compass Rose top-left */}
            <CompassRose x={72} y={70} />

            {/* Decorative mountain ranges matching the poster's rhythm */}
            <MountainRange x={175} y={98} scale={0.78} />
            <MountainRange x={852} y={90} scale={0.95} />
            <MountainRange x={1064} y={66} scale={0.82} />

            {/* Decorative pine trees flanking valley & ridges */}
            <PineTree x={265} y={248} scale={0.8} />
            <PineTree x={282} y={258} scale={0.7} />
            <PineTree x={246} y={259} scale={0.62} />

            <PineTree x={718} y={62} scale={0.56} />
            <PineTree x={734} y={60} scale={0.64} />

            <PineTree x={755} y={266} scale={0.72} />
            <PineTree x={772} y={262} scale={0.65} />

            <PineTree x={842} y={256} scale={0.8} />
            <PineTree x={826} y={262} scale={0.68} />

            <PineTree x={922} y={230} scale={0.74} />
            <PineTree x={938} y={238} scale={0.62} />

            <PineTree x={1112} y={208} scale={0.7} />
            <PineTree x={1126} y={214} scale={0.6} />

            {/* Winding road vignettes in plains */}
            <RoadVignette x={450} y={242} />
            <RoadVignette x={496} y={94} flip />

            {/* Dashed curved return route underneath */}
            <g
              style={{
                opacity: isReturnDimmed ? 0.22 : 1,
                transition: 'opacity 200ms ease',
                cursor: 'pointer',
              }}
              onClick={() => onToggleRouteFocus(routeFocus === 'return' ? 'all' : 'return')}
            >
              <path
                d={returnArcPath}
                fill="none"
                stroke="#B95D36"
                strokeWidth={5.5}
                strokeDasharray="16 9"
                strokeLinecap="round"
                markerEnd="url(#returnArrowLeft)"
              />
              {/* Return route center label pill integrated onto the map background */}
              <rect x={368} y={308} width={396} height={26} rx={4} fill="#F4EEE2" />
              <text
                x={566}
                y={326}
                textAnchor="middle"
                className="font-condensed"
                fontSize={16}
                fontWeight={600}
                letterSpacing={0.6}
                fill="#1F2429"
              >
                <tspan fill="#B95D36">← </tspan>
                RETURN ROUTE via BANBASA &amp; RUDRAPUR
                <tspan fill="#B95D36"> →</tspan>
              </text>
            </g>

            {/* Outbound terracotta road strokes */}
            <g
              style={{
                opacity: isOutboundDimmed ? 0.22 : 1,
                transition: 'opacity 200ms ease',
              }}
            >
              {/* Subtle outer cream halo for road separation over contour lines */}
              <path
                d={outboundDrivePath}
                fill="none"
                stroke="#FAF6EE"
                strokeWidth={9}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={0.7}
              />
              <path
                d={outboundDrivePath}
                fill="none"
                stroke="#C8683C"
                strokeWidth={5.2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Small arrow chevron highlights along the main route */}
              <path d="M 102,180 l 6,1 l -4,5" fill="none" stroke="#8C3E1C" strokeWidth={1.6} />
              <path d="M 284,151 l 6,-2 l -2,6" fill="none" stroke="#8C3E1C" strokeWidth={1.6} />
              <path d="M 462,163 l 6,-2 l -3,5" fill="none" stroke="#8C3E1C" strokeWidth={1.6} />
              <path d="M 702,186 l 5,-5 l 2,6" fill="none" stroke="#8C3E1C" strokeWidth={1.6} />
              <path d="M 922,168 l 6,-3 l -2,6" fill="none" stroke="#8C3E1C" strokeWidth={1.6} />
              <path d="M 1052,158 l 6,-2 l -3,6" fill="none" stroke="#8C3E1C" strokeWidth={1.6} />

              {/* Balati Bend drive spur */}
              <path
                d={balatiDrivePath}
                fill="none"
                stroke="#C8683C"
                strokeWidth={4.5}
                strokeLinecap="round"
              />
              {/* Alpine trek spur to Khaliya Top & Zero Point */}
              <path
                d={trekPath}
                fill="none"
                stroke="#C8683C"
                strokeWidth={3.5}
                strokeDasharray="6 5"
                strokeLinecap="round"
              />

              {/* Distance callouts */}
              {legAnnotations.map((leg, i) => (
                <text
                  key={i}
                  x={leg.x}
                  y={leg.y}
                  transform={leg.rot ? `rotate(${leg.rot} ${leg.x} ${leg.y})` : undefined}
                  textAnchor={leg.anchor ?? 'middle'}
                  className="font-condensed tabular-nums"
                  fontSize={leg.isSmall ? 10 : 11.5}
                  fontWeight={600}
                  fill="#2B2E31"
                >
                  {leg.label}
                </text>
              ))}
            </g>

            {/* OVERNIGHT STAY medallion badge above Banbasa */}
            <g
              transform="translate(616, 76)"
              style={{
                cursor: 'pointer',
                opacity: isOutboundDimmed ? 0.35 : 1,
                transition: 'opacity 200ms ease',
              }}
              onClick={() => onSelectStop('banbasa')}
            >
              {/* Terracotta ribbon tails */}
              <polygon points="-44,-6 -24,-6 -24,6 -44,6 -36,0" fill="#B55B34" />
              <polygon points="44,-6 24,-6 24,6 44,6 36,0" fill="#B55B34" />
              {/* Dark scalloped circle */}
              <circle cx={0} cy={0} r={28} fill="#263038" stroke="#FAF6EE" strokeWidth={2} />
              <circle cx={0} cy={0} r={23} fill="none" stroke="#FAF6EE" strokeWidth={0.8} strokeDasharray="2.5 2" opacity={0.7} />
              <text
                x={0}
                y={-2}
                textAnchor="middle"
                className="font-condensed"
                fontSize={10.5}
                fontWeight={600}
                letterSpacing={0.5}
                fill="#FAF6EE"
              >
                OVERNIGHT
              </text>
              <text
                x={0}
                y={10}
                textAnchor="middle"
                className="font-condensed"
                fontSize={10.5}
                fontWeight={600}
                letterSpacing={0.5}
                fill="#FAF6EE"
              >
                STAY
              </text>
            </g>

            {/* BASE STAY: BRAHM KAMAL LODGE pill below Munsiyari with clean spacing */}
            <g
              transform="translate(1162, 211)"
              style={{
                cursor: 'pointer',
                opacity: isOutboundDimmed ? 0.35 : 1,
                transition: 'opacity 200ms ease',
              }}
              onClick={() => onSelectStop('munsiyari')}
            >
              <rect
                x={-68}
                y={0}
                width={136}
                height={32}
                rx={12}
                fill="#2F4234"
                stroke="#FAF6EE"
                strokeWidth={1.2}
              />
              <text
                x={0}
                y={12}
                textAnchor="middle"
                className="font-condensed"
                fontSize={9}
                fontWeight={600}
                letterSpacing={0.5}
                fill="#FAF6EE"
              >
                BASE STAY:
              </text>
              <text
                x={0}
                y={24}
                textAnchor="middle"
                className="font-condensed"
                fontSize={9.5}
                fontWeight={600}
                letterSpacing={0.4}
                fill="#F0DEC2"
              >
                BRAHM KAMAL LODGE
              </text>
            </g>

            {/* Hiker icon clear to the right of Zero Point */}
            <HikerIcon x={1330} y={46} />

            {/* LOCAL HIGHLIGHTS framed card on the map (lower right) */}
            <g transform="translate(1090, 256)">
              <rect
                x={0}
                y={0}
                width={236}
                height={96}
                rx={10}
                fill="#FAF6EE"
                stroke="#262B30"
                strokeWidth={1.5}
              />
              <text
                x={118}
                y={20}
                textAnchor="middle"
                className="font-condensed"
                fontSize={12.5}
                fontWeight={700}
                letterSpacing={0.5}
                fill="#1F2429"
              >
                LOCAL HIGHLIGHTS
              </text>
              <foreignObject x={12} y={25} width={212} height={64}>
                <div className="text-[11px] leading-[1.35] text-center font-medium text-[#2A2D30]">
                  {highlights.slice(0, 4).map((h, idx) => (
                    <React.Fragment key={h.id}>
                      <button
                        type="button"
                        onClick={() => onSelectHighlight(h)}
                        className="hover:text-[#C8683C] hover:underline transition-colors cursor-pointer font-semibold focus-visible:outline-1 focus-visible:outline-[#C8683C]"
                      >
                        {h.name.split(' / ')[0]}
                      </button>
                      {idx < Math.min(3, highlights.length - 1) ? ', ' : ''}
                    </React.Fragment>
                  ))}
                  {highlights.length > 4 && (
                    <div className="mt-1.5">
                      <button
                        type="button"
                        onClick={() => onSelectHighlight(highlights[0])}
                        className="text-[10.5px] font-bold text-[#A64F27] hover:underline cursor-pointer"
                      >
                        View all {highlights.length} places →
                      </button>
                    </div>
                  )}
                </div>
              </foreignObject>
            </g>

            {/* Interactive Waypoint Pins & Labels */}
            {stops.map((stop) => {
              const active = stop.id === selectedStopId;
              const hovered = stop.id === hoveredStopId;
              const label = getLabelCoords(stop);
              const isMajor =
                stop.id === 'noida' ||
                stop.id === 'banbasa' ||
                stop.id === 'tanakpur' ||
                stop.id === 'munsiyari' ||
                stop.id === 'zero-point';

              return (
                <g
                  key={stop.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${stop.name}${stop.elevation ? `, ${stop.elevation.toLocaleString()} meters` : ''}. Click for details.`}
                  onClick={() => onSelectStop(stop.id)}
                  onMouseEnter={() => onHoverStop(stop.id)}
                  onMouseLeave={() => onHoverStop(null)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectStop(stop.id);
                    }
                  }}
                  style={{
                    cursor: 'pointer',
                    opacity: isOutboundDimmed && stop.id !== 'noida' && stop.id !== 'banbasa' && stop.id !== 'munsiyari' ? 0.3 : 1,
                    transition: 'opacity 200ms ease',
                  }}
                  className="focus:outline-none"
                >
                  {/* Generous invisible hit area for effortless tapping/hovering */}
                  <circle cx={stop.mapX} cy={stop.mapY - 12} r={20} fill="transparent" />

                  <MapPin
                    x={stop.mapX}
                    y={stop.mapY}
                    active={active}
                    hovered={hovered}
                    isMajor={isMajor}
                    isTrek={stop.isTrek}
                  />

                  {/* Stop Name & Sublabel */}
                  <text
                    x={label.x}
                    y={label.y}
                    textAnchor={label.anchor}
                    className="font-condensed"
                    fontSize={isMajor ? 15 : 13.5}
                    fontWeight={active ? 700 : 600}
                    fill={active ? '#A64F27' : '#1F2429'}
                    style={{ transition: 'fill 160ms ease' }}
                  >
                    {stop.name}
                  </text>
                  {stop.sublabel && (
                    <text
                      x={label.x}
                      y={label.y + 13}
                      textAnchor={label.anchor}
                      className="font-sans tabular-nums"
                      fontSize={stop.id === 'noida' ? 9.5 : 10.5}
                      fontWeight={stop.id === 'noida' ? 600 : 500}
                      fill={active ? '#A64F27' : '#4A4E52'}
                    >
                      {stop.sublabel}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
};
