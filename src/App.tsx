import { useEffect, useState } from "react";
import {
  Building2,
  Cpu,
  FlaskConical,
  Globe2,
  GraduationCap,
  LayoutDashboard,
  Menu,
  Orbit,
  Plane,
  Radio,
  ShieldCheck,
  Store,
  X,
} from "lucide-react";
import { ROLE_PROFILES } from "./data/aviationData";
import { LANGUAGES, TRANSLATIONS } from "./data/i18n";
import type { LanguageCode, ModuleId, UserRole } from "./types";
import { OverviewModule } from "./modules/OverviewModule";
import { GlobalFlightsModule } from "./modules/GlobalFlightsModule";
import { FutureAircraftModule } from "./modules/FutureAircraftModule";
import { AiAviationModule } from "./modules/AiAviationModule";
import { AcademyModule } from "./modules/AcademyModule";
import { SmartAirportsModule } from "./modules/SmartAirportsModule";
import { EngineeringLabModule } from "./modules/EngineeringLabModule";
import { DroneWorldModule } from "./modules/DroneWorldModule";
import { SpaceAviationModule } from "./modules/SpaceAviationModule";
import { MarketplaceModule } from "./modules/MarketplaceModule";
import { ResearchCenterModule } from "./modules/ResearchCenterModule";

const NAV_ITEMS: Array<{ id: ModuleId; icon: React.ComponentType<{ className?: string }> }> = [
  { id: "flights", icon: Globe2 },
  { id: "aircraft", icon: Plane },
  { id: "academy", icon: GraduationCap },
  { id: "airports", icon: Building2 },
  { id: "ai", icon: Cpu },
  { id: "engineering", icon: FlaskConical },
  { id: "drones", icon: Radio },
  { id: "space", icon: Orbit },
  { id: "marketplace", icon: Store },
  { id: "research", icon: ShieldCheck },
];

