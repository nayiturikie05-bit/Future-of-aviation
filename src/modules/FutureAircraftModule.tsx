import { useMemo, useState } from "react";
import { FUTURE_AIRCRAFT } from "../data/aviationData";
import { ImageWithFallback } from "../components/ImageWithFallback";
import type { AircraftCategory, FutureAircraft } from "../types";

const CATEGORIES: Array<"All" | AircraftCategory> = [
  "All",
  "Electric",
  "Hydrogen",
  "Supersonic",
  "Hypersonic",
  "eVTOL",
  "Autonomous",
  "Helicopter",
  "Cargo",
  "Spaceplane",
];

export function FutureAircraftModule() {
  const [category, setCategory] = useState<"All" | AircraftCategory>("All");
  const [selected, setSelected] = useState<FutureAircraft>(FUTURE_AIRCRAFT[0]);
  const [compareIds, setCompareIds] = useState<string[]>([
    "elec-regional",
    "lh2-airliner",
    "sst-mach17",
  ]);

  const filtered = useMemo(() => {
    if (category === "All") return FUTURE_AIRCRAFT;
    return FUTURE_AIRCRAFT.filter((a) => a.category === category);
  }, [category]);

  const compared = useMemo(
    () => FUTURE_AIRCRAFT.filter((a) => compareIds.includes(a.id)),
    [compareIds]
  );

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.length > 1 ? prev.filter((x) => x !== id) : prev;
      if (prev.length >= 4) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  return (
    <div className="space-y-8 pb-12">
      <div>
        <p className="text-xs font-medium text-[#0284c7]">Next-Generation Aerospace Fleet</p>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#0b192c] mt-1">
          Future Aircraft Technology
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl">
          Compare electric regional planes, cryogenic hydrogen jets, supersonic transports, eVTOL air taxis, autonomous freighters, and reusable spaceplanes.
        </p>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-1.5">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
              category === cat
                ? "bg-[#0b192c] text-white border-[#0b192c]"
                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Selected Showcase */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 min-h-[260px] bg-[#0b192c]">
          <ImageWithFallback
            src={selected.image}
            alt={selected.name}
            className="w-full h-full object-cover"
            fallbackTitle={`${selected.category} · ${selected.name}`}
          />
        </div>
        <div className="lg:col-span-6 p-6 lg:p-8 flex flex-col">
          <p className="text-xs font-medium text-[#0284c7]">
            {selected.category} · Target entry {selected.entryTarget}
          </p>
          <h2 className="font-display text-2xl font-semibold text-[#0b192c] mt-1">
            {selected.name}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {selected.manufacturer} · {selected.propulsion}
          </p>
          <p className="text-sm text-slate-600 leading-relaxed mt-4">
            {selected.description}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-5 border-t border-slate-200">
            <div>
              <div className="text-[11px] text-slate-500">Range</div>
              <div className="text-base font-mono tabular-nums font-semibold text-[#0b192c]">
                {selected.rangeKm.toLocaleString()} km
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-500">Cruise Speed</div>
              <div className="text-base font-mono tabular-nums font-semibold text-[#0b192c]">
                {selected.cruiseSpeedKmh.toLocaleString()} km/h
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-500">CO₂ Cut</div>
              <div className="text-base font-mono tabular-nums font-semibold text-[#0284c7]">
                −{selected.emissionsReduction}%
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-500">Service Ceiling</div>
              <div className="text-base font-mono tabular-nums font-semibold text-[#0b192c]">
                {(selected.altitudeM / 1000).toFixed(1)} km
              </div>
            </div>
          </div>

          <div className="mt-5 space-y-1.5">
            <p className="text-xs font-semibold text-[#0b192c]">Key Engineering Innovations</p>
            {selected.keyInnovations.map((inv) => (
              <div key={inv} className="text-xs text-slate-600 flex items-start gap-2">
                <span className="text-[#0284c7]">—</span>
                <span>{inv}</span>
              </div>
            ))}
          </div>

          <div className="mt-auto pt-5 flex items-center justify-between">
            <span className="text-xs text-slate-500">Capacity: {selected.capacity}</span>
            <button
              onClick={() => toggleCompare(selected.id)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                compareIds.includes(selected.id)
                  ? "bg-slate-100 text-[#0b192c] border border-slate-300"
                  : "bg-[#0284c7] text-white hover:bg-[#0369a1]"
              }`}
            >
              {compareIds.includes(selected.id) ? "In Comparison" : "Add to Compare"}
            </button>
          </div>
        </div>
      </div>

      {/* Catalog Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((item) => {
          const isActive = item.id === selected.id;
          return (
            <button
              key={item.id}
              onClick={() => setSelected(item)}
              className={`text-left bg-white rounded-xl overflow-hidden border transition-colors flex flex-col ${
                isActive
                  ? "border-[#0284c7] ring-1 ring-[#0284c7]/30"
                  : "border-slate-200 hover:border-slate-300"
              }`}
            >
              {item.image ? (
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#0b192c]">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    fallbackTitle={item.name}
                  />
                </div>
              ) : (
                <div className="aspect-[16/10] w-full bg-gradient-to-br from-[#0b192c] via-[#132844] to-[#1e3a5f] p-5 flex flex-col justify-between text-white">
                  <span className="text-[11px] font-mono text-sky-300">
                    {item.category.toUpperCase()} CONCEPT
                  </span>
                  <div>
                    <div className="font-mono text-2xl font-semibold tabular-nums">
                      {item.cruiseSpeedKmh.toLocaleString()} km/h
                    </div>
                    <div className="text-xs text-slate-300 mt-0.5">
                      {item.propulsion}
                    </div>
                  </div>
                </div>
              )}
              <div className="p-4 flex-1 flex flex-col">
                <p className="text-[11px] text-[#0284c7] font-medium">
                  {item.category} · {item.entryTarget}
                </p>
                <h3 className="text-sm font-semibold text-[#0b192c] mt-1">{item.name}</h3>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">{item.description}</p>
                <div className="mt-auto pt-3 flex items-center justify-between text-[11px] font-mono tabular-nums text-slate-500 border-t border-slate-100">
                  <span>{item.rangeKm.toLocaleString()} km</span>
                  <span>−{item.emissionsReduction}% CO₂</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Side-by-Side Comparison */}
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div>
            <h3 className="text-base font-semibold text-[#0b192c]">
              Performance &amp; Emissions Comparison
            </h3>
            <p className="text-xs text-slate-500">
              Select up to 4 aircraft above to compare range and lifecycle CO₂ reduction potential.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {compared.map((a) => {
            const maxRange = Math.max(...compared.map((x) => x.rangeKm), 1);
            const rangePct = Math.max(8, (a.rangeKm / maxRange) * 100);
            return (
              <div
                key={a.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 md:items-center py-2.5 border-b border-slate-100 last:border-b-0"
              >
                <div className="md:col-span-3">
                  <div className="text-xs font-semibold text-[#0b192c]">{a.name}</div>
                  <div className="text-[11px] text-slate-500">
                    {a.category} · {a.cruiseSpeedKmh.toLocaleString()} km/h
                  </div>
                </div>
                <div className="md:col-span-5">
                  <div className="flex justify-between text-[11px] text-slate-500 mb-1">
                    <span>Range</span>
                    <span className="font-mono tabular-nums text-[#0b192c]">
                      {a.rangeKm.toLocaleString()} km
                    </span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#0b192c] rounded-full transition-all duration-300"
                      style={{ width: `${rangePct}%` }}
                    />
                  </div>
                </div>
                <div className="md:col-span-4">
                  <div className="flex justify-between text-[11px] text-slate-500 mb-1">
                    <span>Est. Emissions Cut</span>
                    <span className="font-mono tabular-nums text-[#0284c7] font-medium">
                      −{a.emissionsReduction}%
                    </span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#0284c7] rounded-full transition-all duration-300"
                      style={{ width: `${a.emissionsReduction}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
