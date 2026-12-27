import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  EXPANSION_REGIONS,
  FUTURE_AIRCRAFT,
  MEDIA,
} from "../data/aviationData";
import { GlobalAviationMap } from "../components/GlobalAviationMap";
import { ImageWithFallback } from "../components/ImageWithFallback";
import type { ExpansionRegion, ModuleId, RoleProfile } from "../types";
import type { TranslationStrings } from "../data/i18n";

interface OverviewModuleProps {
  t: TranslationStrings;
  roleProfile: RoleProfile;
  onNavigate: (id: ModuleId) => void;
}

const MODULE_CARDS: Array<{ id: ModuleId; desc: string; index: string }> = [
  { id: "flights", index: "01", desc: "Flight schedules, hub network & route planning" },
  { id: "aircraft", index: "02", desc: "Electric, hydrogen, supersonic, eVTOL & spaceplanes" },
  { id: "academy", index: "03", desc: "Pilot theory, navigation, English & safety quizzes" },
  { id: "airports", index: "04", desc: "Digital boarding pass, baggage & solar terminals" },
  { id: "ai", index: "05", desc: "Live AI advisor for routes, maintenance & weather" },
  { id: "engineering", index: "06", desc: "Interactive airfoil wind tunnel & propulsion study" },
  { id: "drones", index: "07", desc: "Medical corridors, agri-drones & air taxi lanes" },
  { id: "space", index: "08", desc: "Reusable launchers, spaceplanes & LEO aviation comms" },
  { id: "marketplace", index: "09", desc: "Verified OEMs, MRO hubs, software & RFQ workflow" },
  { id: "research", index: "10", desc: "SAF emissions calculator & global expansion phases" },
];

