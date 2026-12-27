import { useState } from "react";
import { AIRPORT_HUBS } from "../data/aviationData";

const BAGGAGE_STEPS = [
  { stage: "Check-In Drop", time: "19:15", location: "Terminal 1 · Counter B4", done: true },
  { stage: "Automated Screening", time: "19:24", location: "Security Level 2", done: true },
  { stage: "RFID Sortation", time: "19:38", location: "Pier A Conveyor", done: true },
  { stage: "Container Loading", time: "21:10", location: "Stand A4 · AKE-410", done: true },
  { stage: "Arrival Offload", time: "Est. 07:20", location: "Destination Ramp", done: false },
  { stage: "Carousel Claim", time: "Est. 07:38", location: "Baggage Hall Belt 6", done: false },
];

export function SmartAirportsModule() {
  const [passengerName, setPassengerName] = useState("Nayituriki Emmanuel");
  const [fromCode, setFromCode] = useState("KGL");
  const [toCode, setToCode] = useState("CDG");
  const [seat, setSeat] = useState("12A");
  const [cabin, setCabin] = useState<"Economy" | "Business" | "First">("Business");

  const fromHub = AIRPORT_HUBS.find((h) => h.code === fromCode) || AIRPORT_HUBS[0];
  const toHub = AIRPORT_HUBS.find((h) => h.code === toCode) || AIRPORT_HUBS[5];

  return (
    <div className="space-y-8 pb-12">
      <div>
        <p className="text-xs font-medium text-[#0284c7]">Airport of the Future</p>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#0b192c] mt-1">
          Smart Airports &amp; Terminal Systems
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl">
          Preview digital boarding passes, smart baggage checkpoint tracking, biometric passenger flows, and clean-energy airport microgrids.
        </p>
      </div>

      {/* Digital Boarding Pass Interactive Builder */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div>
            <h2 className="text-base font-semibold text-[#0b192c]">
              Digital Boarding Pass Preview
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Customize fields to preview a sample smart-terminal boarding pass (simulation only).
            </p>
          </div>
          <label className="block">
            <span className="text-xs text-slate-600">Passenger Name</span>
            <input
              type="text"
              value={passengerName}
              onChange={(e) => setPassengerName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-[#0b192c]"
            />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs text-slate-600">Origin</span>
              <select
                value={fromCode}
                onChange={(e) => setFromCode(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs text-[#0b192c]"
              >
                {AIRPORT_HUBS.map((h) => (
                  <option key={h.code} value={h.code}>
                    {h.code} — {h.city}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-xs text-slate-600">Destination</span>
              <select
                value={toCode}
                onChange={(e) => setToCode(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs text-[#0b192c]"
              >
                {AIRPORT_HUBS.map((h) => (
                  <option key={h.code} value={h.code}>
                    {h.code} — {h.city}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs text-slate-600">Seat</span>
              <input
                type="text"
                value={seat}
                onChange={(e) => setSeat(e.target.value.toUpperCase().slice(0, 4))}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-mono text-[#0b192c]"
              />
            </label>
            <label className="block">
              <span className="text-xs text-slate-600">Cabin Class</span>
              <select
                value={cabin}
                onChange={(e) => setCabin(e.target.value as "Economy" | "Business" | "First")}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs text-[#0b192c]"
              >
                <option value="Economy">Economy</option>
                <option value="Business">Business</option>
                <option value="First">First</option>
              </select>
            </label>
          </div>
        </div>

        {/* Rendered Pass */}
        <div className="lg:col-span-7 bg-[#0b192c] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/15 pb-4">
            <div>
              <div className="font-display text-sm font-semibold tracking-wide">
                FUTURE OF AVIATION
              </div>
              <div className="text-[11px] text-sky-300 mt-0.5">
                Digital Boarding Pass · Sample Simulation
              </div>
            </div>
            <div className="text-right font-mono text-xs text-slate-300">
              <div>FLIGHT FA-700</div>
              <div className="text-sky-300">{cabin}</div>
            </div>
          </div>

          <div className="grid grid-cols-3 items-center gap-4 my-8">
            <div>
              <div className="font-mono text-3xl sm:text-4xl font-semibold tracking-tight">
                {fromHub.code}
              </div>
              <div className="text-xs text-slate-300 mt-1">{fromHub.city}</div>
            </div>
            <div className="text-center">
              <div className="h-[1px] bg-white/25 w-full relative">
                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-[#0b192c] px-2 text-[11px] font-mono text-sky-300">
                  SMART GATE
                </span>
              </div>
            </div>
            <div className="text-right">
              <div className="font-mono text-3xl sm:text-4xl font-semibold tracking-tight">
                {toHub.code}
              </div>
              <div className="text-xs text-slate-300 mt-1">{toHub.city}</div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-white/15 items-end">
            <div className="col-span-2 sm:col-span-1">
              <div className="text-[10px] text-slate-400">Passenger</div>
              <div className="text-sm font-medium truncate mt-0.5">
                {passengerName || "Guest Traveler"}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-slate-400">Gate</div>
              <div className="font-mono text-base font-semibold mt-0.5">A4</div>
            </div>
            <div>
              <div className="text-[10px] text-slate-400">Seat</div>
              <div className="font-mono text-base font-semibold mt-0.5">{seat || "12A"}</div>
            </div>
            <div className="flex sm:justify-end">
              {/* Crisp barcode SVG simulation */}
              <svg width="88" height="32" viewBox="0 0 88 32" aria-label="Sample boarding barcode">
                {[0, 4, 7, 12, 15, 20, 22, 27, 31, 36, 40, 42, 48, 52, 57, 60, 65, 69, 73, 78, 82].map(
                  (x, i) => (
                    <rect
                      key={x}
                      x={x}
                      y="0"
                      width={i % 3 === 0 ? 2.5 : 1.4}
                      height="32"
                      fill="#e2e8f0"
                    />
                  )
                )}
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Baggage Flow & Airport Energy */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6">
          <h3 className="text-base font-semibold text-[#0b192c]">
            Smart Baggage Checkpoint Timeline
          </h3>
          <p className="text-xs text-slate-500 mt-0.5 mb-5">
            Sample RFID bag tag FA-882940 progression across terminal touchpoints.
          </p>
          <div className="space-y-4">
            {BAGGAGE_STEPS.map((b, i) => (
              <div key={b.stage} className="flex items-start justify-between gap-4 pb-3 border-b border-slate-100 last:border-b-0 last:pb-0">
                <div>
                  <div className="text-sm font-medium text-[#0b192c]">
                    0{i + 1}. {b.stage}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">{b.location}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-xs font-mono tabular-nums text-[#0b192c]">{b.time}</div>
                  <div
                    className={`text-[11px] font-medium ${
                      b.done ? "text-emerald-700" : "text-slate-500"
                    }`}
                  >
                    {b.done ? "Cleared" : "Pending"}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6">
          <h3 className="text-base font-semibold text-[#0b192c]">
            Airport Clean Energy Readiness
          </h3>
          <p className="text-xs text-slate-500 mt-0.5 mb-5">
            Share of terminal &amp; ground power sourced from renewable grids (illustrative hub index).
          </p>
          <div className="space-y-3.5">
            {AIRPORT_HUBS.slice(0, 7).map((h) => (
              <div key={h.code}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-medium text-[#0b192c]">
                    {h.city} ({h.code})
                  </span>
                  <span className="font-mono tabular-nums text-slate-600">
                    {h.greenEnergyShare}%
                  </span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      h.code === "KGL" ? "bg-[#0284c7]" : "bg-[#0b192c]"
                    }`}
                    style={{ width: `${h.greenEnergyShare}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