export default function App() {
  const [activeModule, setActiveModule] = useState<ModuleId>("overview");
  const [mobileOpen, setMobileOpen] = useState(false);

  const [language, setLanguage] = useState<LanguageCode>(() => {
    try {
      const saved = localStorage.getItem("foa_lang") as LanguageCode | null;
      return saved && TRANSLATIONS[saved] ? saved : "en";
    } catch {
      return "en";
    }
  });

  const [role, setRole] = useState<UserRole>(() => {
    try {
      const saved = localStorage.getItem("foa_role") as UserRole | null;
      return saved && ROLE_PROFILES.some((r) => r.id === saved) ? saved : "pilot";
    } catch {
      return "pilot";
    }
  });

  const langOption = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];
  const t = TRANSLATIONS[language];
  const roleProfile = ROLE_PROFILES.find((r) => r.id === role) || ROLE_PROFILES[0];

  useEffect(() => {
    document.documentElement.dir = langOption.dir;
    document.documentElement.lang = langOption.code;
    try {
      localStorage.setItem("foa_lang", language);
    } catch {
      // ignore storage errors
    }
  }, [language, langOption]);

  useEffect(() => {
    try {
      localStorage.setItem("foa_role", role);
    } catch {
      // ignore storage errors
    }
  }, [role]);

  const navigate = (id: ModuleId) => {
    setActiveModule(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderModule = () => {
    switch (activeModule) {
      case "overview":
        return <OverviewModule t={t} roleProfile={roleProfile} onNavigate={navigate} />;
      case "flights":
        return <GlobalFlightsModule />;
      case "aircraft":
        return <FutureAircraftModule />;
      case "ai":
        return <AiAviationModule languageName={langOption.label} />;
      case "academy":
        return <AcademyModule />;
      case "airports":
        return <SmartAirportsModule />;
      case "engineering":
        return <EngineeringLabModule />;
      case "drones":
        return <DroneWorldModule />;
      case "space":
        return <SpaceAviationModule />;
      case "marketplace":
        return <MarketplaceModule />;
      case "research":
        return <ResearchCenterModule />;
      default:
        return <OverviewModule t={t} roleProfile={roleProfile} onNavigate={navigate} />;
    }
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#0b192c] text-slate-200 select-none">
      {/* Brand Wordmark */}
      <div className="h-16 px-5 flex items-center justify-between border-b border-white/10 shrink-0">
        <button
          onClick={() => navigate("overview")}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <path
              d="M3 16.5L13.5 6L21 9.5L10.5 14L13 18.5L10.5 20L7 15.5L3 16.5Z"
              fill="#38bdf8"
            />
          </svg>
          <span className="font-display text-sm font-bold tracking-wide text-white whitespace-nowrap">
            FUTURE OF AVIATION
          </span>
        </button>
        <button
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1.5 text-slate-400 hover:text-white rounded-lg"
          aria-label="Close navigation"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5" aria-label="Main navigation">
        <div>
          <p className="px-3 mb-2 text-[11px] font-medium text-slate-400">
            {t.sectionOverview}
          </p>
          <button
            onClick={() => navigate("overview")}
            className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
              activeModule === "overview"
                ? "bg-[#0284c7] text-white"
                : "text-slate-300 hover:bg-white/5 hover:text-white"
            }`}
          >
            <LayoutDashboard className="w-4 h-4 shrink-0" />
            <span className="truncate">{t.nav.overview}</span>
          </button>
        </div>

        <div>
          <p className="px-3 mb-2 text-[11px] font-medium text-slate-400">
            {t.sectionModules}
          </p>
          <div className="space-y-0.5">
            {NAV_ITEMS.map(({ id, icon: Icon }) => {
              const active = activeModule === id;
              return (
                <button
                  key={id}
                  onClick={() => navigate(id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                    active
                      ? "bg-[#0284c7] text-white"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{t.nav[id]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Role Dashboard Switcher */}
      <div className="p-4 border-t border-white/10 shrink-0">
        <label className="block">
          <span className="block text-[11px] text-slate-400 mb-1.5">{t.roleLabel}</span>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as UserRole)}
            className="w-full rounded-lg bg-[#132844] border border-white/15 px-3 py-2 text-xs font-medium text-white focus:outline-none focus:border-sky-400"
          >
            {ROLE_PROFILES.map((rp) => (
              <option key={rp.id} value={rp.id}>
                {rp.label}
              </option>
            ))}
          </select>
        </label>
        <p className="text-[11px] text-slate-400 mt-3 truncate">
          Nayituriki Emmanuel · Founder
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#f4f7fb] text-[#0b192c]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen border-r border-[#0b192c]">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#071120]/60"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] h-full z-10 shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar (Clean 3-zone contract) */}
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 -ml-2 text-slate-600 hover:text-[#0b192c] rounded-lg"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="text-sm font-medium text-[#0b192c] truncate">
              <span className="hidden sm:inline text-slate-400">
                Future of Aviation /{" "}
              </span>
              <span className="font-semibold">{t.nav[activeModule]}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <label className="sr-only" htmlFor="foa-lang-select">
              Language
            </label>
            <select
              id="foa-lang-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-[#0b192c] focus:outline-none focus:border-[#0284c7]"
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.nativeName}
                </option>
              ))}
            </select>

            <button
              onClick={() =>
                navigate(activeModule === "marketplace" ? "ai" : "marketplace")
              }
              className="px-4 py-2 text-xs font-medium rounded-lg bg-[#0b192c] text-white hover:bg-[#132844] transition-colors whitespace-nowrap shrink-0"
            >
              {activeModule === "marketplace" ? t.openAiAssistant : t.requestQuote}
            </button>
          </div>
        </header>

        {/* Active Module Viewport */}
        <main className="flex-1 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
          {renderModule()}
        </main>

        {/* Quiet Dignified Footer */}
        <footer className="border-t border-slate-200 bg-white mt-auto">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs text-slate-500">
            <div>
              <span className="font-semibold text-[#0b192c]">Future of Aviation</span>
              <span aria-hidden="true"> · </span>
              <span>{t.missionText}</span>
              <span aria-hidden="true"> · </span>
              <span>{t.founderLabel}</span>
            </div>
            <p className="text-[11px] text-slate-500 max-w-xl md:text-right">
              {t.safetyDisclaimer}
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
