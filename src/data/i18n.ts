import type { LanguageCode, ModuleId } from "../types";

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  nativeName: string;
  dir: "ltr" | "rtl";
}

export const LANGUAGES: LanguageOption[] = [
  { code: "en", label: "English", nativeName: "English", dir: "ltr" },
  { code: "fr", label: "French", nativeName: "Français", dir: "ltr" },
  { code: "rw", label: "Kinyarwanda", nativeName: "Ikinyarwanda", dir: "ltr" },
  { code: "ar", label: "Arabic", nativeName: "العربية", dir: "rtl" },
  { code: "zh", label: "Chinese", nativeName: "中文", dir: "ltr" },
  { code: "es", label: "Spanish", nativeName: "Español", dir: "ltr" },
  { code: "pt", label: "Portuguese", nativeName: "Português", dir: "ltr" },
  { code: "de", label: "German", nativeName: "Deutsch", dir: "ltr" },
];

export interface TranslationStrings {
  brandTagline: string;
  heroTitle: string;
  heroSubtitle: string;
  exploreAircraft: string;
  openAiAssistant: string;
  safetyDisclaimer: string;
  founderLabel: string;
  missionText: string;
  nav: Record<ModuleId, string>;
  sectionOverview: string;
  sectionModules: string;
  roleLabel: string;
  requestQuote: string;
  searchPlaceholder: string;
  expansionTitle: string;
  expansionSubtitle: string;
  ecosystemTitle: string;
  futureTechTitle: string;
}

