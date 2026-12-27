import { useMemo, useState } from "react";
import { AIRPORT_HUBS, EXPANSION_REGIONS } from "../data/aviationData";
import type { AirportHub, ExpansionRegion } from "../types";

interface GlobalAviationMapProps {
  mode?: "network" | "expansion";
  selectedAirportCode?: string;
  onSelectAirport?: (hub: AirportHub) => void;
  selectedRegionId?: string;
  onSelectRegion?: (region: ExpansionRegion) => void;
}

const MAP_WIDTH = 960;
const MAP_HEIGHT = 460;

function project(lat: number, lon: number): [number, number] {
  const x = ((lon + 180) / 360) * MAP_WIDTH;
  const clampedLat = Math.max(-62, Math.min(76, lat));
  const y = ((76 - clampedLat) / 138) * MAP_HEIGHT;
  return [x, y];
}

function makeArcPath(lat1: number, lon1: number, lat2: number, lon2: number): string {
  const [x1, y1] = project(lat1, lon1);
  const [x2, y2] = project(lat2, lon2);
  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2;
  const dist = Math.hypot(x2 - x1, y2 - y1);
  const lift = Math.min(95, dist * 0.24);
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${midX.toFixed(1)} ${(midY - lift).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

// Simplified stylized continent polygons for a crisp aerospace radar aesthetic
const CONTINENTS: string[] = [
  // North America
  "M 86 80 L 145 58 L 218 52 L 285 68 L 315 110 L 292 145 L 258 175 L 238 205 L 215 215 L 185 190 L 152 178 L 130 148 L 105 128 Z",
  // Greenland
  "M 328 32 L 385 24 L 408 55 L 368 82 L 330 68 Z",
  // South America
  "M 255 248 L 308 250 L 348 288 L 342 332 L 306 392 L 284 420 L 268 380 L 258 328 L 242 288 Z",
  // Europe
  "M 432 82 L 478 60 L 535 66 L 560 95 L 542 132 L 502 146 L 465 144 L 442 128 L 430 105 Z",
  // Africa
  "M 436 172 L 504 162 L 558 182 L 590 228 L 574 285 L 544 342 L 508 368 L 486 332 L 468 272 L 432 240 L 420 202 Z",
  // Madagascar
  "M 588 308 L 602 302 L 604 338 L 590 344 Z",
  // Asia
  "M 548 64 L 642 46 L 760 54 L 840 82 L 858 118 L 814 148 L 784 188 L 744 218 L 700 226 L 664 252 L 636 226 L 594 210 L 562 178 L 544 128 Z",
  // Japan / Archipelago accents
  "M 822 148 L 836 138 L 842 162 L 826 172 Z",
  "M 716 254 L 778 260 L 792 276 L 732 272 Z",
  // Australia
  "M 762 316 L 832 306 L 872 342 L 860 382 L 810 388 L 768 366 Z",
];

export function GlobalAviationMap({
  mode = "network",
  selectedAirportCode = "KGL",
  onSelectAirport,
  selectedRegionId = "rwanda",
  onSelectRegion,
}: GlobalAviationMapProps) {
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const kigali = AIRPORT_HUBS[0];

  const activeAirport = useMemo(
    () => AIRPORT_HUBS.find((h) => h.code === selectedAirportCode) || kigali,
    [selectedAirportCode, kigali]
  );

  const activeRegion = useMemo(
    () => EXPANSION_REGIONS.find((r) => r.id === selectedRegionId) || EXPANSION_REGIONS[0],
    [selectedRegionId]
  );

  const routesFromHub = useMemo(() => {
    if (mode === "expansion") {
      return EXPANSION_REGIONS.slice(1).map((reg) => ({
        id: reg.id,
        d: makeArcPath(kigali.lat, kigali.lon, reg.lat, reg.lon),
        active: reg.id === activeRegion.id,
      }));
    }
    return AIRPORT_HUBS.filter((h) => h.code !== activeAirport.code).map((h) => ({
      id: `${activeAirport.code}-${h.code}`,
      d: makeArcPath(activeAirport.lat, activeAirport.lon, h.lat, h.lon),
      active: h.region === "Africa" || activeAirport.code === "KGL",
    }));
  }, [mode, activeAirport, activeRegion, kigali]);

  return (
    <div className="relative w-full overflow-hidden rounded-xl bg-[#081526] border border-[#1a314e]">
      {/* Subtle coordinate grid header */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 text-[11px] font-mono text-sky-200/80">
        <span className="tabular-nums">
          {mode === "expansion"
            ? "GLOBAL EXPANSION CORRIDORS · ORIGIN: KIGALI, RWANDA"
            : `ACTIVE HUB: ${activeAirport.code} (${activeAirport.icao}) · ${activeAirport.lat.toFixed(2)}°, ${activeAirport.lon.toFixed(2)}°`}
        </span>
        <span className="hidden sm:inline text-slate-400">
          {hoveredLabel || "Select any marker to inspect"}
        </span>
      </div>

      <div className="relative aspect-[960/460] w-full">
        <svg
          viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
          className="h-full w-full block"
          role="img"
          aria-label="Interactive global aviation hub and flight route map"
        >
          <defs>
            <radialGradient id="oceanGlow" cx="56%" cy="54%" r="60%">
              <stop offset="0%" stopColor="#132e4f" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#071120" stopOpacity="1" />
            </radialGradient>
          </defs>

          <rect x="0" y="0" width={MAP_WIDTH} height={MAP_HEIGHT} fill="url(#oceanGlow)" />

          {/* Graticule lines */}
          {[80, 160, 240, 320, 400].map((y) => (
            <line
              key={`lat-${y}`}
              x1="0"
              y1={y}
              x2={MAP_WIDTH}
              y2={y}
              stroke="rgba(148,163,184,0.09)"
              strokeWidth="1"
            />
          ))}
          {[120, 240, 360, 480, 600, 720, 840].map((x) => (
            <line
              key={`lon-${x}`}
              x1={x}
              y1="0"
              x2={x}
              y2={MAP_HEIGHT}
              stroke="rgba(148,163,184,0.09)"
              strokeWidth="1"
            />
          ))}

          {/* Equator reference */}
          <line
            x1="0"
            y1={project(0, 0)[1]}
            x2={MAP_WIDTH}
            y2={project(0, 0)[1]}
            stroke="rgba(56,189,248,0.18)"
            strokeDasharray="4 6"
            strokeWidth="1"
          />

          {/* Continents */}
          <g fill="#142942" stroke="rgba(148,163,184,0.28)" strokeWidth="1">
            {CONTINENTS.map((path, idx) => (
              <path key={idx} d={path} />
            ))}
          </g>

          {/* Great-circle route arcs */}
          <g fill="none">
            {routesFromHub.map((route) => (
              <path
                key={route.id}
                d={route.d}
                stroke={route.active ? "rgba(56,189,248,0.72)" : "rgba(148,163,184,0.28)"}
                strokeWidth={route.active ? 1.8 : 1.1}
                strokeDasharray="5 5"
                className={route.active ? "animate-route-dash" : ""}
              />
            ))}
          </g>

          {/* Markers */}
          {mode === "expansion"
            ? EXPANSION_REGIONS.map((reg) => {
                const [cx, cy] = project(reg.lat, reg.lon);
                const isSelected = reg.id === activeRegion.id;
                const isHq = reg.id === "rwanda";
                return (
                  <g
                    key={reg.id}
                    className="cursor-pointer"
                    onClick={() => onSelectRegion?.(reg)}
                    onMouseEnter={() => setHoveredLabel(`${reg.phase}: ${reg.title}`)}
                    onMouseLeave={() => setHoveredLabel(null)}
                  >
                    {isSelected && (
                      <circle
                        cx={cx}
                        cy={cy}
                        r={16}
                        fill="rgba(56,189,248,0.16)"
                        stroke="rgba(56,189,248,0.65)"
                        strokeWidth="1"
                      />
                    )}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isHq ? 7 : isSelected ? 6.5 : 5}
                      fill={isHq ? "#38bdf8" : isSelected ? "#f8fafc" : "#0ea5e9"}
                      stroke="#081526"
                      strokeWidth="2"
                    />
                    <text
                      x={cx + 11}
                      y={cy + 4}
                      fill={isSelected ? "#ffffff" : "#cbd5e1"}
                      fontSize="11"
                      fontFamily="IBM Plex Mono, monospace"
                      fontWeight={isSelected ? "600" : "500"}
                    >
                      {reg.phase} · {reg.id === "rwanda" ? "Kigali HQ" : reg.id.charAt(0).toUpperCase() + reg.id.slice(1)}
                    </text>
                  </g>
                );
              })
            : AIRPORT_HUBS.map((hub) => {
                const [cx, cy] = project(hub.lat, hub.lon);
                const isSelected = hub.code === activeAirport.code;
                const isHq = hub.code === "KGL";
                const labelOffsetX = hub.code === "FRA" ? -34 : hub.code === "CDG" ? -38 : hub.code === "LHR" ? -38 : 9;
                const labelOffsetY = hub.code === "FRA" ? -9 : hub.code === "CDG" ? 13 : hub.code === "NBO" ? 13 : 4;
                return (
                  <g
                    key={hub.code}
                    className="cursor-pointer"
                    onClick={() => onSelectAirport?.(hub)}
                    onMouseEnter={() => setHoveredLabel(`${hub.name} (${hub.code}) · ${hub.country}`)}
                    onMouseLeave={() => setHoveredLabel(null)}
                  >
                    {isSelected && (
                      <circle
                        cx={cx}
                        cy={cy}
                        r={14}
                        fill="rgba(56,189,248,0.18)"
                        stroke="rgba(56,189,248,0.75)"
                        strokeWidth="1"
                      />
                    )}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? 6 : isHq ? 5.5 : 4.2}
                      fill={isSelected ? "#ffffff" : isHq ? "#38bdf8" : "#7dd3fc"}
                      stroke="#081526"
                      strokeWidth="1.8"
                    />
                    <text
                      x={cx + labelOffsetX}
                      y={cy + labelOffsetY}
                      fill={isSelected ? "#ffffff" : "rgba(226,232,240,0.85)"}
                      fontSize="10.5"
                      fontFamily="IBM Plex Mono, monospace"
                      fontWeight={isSelected ? "600" : "500"}
                    >
                      {hub.code}
                    </text>
                  </g>
                );
              })}
        </svg>
      </div>
    </div>
  );
}
