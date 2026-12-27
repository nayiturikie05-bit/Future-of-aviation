import { AerodynamicsSimulator } from "../components/AerodynamicsSimulator";

const ENERGY_DENSITY = [
  { fuel: "Jet-A / Kerosene", whPerKg: 11900, note: "High density, baseline carbon footprint" },
  { fuel: "100% SAF (Drop-in)", whPerKg: 11850, note: "Up to 80% lifecycle CO₂ reduction" },
  { fuel: "Liquid Hydrogen (LH2)", whPerKg: 33300, note: "3x by weight, requires -253°C tank volume" },
  { fuel: "Next-Gen Solid-State Battery", whPerKg: 480, note: "Zero in-flight emissions, short regional missions" },
  { fuel: "Current Li-Ion Pack", whPerKg: 260, note: "eVTOL air taxis & flight trainers" },
];

const MATERIALS = [
  { name: "Carbon Fiber Composites (CFRP)", property: "High stiffness-to-weight ratio", use: "Primary wings, fuselages & eVTOL shells" },
  { name: "Titanium Alloys (Ti-6Al-4V)", property: "Heat & corrosion resistance", use: "Landing gear, pylons & engine mounts" },
  { name: "Ceramic Matrix Composites", property: "Extreme thermal tolerance (>1,400°C)", use: "Next-gen turbine shrouds & spaceplane tiles" },
  { name: "Cryogenic Al-Li Tank Alloys", property: "Low-temperature fracture toughness", use: "Liquid hydrogen fuselage storage vessels" },
];

export function EngineeringLabModule() {
  return (
    <div className="space-y-8 pb-12">
      <div>
        <p className="text-xs font-medium text-[#0284c7]">Aviation Engineering Laboratory</p>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#0b192c] mt-1">
          Aerodynamics, Engines &amp; Materials Lab
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl">
          Test live airfoil flow behavior across angle of attack, speed, and altitude, and study propulsion energy density alongside aerospace materials science.
        </p>
      </div>

      {/* Interactive Wind Tunnel */}
      <AerodynamicsSimulator />

      {/* Propulsion Energy Density + Materials Science */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6">
          <h2 className="text-base font-semibold text-[#0b192c]">
            Gravimetric Energy Density Comparison
          </h2>
          <p className="text-xs text-slate-500 mt-0.5 mb-5">
            Approximate specific energy (Wh/kg) — logarithmic visual scale for comparison.
          </p>
          <div className="space-y-4">
            {ENERGY_DENSITY.map((item) => {
              const logPct = Math.max(12, (Math.log10(item.whPerKg) / Math.log10(35000)) * 100);
              return (
                <div key={item.fuel}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-medium text-[#0b192c]">{item.fuel}</span>
                    <span className="font-mono tabular-nums font-semibold text-[#0b192c]">
                      {item.whPerKg.toLocaleString()} Wh/kg
                    </span>
                  </div>
                  <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#0284c7] rounded-full"
                      style={{ width: `${logPct}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">{item.note}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6">
          <h2 className="text-base font-semibold text-[#0b192c]">
            Aerospace Materials Science
          </h2>
          <p className="text-xs text-slate-500 mt-0.5 mb-5">
            Structural and thermal materials enabling lighter airframes and reusable orbital entry.
          </p>
          <div className="divide-y divide-slate-100">
            {MATERIALS.map((m) => (
              <div key={m.name} className="py-3.5 first:pt-0 last:pb-0">
                <div className="text-sm font-semibold text-[#0b192c]">{m.name}</div>
                <div className="text-xs text-[#0284c7] mt-0.5">{m.property}</div>
                <div className="text-xs text-slate-600 mt-1">Application: {m.use}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