export const TRANSLATIONS: Record<LanguageCode, TranslationStrings> = {
  en: {
    brandTagline: "Beyond the Sky. Beyond Imagination.",
    heroTitle: "Connecting today's aviation industry with tomorrow's skies.",
    heroSubtitle:
      "A global aerospace ecosystem uniting airlines, smart airports, electric and hydrogen aircraft, AI aviation tools, pilot training, engineering labs, drones, spaceflight, and a verified supplier marketplace.",
    exploreAircraft: "Explore Future Aircraft",
    openAiAssistant: "Open AI Assistant",
    safetyDisclaimer:
      "Educational & simulation platform — does not control aircraft or replace certified flight procedures, dispatch, or air traffic control.",
    founderLabel: "Founded by Nayituriki Emmanuel · Kigali, Rwanda",
    missionText: "Connecting today's aviation industry with tomorrow's skies.",
    nav: {
      overview: "Overview",
      flights: "Global Flights",
      aircraft: "Future Aircraft",
      ai: "AI Aviation",
      academy: "Aviation Academy",
      airports: "Smart Airports",
      engineering: "Engineering Lab",
      drones: "Drone World",
      space: "Space Aviation",
      marketplace: "Marketplace",
      research: "Research Center",
    },
    sectionOverview: "Platform",
    sectionModules: "Ecosystem Modules",
    roleLabel: "Workspace role",
    requestQuote: "Request Quote",
    searchPlaceholder: "Jump to module...",
    expansionTitle: "Global Expansion Roadmap",
    expansionSubtitle:
      "Starting from initial headquarters in Rwanda to connect Africa, Europe, Asia, and North America.",
    ecosystemTitle: "Core Aviation Ecosystem",
    futureTechTitle: "Featured Future Aviation Technologies",
  },
  fr: {
    brandTagline: "Au-delà du ciel. Au-delà de l'imagination.",
    heroTitle: "Relier l'industrie aéronautique d'aujourd'hui aux cieux de demain.",
    heroSubtitle:
      "Un écosystème aérospatial mondial réunissant compagnies aériennes, aéroports intelligents, avions électriques et à hydrogène, IA aéronautique, académie de pilotage, laboratoire d'ingénierie, drones, espace et place de marché B2B.",
    exploreAircraft: "Explorer les avions futurs",
    openAiAssistant: "Ouvrir l'assistant IA",
    safetyDisclaimer:
      "Plateforme éducative et de simulation — ne contrôle aucun aéronef et ne remplace pas les procédures aéronautiques certifiées.",
    founderLabel: "Fondé par Nayituriki Emmanuel · Kigali, Rwanda",
    missionText: "Connecter l'aviation d'aujourd'hui aux cieux de demain.",
    nav: {
      overview: "Aperçu",
      flights: "Vols mondiaux",
      aircraft: "Avions du futur",
      ai: "IA Aéronautique",
      academy: "Académie",
      airports: "Aéroports intelligents",
      engineering: "Labo d'ingénierie",
      drones: "Monde des drones",
      space: "Aviation spatiale",
      marketplace: "Place de marché",
      research: "Recherche",
    },
    sectionOverview: "Plateforme",
    sectionModules: "Modules",
    roleLabel: "Rôle de l'espace",
    requestQuote: "Demander un devis",
    searchPlaceholder: "Aller au module...",
    expansionTitle: "Feuille de route d'expansion mondiale",
    expansionSubtitle:
      "Depuis le siège initial au Rwanda vers l'Afrique, l'Europe, l'Asie et l'Amérique du Nord.",
    ecosystemTitle: "Écosystème aéronautique central",
    futureTechTitle: "Technologies aéronautiques du futur",
  },
  rw: {
    brandTagline: "Hejuru y'Ikirere. Hejuru y'Ibitekerezo.",
    heroTitle: "Guhuza inganda z'indege z'uyu munsi n'ikirere cy'ejo hazaza.",
    heroSubtitle:
      "Urubuga mpuzamahanga rw'ikoranabuhanga ry'indege ruhuza amasosiyete y'indege, ibibuga by'indege bigezweho, indege z'amashanyarazi n'iza hydrogène, ubwenge bw'ubukorano, ishuri ry'abapilote, laboratwari y'ubwenjiniyeri, drones, isanzure n'isoko ry'ibikoresho.",
    exploreAircraft: "Reba Indege z'Ejo",
    openAiAssistant: "Fungura AI y'Indege",
    safetyDisclaimer:
      "Urubuga rwo kwiga no gushushanya — ntirugenzura indege kandi ntirusimbura amabwiriza yemewe yo gutwara indege.",
    founderLabel: "Yashinzwe na Nayituriki Emmanuel · Kigali, u Rwanda",
    missionText: "Guhuza iby'indege by'uyu munsi n'ikirere cy'ejo hazaza.",
    nav: {
      overview: "Incamake",
      flights: "Ingendo z'Isi",
      aircraft: "Indege z'Ejo",
      ai: "AI y'Indege",
      academy: "Ishuri ry'Indege",
      airports: "Ibibuga Bigezweho",
      engineering: "Laboratwari",
      drones: "Isi ya Drones",
      space: "Indege z'Isanzure",
      marketplace: "Isoko B2B",
      research: "Ubushakashatsi",
    },
    sectionOverview: "Urubuga",
    sectionModules: "Ibyiciro by'Urubuga",
    roleLabel: "Uruhare rwawe",
    requestQuote: "Saba Igiciro",
    searchPlaceholder: "Shakisha icyiciro...",
    expansionTitle: "Gahunda yo Kwaguka ku Isi",
    expansionSubtitle:
      "Duhereye ku cyicaro gikuru mu Rwanda tukagera muri Afurika, u Burayi, Aziya na Amerika y'Amajyaruguru.",
    ecosystemTitle: "Ibyiciro Shingiro by'Urubuga",
    futureTechTitle: "Ikoranabuhanga Rishya ry'Indege",
  },
  ar: {
    brandTagline: "ما وراء السماء. ما وراء الخيال.",
    heroTitle: "ربط صناعة الطيران اليوم بسماء الغد.",
    heroSubtitle:
      "منظومة طيران وفضاء عالمية تجمع شركات الطيران والمطارات الذكية والطائرات الكهربائية والهيدروجينية والذكاء الاصطناعي وتدريب الطيارين ومختبر الهندسة والطائرات المسيرة واستكشاف الفضاء.",
    exploreAircraft: "استكشف طائرات المستقبل",
    openAiAssistant: "افتح المساعد الذكي",
    safetyDisclaimer:
      "منصة تعليمية ومحاكاة — لا تتحكم في الطائرات ولا تحل محل إجراءات الطيران المعتمدة.",
    founderLabel: "تأسيس نايتوريكي إيمانويل · كيغالي، رواندا",
    missionText: "ربط صناعة الطيران اليوم بسماء الغد.",
    nav: {
      overview: "نظرة عامة",
      flights: "الرحلات العالمية",
      aircraft: "طائرات المستقبل",
      ai: "الذكاء الاصطناعي",
      academy: "أكاديمية الطيران",
      airports: "المطارات الذكية",
      engineering: "مختبر الهندسة",
      drones: "عالم الطائرات المسيرة",
      space: "طيران الفضاء",
      marketplace: "السوق العالمية",
      research: "مركز الأبحاث",
    },
    sectionOverview: "المنصة",
    sectionModules: "الوحدات",
    roleLabel: "دور المستخدم",
    requestQuote: "طلب عرض سعر",
    searchPlaceholder: "انتقل إلى وحدة...",
    expansionTitle: "خارطة التوسع العالمي",
    expansionSubtitle: "انطلاقاً من المقر الرئيسي في رواندا لربط أفريقيا وأوروبا وآسيا وأمريكا الشمالية.",
    ecosystemTitle: "منظومة الطيران الأساسية",
    futureTechTitle: "تقنيات الطيران المستقبلية",
  },
  zh: {
    brandTagline: "超越天空，超越想象。",
    heroTitle: "连接今日航空产业与明日苍穹。",
    heroSubtitle:
      "连接航空公司、智慧机场、电动与氢能飞机、人工智能航空工具、飞行员培训、工程实验室、无人机、航天飞行以及认证B2B供应链市场的全球航空航天生态平台。",
    exploreAircraft: "探索未来飞机",
    openAiAssistant: "打开航空AI助手",
    safetyDisclaimer: "教学与仿真平台 — 不控制真实航空器，也不替代经认证的飞行程序或空管指令。",
    founderLabel: "创始人：Nayituriki Emmanuel · 卢旺达基加利",
    missionText: "连接今日航空产业与明日苍穹。",
    nav: {
      overview: "总览",
      flights: "全球航班",
      aircraft: "未来飞机",
      ai: "AI 航空",
      academy: "航空学院",
      airports: "智慧机场",
      engineering: "工程实验室",
      drones: "无人机世界",
      space: "航天飞行",
      marketplace: "供应链市场",
      research: "研究中心",
    },
    sectionOverview: "平台",
    sectionModules: "核心模块",
    roleLabel: "工作台角色",
    requestQuote: "询价",
    searchPlaceholder: "跳转至模块...",
    expansionTitle: "全球扩展路线图",
    expansionSubtitle: "从卢旺达总部出发，逐步连接非洲、欧洲、亚洲和北美市场。",
    ecosystemTitle: "核心航空生态系统",
    futureTechTitle: "前沿航空技术",
  },
  es: {
    brandTagline: "Más allá del cielo. Más allá de la imaginación.",
    heroTitle: "Conectando la aviación actual con los cielos del mañana.",
    heroSubtitle:
      "Un ecosistema aeroespacial global que une aerolíneas, aeropuertos inteligentes, aeronaves eléctricas y de hidrógeno, IA aeronáutica, academia de pilotos, laboratorio de ingeniería, drones y espacio.",
    exploreAircraft: "Explorar aeronaves",
    openAiAssistant: "Abrir asistente IA",
    safetyDisclaimer:
      "Plataforma educativa y de simulación — no controla aeronaves ni reemplaza procedimientos certificados.",
    founderLabel: "Fundado por Nayituriki Emmanuel · Kigali, Ruanda",
    missionText: "Conectando la industria aérea actual con los cielos del mañana.",
    nav: {
      overview: "Resumen",
      flights: "Vuelos globales",
      aircraft: "Aeronaves futuras",
      ai: "IA Aviación",
      academy: "Academia",
      airports: "Aeropuertos",
      engineering: "Ingeniería",
      drones: "Drones",
      space: "Espacio",
      marketplace: "Mercado B2B",
      research: "Investigación",
    },
    sectionOverview: "Plataforma",
    sectionModules: "Módulos",
    roleLabel: "Rol de trabajo",
    requestQuote: "Solicitar cotización",
    searchPlaceholder: "Ir al módulo...",
    expansionTitle: "Hoja de ruta de expansión global",
    expansionSubtitle: "Desde la sede inicial en Ruanda hacia África, Europa, Asia y América del Norte.",
    ecosystemTitle: "Ecosistema aeroespacial central",
    futureTechTitle: "Tecnologías destacadas del futuro",
  },
  pt: {
    brandTagline: "Além do céu. Além da imaginação.",
    heroTitle: "Conectando a aviação atual aos céus do amanhã.",
    heroSubtitle:
      "Um ecossistema aeroespacial global que reúne companhias aéreas, aeroportos inteligentes, aeronaves elétricas e a hidrogênio, IA aeronáutica, academia de pilotos, engenharia, drones e espaço.",
    exploreAircraft: "Explorar aeronaves",
    openAiAssistant: "Abrir assistente IA",
    safetyDisclaimer:
      "Plataforma educacional e de simulação — não controla aeronaves nem substitui procedimentos certificados.",
    founderLabel: "Fundado por Nayituriki Emmanuel · Kigali, Ruanda",
    missionText: "Conectando a indústria aérea atual aos céus do amanhã.",
    nav: {
      overview: "Visão geral",
      flights: "Voos globais",
      aircraft: "Aeronaves futuras",
      ai: "IA Aviação",
      academy: "Academia",
      airports: "Aeroportos",
      engineering: "Engenharia",
      drones: "Drones",
      space: "Espaço",
      marketplace: "Mercado B2B",
      research: "Pesquisa",
    },
    sectionOverview: "Plataforma",
    sectionModules: "Módulos",
    roleLabel: "Perfil ativo",
    requestQuote: "Solicitar cotação",
    searchPlaceholder: "Ir para módulo...",
    expansionTitle: "Plano de expansão global",
    expansionSubtitle: "Partindo de Ruanda para conectar África, Europa, Ásia e América do Norte.",
    ecosystemTitle: "Ecossistema principal de aviação",
    futureTechTitle: "Tecnologias do futuro em destaque",
  },
  de: {
    brandTagline: "Über den Himmel hinaus. Über die Vorstellungskraft hinaus.",
    heroTitle: "Die Luftfahrt von heute mit dem Himmel von morgen verbinden.",
    heroSubtitle:
      "Ein globales Luft- und Raumfahrt-Ökosystem für Fluggesellschaften, intelligente Flughäfen, Elektro- und Wasserstoffflugzeuge, KI-Tools, Pilotenausbildung, Ingenieurlabor, Drohnen und Raumfahrt.",
    exploreAircraft: "Zukunftsflugzeuge entdecken",
    openAiAssistant: "KI-Assistent öffnen",
    safetyDisclaimer:
      "Bildungs- und Simulationsplattform — steuert keine Flugzeuge und ersetzt keine zertifizierten Flugverfahren.",
    founderLabel: "Gegründet von Nayituriki Emmanuel · Kigali, Ruanda",
    missionText: "Die Luftfahrt von heute mit dem Himmel von morgen verbinden.",
    nav: {
      overview: "Übersicht",
      flights: "Globale Flüge",
      aircraft: "Zukunftsflugzeuge",
      ai: "KI-Luftfahrt",
      academy: "Akademie",
      airports: "Flughäfen",
      engineering: "Ingenieurlabor",
      drones: "Drohnenwelt",
      space: "Raumfahrt",
      marketplace: "Marktplatz",
      research: "Forschung",
    },
    sectionOverview: "Plattform",
    sectionModules: "Module",
    roleLabel: "Arbeitsbereich-Rolle",
    requestQuote: "Angebot anfordern",
    searchPlaceholder: "Zum Modul...",
    expansionTitle: "Globale Expansions-Roadmap",
    expansionSubtitle: "Vom Hauptsitz in Ruanda nach Afrika, Europa, Asien und Nordamerika.",
    ecosystemTitle: "Kern-Luftfahrtökosystem",
    futureTechTitle: "Zukunftsweisende Luftfahrttechnologien",
  },
};
