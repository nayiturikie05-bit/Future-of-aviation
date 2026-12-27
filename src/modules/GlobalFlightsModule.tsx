import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { AIRLINES, AIRPORT_HUBS, FLIGHT_SCHEDULES } from "../data/aviationData";
import { GlobalAviationMap } from "../components/GlobalAviationMap";
import type { AirportHub } from "../types";

function haversineKm(a: AirportHub, b: AirportHub): number {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLon = ((b.lon - a.lon) * Math.PI) / 180;
  const lat1 = (a.lat * Math.PI) / 180;
  const lat2 = (b.lat * Math.PI) / 180;
  const s =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(lat1) * Math.cos(lat2);
  return Math.round(2 * R * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s)));
}

export function GlobalFlightsModule() {
  const [selectedHub, setSelectedHub] = useState<AirportHub>(AIRPORT_HUBS[0]);
  const [originCode, setOriginCode] = useState("KGL");
  const [destCode, setDestCode] = useState("CDG");
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"schedules" | "airlines" | "airports">("schedules");

  const routeCalc = useMemo(() => {
    const o = AIRPORT_HUBS.find((h) => h.code === originCode) || AIRPORT_HUBS[0];
    const d = AIRPORT_HUBS.find((h) => h.code === destCode) || AIRPORT_HUBS[5];
    const km = haversineKm(o, d);
    const hrsJet = km / 840;
    const hrsSupersonic = km / 1850;
    const co2Jet = Math.round(km * 0.088);
    const co2Saf = Math.round(co2Jet * 0.45);
    return { o, d, km, hrsJet, hrsSupersonic, co2Jet, co2Saf };
  }, [originCode, destCode]);

  const filteredFlights = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FLIGHT_SCHEDULES;
    return FLIGHT_SCHEDULES.filter(
      (f) =>
        f.flightNo.toLowerCase().includes(q) ||
        f.airline.toLowerCase().includes(q) ||
        f.origin.toLowerCase().includes(q) ||
        f.destination.toLowerCase().includes(q) ||
        f.aircraft.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="space-y-8 pb-12">
      {/* Header & Notice */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#0284c7]">
            Global Aviation Network &amp; Smart Flight Management
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#0b192c] mt-1">
            Global Flights &amp; Route Explorer
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Inspect international airport hubs, explore simulated sample schedules, and estimate great-circle flight times and emissions.
          </p>
        </div>
        <p className="text-xs text-slate-500 max-w-xs md:text-right">
          Illustrative sample dataset for education. Live ADS-B tracking and bookings require authorized airline data providers.
        </p>
      </div>

      {/* Map + Hub Inspector + Route Estimator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-8">
          <GlobalAviationMap
            mode="network"
            selectedAirportCode={selectedHub.code}
            onSelectAirport={(hub) => {
              setSelectedHub(hub);
              if (hub.code !== originCode) setDestCode(hub.code);
            }}
          />
        </div>

        <div className="lg:col-span-4 flex flex-col gap-5">
          {/* Hub Detail */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 flex-1">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>{selectedHub.region} · {selectedHub.smartTier}</span>
              <span className="font-mono text-[#0284c7]">{selectedHub.icao}</span>
            </div>
            <h2 className="text-lg font-semibold text-[#0b192c] mt-1.5">
              {selectedHub.name}
            </h2>
            <p className="text-xs text-slate-500">
              {selectedHub.city}, {selectedHub.country}
            </p>
            <p className="text-xs text-slate-600 leading-relaxed mt-3">
              {selectedHub.notes}
            </p>
            <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-slate-200">
              <div>
                <div className="text-[11px] text-slate-500">Elevation</div>
                <div className="text-sm font-mono tabular-nums font-semibold text-[#0b192c]">
                  {selectedHub.elevationFt.toLocaleString()} ft
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-500">Runway</div>
                <div className="text-sm font-mono tabular-nums font-semibold text-[#0b192c]">
                  {selectedHub.runwayLengthM.toLocaleString()} m
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-500">Clean Grid</div>
                <div className="text-sm font-mono tabular-nums font-semibold text-[#0b192c]">
                  {selectedHub.greenEnergyShare}%
                </div>
              </div>
            </div>
          </div>

          {/* Route Planner */}
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-[#0b192c] mb-3">
              Great-Circle Route Estimator
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="text-[11px] text-slate-500">Origin</span>
                <select
                  value={originCode}
                  onChange={(e) => {
                    setOriginCode(e.target.value);
                    const found = AIRPORT_HUBS.find((h) => h.code === e.target.value);
                    if (found) setSelectedHub(found);
                  }}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-medium text-[#0b192c]"
                >
                  {AIRPORT_HUBS.map((h) => (
                    <option key={h.code} value={h.code}>
                      {h.code} — {h.city}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="text-[11px] text-slate-500">Destination</span>
                <select
                  value={destCode}
                  onChange={(e) => setDestCode(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-medium text-[#0b192c]"
                >
                  {AIRPORT_HUBS.map((h) => (
                    <option key={h.code} value={h.code}>
                      {h.code} — {h.city}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-slate-200 text-xs">
              <div>
                <div className="text-slate-500">Distance</div>
                <div className="font-mono tabular-nums text-base font-semibold text-[#0b192c]">
                  {routeCalc.km.toLocaleString()} km
                </div>
              </div>
              <div>
                <div className="text-slate-500">Est. Time (Jet / SST)</div>
                <div className="font-mono tabular-nums text-base font-semibold text-[#0b192c]">
                  {routeCalc.hrsJet.toFixed(1)}h / {routeCalc.hrsSupersonic.toFixed(1)}h
                </div>
              </div>
              <div>
                <div className="text-slate-500">CO₂ / pax (Jet-A)</div>
                <div className="font-mono tabular-nums text-sm font-medium text-slate-700">
                  {routeCalc.co2Jet} kg
                </div>
              </div>
              <div>
                <div className="text-slate-500">CO₂ / pax (SAF blend)</div>
                <div className="font-mono tabular-nums text-sm font-medium text-[#0284c7]">
                  {routeCalc.co2Saf} kg
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Directory Tabs */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 border-b border-slate-200">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit">
            {[
              { id: "schedules" as const, label: "Sample Schedules" },
              { id: "airlines" as const, label: "Airlines Directory" },
              { id: "airports" as const, label: "Global Airports" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === tab.id
                    ? "bg-white text-[#0b192c] shadow-sm"
                    : "text-slate-600 hover:text-[#0b192c]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === "schedules" && (
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter flight, hub, aircraft..."
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-slate-50 focus:outline-none focus:border-[#0284c7]"
              />
            </div>
          )}
        </div>

        <div className="overflow-x-auto">
          {activeTab === "schedules" && (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] font-medium text-slate-500 bg-slate-50/70">
                  <th className="py-3 px-5">Flight</th>
                  <th className="py-3 px-4">Airline</th>
                  <th className="py-3 px-4">Route</th>
                  <th className="py-3 px-4">Aircraft</th>
                  <th className="py-3 px-4">Times</th>
                  <th className="py-3 px-4">Propulsion</th>
                  <th className="py-3 px-4 text-right">Distance</th>
                  <th className="py-3 px-5 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {filteredFlights.map((f) => (
                  <tr key={f.flightNo} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-5 font-mono font-semibold text-[#0b192c]">
                      {f.flightNo}
                    </td>
                    <td className="py-3 px-4 text-slate-700">{f.airline}</td>
                    <td className="py-3 px-4 font-mono text-[#0b192c]">
                      {f.origin} → {f.destination}
                    </td>
                    <td className="py-3 px-4 text-slate-600">{f.aircraft}</td>
                    <td className="py-3 px-4 font-mono tabular-nums text-slate-600">
                      {f.departure} – {f.arrival}
                    </td>
                    <td className="py-3 px-4 text-slate-600">{f.propulsion}</td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-700">
                      {f.distanceKm.toLocaleString()} km
                    </td>
                    <td className="py-3 px-5 text-right font-medium text-[#0b192c]">
                      <span
                        className={
                          f.status === "Delayed"
                            ? "text-amber-700"
                            : f.status === "Boarding"
                            ? "text-[#0284c7]"
                            : "text-emerald-700"
                        }
                      >
                        {f.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTab === "airlines" && (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] font-medium text-slate-500 bg-slate-50/70">
                  <th className="py-3 px-5">Code</th>
                  <th className="py-3 px-4">Airline</th>
                  <th className="py-3 px-4">Primary Hub</th>
                  <th className="py-3 px-4">Region</th>
                  <th className="py-3 px-4 text-right">Fleet Size</th>
                  <th className="py-3 px-4">SAF Target</th>
                  <th className="py-3 px-5">Strategic Focus</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {AIRLINES.map((a) => (
                  <tr key={a.code} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-5 font-mono font-semibold text-[#0b192c]">{a.code}</td>
                    <td className="py-3 px-4 font-medium text-[#0b192c]">{a.name}</td>
                    <td className="py-3 px-4 text-slate-600">{a.hub}</td>
                    <td className="py-3 px-4 text-slate-600">{a.region}</td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-700">
                      {a.fleetSize}
                    </td>
                    <td className="py-3 px-4 text-[#0284c7] font-medium">{a.safTarget}</td>
                    <td className="py-3 px-5 text-slate-600">{a.focus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTab === "airports" && (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] font-medium text-slate-500 bg-slate-50/70">
                  <th className="py-3 px-5">IATA / ICAO</th>
                  <th className="py-3 px-4">Airport Name</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4 text-right">Elevation</th>
                  <th className="py-3 px-4 text-right">Runway</th>
                  <th className="py-3 px-4 text-right">Green Grid</th>
                  <th className="py-3 px-5">Program Focus</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {AIRPORT_HUBS.map((h) => (
                  <tr
                    key={h.code}
                    onClick={() => setSelectedHub(h)}
                    className="hover:bg-slate-50 cursor-pointer transition-colors"
                  >
                    <td className="py-3 px-5 font-mono font-semibold text-[#0b192c]">
                      {h.code} / {h.icao}
                    </td>
                    <td className="py-3 px-4 font-medium text-[#0b192c]">{h.name}</td>
                    <td className="py-3 px-4 text-slate-600">
                      {h.city}, {h.country}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-600">
                      {h.elevationFt.toLocaleString()} ft
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-600">
                      {h.runwayLengthM.toLocaleString()} m
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-[#0284c7] font-medium">
                      {h.greenEnergyShare}%
                    </td>
                    <td className="py-3 px-5 text-slate-600">{h.sustainabilityScore}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
