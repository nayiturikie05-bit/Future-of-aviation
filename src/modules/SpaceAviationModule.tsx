import { MEDIA, SPACE_VEHICLES } from "../data/aviationData";
import { ImageWithFallback } from "../components/ImageWithFallback";

const ALTITUDE_BANDS = [
  { name: "Commercial Aviation Cruise", alt: "9 – 13 km", y: 205, desc: "Airliners, hydrogen concepts & blended-wing cargo" },
  { name: "Stratospheric Supersonic & HAPS", alt: "18 – 22 km", y: 155, desc: "Mach 1.7 passenger jets & solar pseudo-satellites" },
  { name: "Kármán Line (Edge of Space)", alt: "100 km", y: 105, desc: "Boundary between aeronautics and astronautics" },
  { name: "Low Earth Orbit (LEO)", alt: "400 – 1,200 km", y: 52, desc: "Spaceplanes, ADS-B tracking satellites & orbital stations" },
];

export function SpaceAviationModule() {
  return (
    <div className="space-y-8 pb-12">
      <div>
        <p className="text-xs font-medium text-[#0284c7]">
          Aerospace &amp; Space Exploration
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#0b192c] mt-1">
          Space Aviation &amp; Orbital Systems
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl">
          Reusable launch vehicles, single-stage-to-orbit spaceplanes, satellite aviation networks, and next-generation orbital transportation research.
        </p>
      </div>

      {/* Hero Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 bg-[#0b192c] rounded-2xl overflow-hidden min-h-[300px] relative">
          <ImageWithFallback
            src={MEDIA.spaceplane}
            alt="Reusable single-stage spaceplane climbing above Earth's curved horizon"
            className="w-full h-full object-cover"
            fallbackTitle="Spaceplane Orbital Ascent"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(7,17,32,0) 40%, rgba(7,17,32,0.88) 100%)",
            }}
          />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <p className="text-xs font-mono text-sky-300">REUSABLE AEROSPACE CONCEPT</p>
            <h2 className="font-display text-xl font-semibold mt-1">
              Horizontal-Takeoff Spaceplanes
            </h2>
            <p className="text-xs text-slate-200/90 mt-1 max-w-lg">
              Merging conventional runway infrastructure with orbital propulsion to lower turnaround costs and expand point-to-point aerospace research.
            </p>
          </div>
        </div>

        {/* SVG Altitude Strata Diagram */}
        <div className="lg:col-span-5 bg-[#081526] border border-[#1a314e] rounded-2xl p-6 text-white flex flex-col">
          <h3 className="text-sm font-semibold">Atmospheric &amp; Orbital Altitude Layers</h3>
          <p className="text-xs text-slate-400 mt-0.5 mb-4">Not to linear scale · Operational altitude envelope</p>
          <svg viewBox="0 0 380 240" className="w-full flex-1" role="img" aria-label="Altitude envelope diagram">
            <defs>
              <linearGradient id="atmGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#050b14" />
                <stop offset="50%" stopColor="#0d2545" />
                <stop offset="100%" stopColor="#1e4976" />
              </linearGradient>
            </defs>
            <rect x="0" y="0" width="380" height="240" rx="10" fill="url(#atmGrad)" />
            {ALTITUDE_BANDS.map((band) => (
              <g key={band.name}>
                <line
                  x1="16"
                  y1={band.y}
                  x2="364"
                  y2={band.y}
                  stroke={band.alt === "100 km" ? "rgba(56,189,248,0.65)" : "rgba(148,163,184,0.25)"}
                  strokeDasharray={band.alt === "100 km" ? "6 4" : "2 4"}
                  strokeWidth="1"
                />
                <circle cx="24" cy={band.y} r="3.5" fill={band.alt === "100 km" ? "#38bdf8" : "#cbd5e1"} />
                <text x="36" y={band.y - 7} fill="#f8fafc" fontSize="11" fontWeight="600" fontFamily="DM Sans, sans-serif">
                  {band.name}
                </text>
                <text x="36" y={band.y + 11} fill="#94a3b8" fontSize="9.5" fontFamily="DM Sans, sans-serif">
                  {band.desc}
                </text>
                <text x="360" y={band.y - 7} textAnchor="end" fill="#7dd3fc" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                  {band.alt}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>

      {/* Vehicle Profiles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {SPACE_VEHICLES.map((v) => (
          <div
            key={v.id}
            className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col"
          >
            <span className="text-[11px] font-medium text-[#0284c7]">{v.type}</span>
            <h3 className="text-base font-semibold text-[#0b192c] mt-1">{v.name}</h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">{v.missionRole}</p>
            <div className="mt-auto pt-4 border-t border-slate-100 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Target Apogee</span>
                <span className="font-mono tabular-nums font-medium text-[#0b192c]">
                  {v.apogeeKm.toLocaleString()} km
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Reusability</span>
                <span className="text-slate-700 text-right">{v.reusability}</span>
              </div>
              <div className="pt-1 text-[11px] text-slate-500">{v.propulsion}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
