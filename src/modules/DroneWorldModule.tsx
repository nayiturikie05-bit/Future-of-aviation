import { DRONE_PROGRAMS, MEDIA } from "../data/aviationData";
import { ImageWithFallback } from "../components/ImageWithFallback";

const UTM_LAYERS = [
  { band: "300m – 750m AGL", label: "Urban Air Taxi (eVTOL) Corridors", desc: "Dedicated vertiport-to-vertiport electric passenger lanes with active separation." },
  { band: "120m – 300m AGL", label: "Controlled Buffer & Transition", desc: "Protected separation layer between low-altitude drones and crewed/eVTOL traffic." },
  { band: "60m – 120m AGL", label: "Autonomous Cargo & Medical Delivery", desc: "Beyond-visual-line-of-sight routes supporting rural hospitals and emergency response." },
  { band: "0m – 60m AGL", label: "Survey, Agriculture & Inspection", desc: "Precision crop monitoring, rooftop scans, and utility line mapping." },
];

export function DroneWorldModule() {
  return (
    <div className="space-y-8 pb-12">
      <div>
        <p className="text-xs font-medium text-[#0284c7]">
          Drone &amp; Advanced Air Mobility
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#0b192c] mt-1">
          Drone World &amp; Urban Air Mobility
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl">
          Medical logistics, agricultural monitoring, infrastructure inspection, eVTOL rooftop air taxis, and Unmanned Traffic Management (UTM) airspace layers.
        </p>
      </div>

      {/* Hero Split */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 min-h-[260px] bg-[#0b192c]">
          <ImageWithFallback
            src={MEDIA.evtol}
            alt="Electric vertical take-off and landing air taxi at a rooftop vertiport"
            className="w-full h-full object-cover"
            fallbackTitle="eVTOL Urban Air Mobility"
          />
        </div>
        <div className="lg:col-span-6 p-6 lg:p-8 flex flex-col justify-center">
          <p className="text-xs font-medium text-[#0284c7]">
            Low-Altitude Airspace Architecture
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#0b192c] mt-1">
            Layered UTM Traffic Management
          </h2>
          <p className="text-sm text-slate-600 mt-2 mb-5">
            Safe coexistence between emergency drones, commercial inspections, and passenger air taxis relies on altitude stratification and digital flight corridors.
          </p>
          <div className="space-y-3">
            {UTM_LAYERS.map((layer) => (
              <div
                key={layer.band}
                className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-2.5 border-b border-slate-100 last:border-b-0"
              >
                <div>
                  <span className="text-xs font-semibold text-[#0b192c]">{layer.label}</span>
                  <p className="text-[11px] text-slate-500">{layer.desc}</p>
                </div>
                <span className="text-xs font-mono tabular-nums text-[#0284c7] whitespace-nowrap shrink-0">
                  {layer.band}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Program Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {DRONE_PROGRAMS.map((p) => (
          <div
            key={p.id}
            className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col"
          >
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="text-[#0284c7] font-medium">{p.domain}</span>
              <span className="font-mono tabular-nums">{p.altitudeBand}</span>
            </div>
            <h3 className="text-lg font-semibold text-[#0b192c] mt-1.5">{p.title}</h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">{p.description}</p>

            <div className="grid grid-cols-2 gap-4 my-4 py-3 border-y border-slate-100">
              <div>
                <div className="text-[11px] text-slate-500">Max Range</div>
                <div className="font-mono tabular-nums text-base font-semibold text-[#0b192c]">
                  {p.rangeKm} km
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-500">Payload</div>
                <div className="font-mono tabular-nums text-base font-semibold text-[#0b192c]">
                  {p.payloadKg} kg
                </div>
              </div>
            </div>

            <div className="space-y-1.5 mt-auto">
              {p.benefits.map((b) => (
                <div key={b} className="text-xs text-slate-600 flex items-start gap-2">
                  <span className="text-[#0284c7]">—</span>
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