export function OverviewModule({ t, roleProfile, onNavigate }: OverviewModuleProps) {
  const [selectedRegion, setSelectedRegion] = useState<ExpansionRegion>(EXPANSION_REGIONS[0]);
  const flagshipTech = FUTURE_AIRCRAFT.slice(0, 5);

  return (
    <div className="space-y-10 pb-12">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-[#0b192c] min-h-[380px] flex items-end">
        <ImageWithFallback
          src={MEDIA.heroBanner}
          alt="Next-generation blended-wing aircraft soaring above sunlit clouds"
          className="absolute inset-0 h-full w-full object-cover"
          fallbackTitle="Future of Aviation"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, rgba(7,17,32,0.92) 0%, rgba(11,25,44,0.74) 52%, rgba(11,25,44,0.22) 100%)",
          }}
        />
        <div className="relative z-10 max-w-2xl p-8 sm:p-10 lg:p-12 text-white">
          <p className="text-xs font-medium tracking-wide text-sky-300 mb-3">
            {t.brandTagline} · {t.founderLabel}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-tight text-balance">
            {t.heroTitle}
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-200/90 leading-relaxed max-w-xl">
            {t.heroSubtitle}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate("aircraft")}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg bg-[#0284c7] text-white hover:bg-[#0369a1] transition-colors whitespace-nowrap shrink-0"
            >
              {t.exploreAircraft}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate("ai")}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg bg-white/10 text-white border border-white/20 hover:bg-white/20 transition-colors whitespace-nowrap shrink-0"
            >
              {t.openAiAssistant}
            </button>
          </div>
        </div>
      </section>

      {/* Personalized Role Strip */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-6 py-5 border-b border-slate-200">
          <div>
            <p className="text-xs text-slate-500">
              Active Workspace · {roleProfile.label} Dashboard
            </p>
            <h2 className="text-lg font-semibold text-[#0b192c] mt-0.5">
              {roleProfile.focusTitle}
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              {roleProfile.summary}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {roleProfile.quickActions.map((act, i) => (
              <button
                key={act.label}
                onClick={() => onNavigate(act.target)}
                className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  i === 0
                    ? "bg-[#0b192c] text-white hover:bg-[#132844]"
                    : "bg-slate-100 text-[#0b192c] hover:bg-slate-200"
                }`}
              >
                {act.label}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-slate-200">
          {roleProfile.metrics.map((metric) => (
            <div key={metric.label} className="px-6 py-4">
              <div className="text-xs text-slate-500">{metric.label}</div>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="text-2xl font-display font-semibold text-[#0b192c] tabular-nums">
                  {metric.value}
                </span>
                {metric.unit && (
                  <span className="text-xs font-mono text-slate-500">{metric.unit}</span>
                )}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">{metric.context}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Core 10 Modules Dashboard Grid */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-[#0b192c]">
              {t.ecosystemTitle}
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Ten integrated aerospace domains accessible from one unified platform.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-slate-200 rounded-xl bg-white overflow-hidden divide-y sm:divide-y-0">
          {MODULE_CARDS.map((card, idx) => (
            <button
              key={card.id}
              onClick={() => onNavigate(card.id)}
              className={`group text-left p-5 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0284c7] ${
                idx < 5 ? "lg:border-b border-slate-200" : ""
              } ${idx % 5 !== 4 ? "lg:border-r border-slate-200" : ""} ${
                idx % 2 === 0 ? "sm:border-r sm:border-slate-200" : ""
              } ${idx < 8 ? "sm:border-b sm:border-slate-200" : ""}`}
            >
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>{card.index}</span>
                <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-[#0284c7] transition-colors" />
              </div>
              <h3 className="text-sm font-semibold text-[#0b192c] mt-3 group-hover:text-[#0284c7] transition-colors">
                {t.nav[card.id]}
              </h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                {card.desc}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Future Aviation Technologies */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-[#0b192c]">
              {t.futureTechTitle}
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Electric, hydrogen, supersonic, urban air taxi, and reusable orbital systems.
            </p>
          </div>
          <button
            onClick={() => onNavigate("aircraft")}
            className="text-xs font-medium text-[#0284c7] hover:text-[#0369a1] whitespace-nowrap shrink-0"
          >
            View all 9 aircraft →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {flagshipTech.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate("aircraft")}
              className="group text-left bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col hover:border-[#0284c7]/50 transition-colors"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#0b192c]">
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  fallbackTitle={item.name}
                />
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <p className="text-[11px] font-medium text-[#0284c7]">
                  {item.category} · {item.entryTarget}
                </p>
                <h3 className="text-sm font-semibold text-[#0b192c] mt-1 leading-snug">
                  {item.name}
                </h3>
                <p className="text-xs font-mono tabular-nums text-slate-500 mt-auto pt-3">
                  {item.rangeKm.toLocaleString()} km · {item.cruiseSpeedKmh.toLocaleString()} km/h
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Global Expansion Strategy Map */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold text-[#0b192c]">
            {t.expansionTitle}
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">{t.expansionSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-8">
            <GlobalAviationMap
              mode="expansion"
              selectedRegionId={selectedRegion.id}
              onSelectRegion={setSelectedRegion}
            />
          </div>
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 flex flex-col">
            <div className="flex flex-wrap gap-1.5 mb-5">
              {EXPANSION_REGIONS.map((reg) => (
                <button
                  key={reg.id}
                  onClick={() => setSelectedRegion(reg)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    selectedRegion.id === reg.id
                      ? "bg-[#0b192c] text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {reg.phase}
                </button>
              ))}
            </div>

            <p className="text-xs text-[#0284c7] font-medium">
              {selectedRegion.phase} · {selectedRegion.timeline}
            </p>
            <h3 className="text-lg font-semibold text-[#0b192c] mt-1">
              {selectedRegion.title}
            </h3>
            <p className="text-xs font-mono text-slate-500 mt-1">
              {selectedRegion.hub}
            </p>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              {selectedRegion.focus}
            </p>

            <div className="mt-5 pt-4 border-t border-slate-200 space-y-2.5">
              <p className="text-xs font-semibold text-[#0b192c]">Key Milestones</p>
              {selectedRegion.milestones.map((m) => (
                <div key={m} className="text-xs text-slate-600 flex items-start gap-2">
                  <span className="text-[#0284c7] mt-0.5">—</span>
                  <span>{m}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => onNavigate("research")}
              className="mt-auto pt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#0284c7] hover:text-[#0369a1]"
            >
              Explore Research &amp; Business Model
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
