import { useMemo, useState } from "react";
import { EXPANSION_REGIONS } from "../data/aviationData";

const BUSINESS_PILLARS = [
  { name: "Enterprise Software SaaS", desc: "Airline & airport operational dashboard subscriptions." },
  { name: "Aviation Academy", desc: "Premium pilot theory, safety & engineering education plans." },
  { name: "Training Partnerships", desc: "Co-branded programs with certified ATOs & universities." },
  { name: "Marketplace Commissions", desc: "B2B RFQ facilitation across OEMs, MROs & spare parts." },
  { name: "Research Partnerships", desc: "Joint sustainable fuel, hydrogen & air mobility studies." },
];

export function ResearchCenterModule() {
  const [distanceKm, setDistanceKm] = useState(2800);
  const [passengers, setPassengers] = useState(140);
  const [safShare, setSafShare] = useState(35);

  const calc = useMemo(() => {
    const baselineKg = Math.round(distanceKm * passengers * 0.088);
    const safReducedKg = Math.round(baselineKg * (1 - (safShare / 100) * 0.78));
    const electricKg = distanceKm <= 1000 ? Math.round(baselineKg * 0.08) : null;
    const hydrogenKg = Math.round(baselineKg * 0.14);
    const savedKg = baselineKg - safReducedKg;
    return { baselineKg, safReducedKg, electricKg, hydrogenKg, savedKg };
  }, [distanceKm, passengers, safShare]);

  return (
    <div className="space-y-8 pb-12">
      <div>
        <p className="text-xs font-medium text-[#0284c7]">
          Sustainable Aviation &amp; Strategic Innovation
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#0b192c] mt-1">
          Research Center &amp; Sustainability
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl">
          Model carbon emissions across SAF blends, hydrogen, and electric propulsion, review the 4-phase global rollout, and inspect safety &amp; compliance principles.
        </p>
      </div>

      {/* Emissions Calculator */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 p-6 border-b lg:border-b-0 lg:border-r border-slate-200 space-y-5">
          <div>
            <h2 className="text-base font-semibold text-[#0b192c]">
              Flight Emissions Impact Calculator
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Compare lifecycle CO₂ across propulsion pathways (educational estimate).
            </p>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-slate-700">Sector Distance</span>
              <span className="font-mono tabular-nums font-semibold text-[#0b192c]">
                {distanceKm.toLocaleString()} km
              </span>
            </div>
            <input
              type="range"
              min={300}
              max={10000}
              step={100}
              value={distanceKm}
              onChange={(e) => setDistanceKm(Number(e.target.value))}
              className="w-full accent-[#0284c7]"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-slate-700">Passenger Load</span>
              <span className="font-mono tabular-nums font-semibold text-[#0b192c]">
                {passengers} pax
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={350}
              step={10}
              value={passengers}
              onChange={(e) => setPassengers(Number(e.target.value))}
              className="w-full accent-[#0284c7]"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-slate-700">SAF Blend Share</span>
              <span className="font-mono tabular-nums font-semibold text-[#0284c7]">
                {safShare}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={safShare}
              onChange={(e) => setSafShare(Number(e.target.value))}
              className="w-full accent-[#0284c7]"
            />
          </div>
        </div>

        <div className="lg:col-span-7 p-6 flex flex-col justify-between">
          <div className="space-y-4">
            {[
              { label: "Conventional Jet-A Baseline", value: calc.baselineKg, color: "bg-slate-400" },
              { label: `Jet-A + ${safShare}% SAF Blend`, value: calc.safReducedKg, color: "bg-[#0284c7]" },
              { label: "Green Hydrogen (LH2 Concept)", value: calc.hydrogenKg, color: "bg-[#0b192c]" },
            ].map((row) => {
              const pct = Math.max(6, (row.value / Math.max(calc.baselineKg, 1)) * 100);
              return (
                <div key={row.label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-medium text-[#0b192c]">{row.label}</span>
                    <span className="font-mono tabular-nums text-slate-700">
                      {(row.value / 1000).toFixed(2)} tonnes CO₂e
                    </span>
                  </div>
                  <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${row.color}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-medium text-[#0b192c]">Battery-Electric Regional</span>
                <span className="font-mono tabular-nums text-slate-700">
                  {calc.electricKg !== null
                    ? `${(calc.electricKg / 1000).toFixed(2)} tonnes CO₂e`
                    : "Out of range (>1,000 km)"}
                </span>
              </div>
              <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                {calc.electricKg !== null && (
                  <div
                    className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                    style={{
                      width: `${Math.max(4, (calc.electricKg / Math.max(calc.baselineKg, 1)) * 100)}%`,
                    }}
                  />
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-200 flex items-baseline justify-between">
            <span className="text-xs text-slate-500">
              Estimated CO₂ avoided with {safShare}% SAF blend
            </span>
            <span className="font-mono tabular-nums text-xl font-semibold text-[#0284c7]">
              −{(calc.savedKg / 1000).toFixed(2)} t CO₂e
            </span>
          </div>
        </div>
      </div>

      {/* Business Model + Rollout + Safety */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6">
          <h2 className="text-base font-semibold text-[#0b192c] mb-4">
            Global Expansion Phases
          </h2>
          <div className="divide-y divide-slate-100">
            {EXPANSION_REGIONS.map((r) => (
              <div key={r.id} className="py-3 first:pt-0 last:pb-0">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#0b192c]">{r.title}</span>
                  <span className="font-mono text-[#0284c7]">
                    {r.phase} · {r.timeline}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1">{r.focus}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-base font-semibold text-[#0b192c] mb-4">
              Platform Business Model
            </h2>
            <div className="space-y-3">
              {BUSINESS_PILLARS.map((b) => (
                <div key={b.name} className="flex items-start justify-between gap-4 text-xs pb-2.5 border-b border-slate-100 last:border-b-0 last:pb-0">
                  <span className="font-semibold text-[#0b192c]">{b.name}</span>
                  <span className="text-slate-600 text-right max-w-[60%]">{b.desc}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#0b192c] text-white rounded-xl p-6">
            <h3 className="text-sm font-semibold">Safety, Data &amp; Compliance Statement</h3>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              Future of Aviation clearly separates educational simulations and conceptual aircraft studies from certified aviation operations. This platform must never be used to control aircraft, dispatch live flights, or replace approved aviation procedures, air traffic control, or authorized weather and data providers.
            </p>
            <p className="text-xs text-sky-300 mt-3">
              Founder: Nayituriki Emmanuel · Vision: Connecting today&apos;s aviation industry with tomorrow&apos;s skies.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
