export type ModuleId =
  | "overview"
  | "flights"
  | "aircraft"
  | "ai"
  | "academy"
  | "airports"
  | "engineering"
  | "drones"
  | "space"
  | "marketplace"
  | "research";

export type LanguageCode = "en" | "fr" | "rw" | "ar" | "zh" | "es" | "pt" | "de";

export type UserRole =
  | "passenger"
  | "pilot"
  | "student"
  | "engineer"
  | "airline"
  | "airport"
  | "company"
  | "researcher"
  | "investor"
  | "admin";

export interface RoleProfile {
  id: UserRole;
  label: string;
  focusTitle: string;
  summary: string;
  primaryModule: ModuleId;
  secondaryModule: ModuleId;
  metrics: Array<{ label: string; value: string; unit?: string; context: string }>;
  quickActions: Array<{ label: string; target: ModuleId }>;
}

export interface AirportHub {
  code: string;
  icao: string;
  name: string;
  city: string;
  country: string;
  region: "Africa" | "Europe" | "Asia" | "Middle East" | "North America" | "South America";
  lat: number;
  lon: number;
  elevationFt: number;
  runwayLengthM: number;
  smartTier: "Phase 1 HQ" | "Regional Hub" | "Global Partner";
  sustainabilityScore: string;
  greenEnergyShare: number;
  notes: string;
}

export interface AirlineEntry {
  code: string;
  name: string;
  hub: string;
  region: string;
  fleetSize: number;
  safTarget: string;
  focus: string;
}

export interface FlightSchedule {
  flightNo: string;
  airline: string;
  origin: string;
  destination: string;
  aircraft: string;
  departure: string;
  arrival: string;
  duration: string;
  distanceKm: number;
  status: "On Time" | "Boarding" | "Scheduled" | "Delayed";
  gate: string;
  propulsion: "SAF Blend" | "Electric Demo" | "Hydrogen Concept" | "Next-Gen Turbofan";
  estimatedCo2Kg: number;
}

export type AircraftCategory =
  | "Electric"
  | "Hydrogen"
  | "Supersonic"
  | "Hypersonic"
  | "eVTOL"
  | "Autonomous"
  | "Helicopter"
  | "Cargo"
  | "Spaceplane";

export interface FutureAircraft {
  id: string;
  name: string;
  manufacturer: string;
  category: AircraftCategory;
  propulsion: string;
  rangeKm: number;
  cruiseSpeedKmh: number;
  capacity: string;
  emissionsReduction: number;
  entryTarget: string;
  altitudeM: number;
  image?: string;
  description: string;
  keyInnovations: string[];
}

export interface AcademyLesson {
  id: string;
  track: "Flight Theory" | "Aircraft Systems" | "Navigation" | "Aviation English" | "Safety";
  title: string;
  durationMin: number;
  level: "Foundation" | "Intermediate" | "Advanced";
  summary: string;
  content: string[];
  quiz: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface MarketplaceSupplier {
  id: string;
  name: string;
  category:
    | "Aircraft Manufacturers"
    | "Spare Parts"
    | "Aviation Software"
    | "Training Institutions"
    | "Maintenance (MRO)"
    | "Airport Technology"
    | "Aerospace Research";
  location: string;
  founded: number;
  certifications: string;
  summary: string;
  offerings: string[];
  leadTime: string;
}

export interface QuoteRequest {
  id: string;
  supplierId: string;
  supplierName: string;
  requesterName: string;
  organization: string;
  email: string;
  quantity: string;
  details: string;
  createdAt: string;
  status: "Submitted" | "Under Review";
}

export interface ExpansionRegion {
  id: string;
  phase: string;
  title: string;
  hub: string;
  lat: number;
  lon: number;
  timeline: string;
  focus: string;
  milestones: string[];
}

export interface DroneProgram {
  id: string;
  title: string;
  domain: "Medical & Emergency" | "Agriculture" | "Commercial" | "Urban Air Mobility";
  altitudeBand: string;
  rangeKm: number;
  payloadKg: number;
  description: string;
  benefits: string[];
}

export interface SpaceVehicle {
  id: string;
  name: string;
  type: "Spaceplane" | "Reusable Launcher" | "Satellite System" | "Orbital Research";
  apogeeKm: number;
  reusability: string;
  propulsion: string;
  missionRole: string;
  image?: string;
}
