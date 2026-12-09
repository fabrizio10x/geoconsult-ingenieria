import React, { useState, useEffect, useRef } from "react";
import {
  Anchor,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calculator,
  Check,
  ChevronRight,
  Compass,
  Copy,
  Cpu,
  Crosshair,
  FileText,
  HardHat,
  Layers,
  Leaf,
  Mail,
  MapPin,
  Mountain,
  Navigation,
  Plane,
  Radio,
  Scale,
  ShieldCheck,
  Train,
  Waves,
} from "lucide-react";

interface HeroScenario {
  id: string;
  code: string;
  label: string;
  coordinates: string;
  elevation: string;
  headline: string;
  subline: string;
  metricLabel: string;
  metricValue: string;
  imageUrl: string;
  imageAlt: string;
}

interface EngineeringSector {
  id: string;
  number: string;
  name: string;
  shortTag: string;
  summary: string;
  featuredWorks: string[];
  deliverables: string[];
  iconKey:
    | "roads"
    | "rail"
    | "tunnels"
    | "ports"
    | "airports"
    | "bridges"
    | "hydrology"
    | "environment"
    | "urban"
    | "costs";
}

interface CounterProps {
  startFrom?: number;
  end: number;
  suffix?: string;
  label: string;
  code: string;
  formatThousands?: boolean;
  duration?: number;
}

const OFFICIAL_EMAIL = "contacto@geoconsult.com.pe";

const HQ_ADDRESS =
  "Calle Coronel Andrés Reyes 338, Of. 402, Edificio Platinum / WeWork, San Isidro, Lima, Perú";

const GOOGLE_MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  HQ_ADDRESS
)}`;

const GOOGLE_MAPS_EMBED = `https://maps.google.com/maps?q=${encodeURIComponent(
  "Calle Coronel Andrés Reyes 338, San Isidro, Lima, Perú"
)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

const HERO_SCENARIOS: HeroScenario[] = [
  {
    id: "carreteras",
    code: "SEC-01 // VIALIDAD",
    label: "Carreteras",
    coordinates: "12°05'48\"S 77°01'32\"W",
    elevation: "ALT. 0 – 4,818 m s. n. m.",
    headline: "Corredores Viales de Alta Complejidad Geotécnica",
    subline:
      "Ingeniería de trazado, estabilidad de taludes y supervisión de redes viales nacionales e interoceánicas.",
    metricLabel: "ALCANCE TÉCNICO",
    metricValue: "TRAZADO · GEOTECNIA · SUPERVISIÓN",
    imageUrl:
      "https://images.unsplash.com/photo-1519452575417-564c1401ecc0?auto=format&fit=crop&w=2200&q=85",
    imageAlt: "Autopista y viaducto vial de ingeniería en montaña",
  },
  {
    id: "ferrocarriles",
    code: "SEC-02 // FERROVIARIO",
    label: "Ferrocarriles",
    coordinates: "12°03'19\"S 77°02'14\"W",
    elevation: "SISTEMA METROPOLITANO Y REGIONAL",
    headline: "Sistemas Ferroviarios y Transporte Masivo",
    subline:
      "Estudios de factibilidad, superestructura de vía, material rodante y sistemas electromecánicos.",
    metricLabel: "ESPECIALIZACIÓN",
    metricValue: "METRO · TRENES DE CERCANÍAS · SEÑALIZACIÓN",
    imageUrl:
      "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=2200&q=85",
    imageAlt: "Infraestructura ferroviaria moderna y vías de alta capacidad",
  },
  {
    id: "puertos",
    code: "SEC-04 // MARÍTIMO",
    label: "Puertos",
    coordinates: "12°02'45\"S 77°08'50\"W",
    elevation: "LITORAL PACÍFICO · BATIMETRÍA",
    headline: "Terminales Portuarios e Ingeniería Costera",
    subline:
      "Diseño de muelles, rompeolas, dragado, dinámica marítima y logística portuaria multipropósito.",
    metricLabel: "INFRAESTRUCTURA",
    metricValue: "MUELLES · ROMPEOLAS · DRAGADO",
    imageUrl:
      "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=2200&q=85",
    imageAlt: "Terminal portuario industrial y grúas de contenedores",
  },
  {
    id: "tuneles",
    code: "SEC-03-07 // SUBTERRÁNEO E HIDRÁULICA",
    label: "Túneles / Hidráulica",
    coordinates: "11°36'12\"S 76°14'08\"W",
    elevation: "MACIZO ROCOSO · PRESAS Y CONDUCCIÓN",
    headline: "Túneles Andinos y Mega-Obras Hidráulicas",
    subline:
      "Excavación subterránea, sostenimiento de macizos rocosos, presas, trasvases y saneamiento mayor.",
    metricLabel: "INGENIERÍA PESADA",
    metricValue: "TÚNELES · PRESAS · HIDROLOGÍA",
    imageUrl:
      "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=2200&q=85",
    imageAlt: "Túnel de infraestructura pesada e ingeniería subterránea",
  },
];

const CLIENTS_LIST: { name: string; sector: string }[] = [
  { name: "SEDAPAL", sector: "AGUA Y SANEAMIENTO" },
  { name: "MTC", sector: "MINISTERIO DE TRANSPORTES Y COMUNICACIONES" },
  { name: "ENERSUR", sector: "ENERGÍA Y GENERACIÓN" },
  { name: "PROTRANSPORTE", sector: "MOVILIDAD URBANA" },
  { name: "CORPAC", sector: "INFRAESTRUCTURA AEROPORTUARIA" },
];

const SECTORS_DATA: EngineeringSector[] = [
  {
    id: "carreteras",
    number: "01",
    name: "Carreteras y Vialidad",
    shortTag: "RED VIAL NACIONAL Y CORREDORES",
    summary:
      "Estudios de preinversión, ingeniería definitiva y supervisión de carreteras asfaltadas, autopistas y corredores logísticos en costa, sierra y selva.",
    featuredWorks: [
      "Rehabilitación y Mejoramiento de Corredores Viales Interoceánicos y Longitudinal de la Sierra",
      "Estudios Definitivos de Ingeniería para Ejes Viales Estratégicos del MTC",
      "Supervisión de Conservación Vial por Niveles de Servicio en Red Vial Nacional",
    ],
    deliverables: [
      "Diseño geométrico vial, pavimentos y seguridad vial",
      "Estudios geológicos, geotécnicos y estabilización de taludes críticos",
      "Supervisión técnica y control de calidad en ejecución de obra",
    ],
    iconKey: "roads",
  },
  {
    id: "ferrocarriles",
    number: "02",
    name: "Ferrocarriles y Transporte Masivo",
    shortTag: "SISTEMAS FERROVIARIOS Y METROS",
    summary:
      "Consultoría especializada en infraestructura ferroviaria de carga y pasajeros, sistemas de transporte masivo sobre rieles e integración multimodal.",
    featuredWorks: [
      "Estudios de Ingeniería y Soporte Técnico en Líneas del Metro de Lima y Callao",
      "Evaluación Técnica de Corredores Ferroviarios de Carga Minera y Regional",
      "Ingeniería de Superestructura de Vía, Patios Taller y Sistemas Electromecánicos",
    ],
    deliverables: [
      "Trazado ferroviario, superestructura de vía y subestructura",
      "Modelamiento de demanda, operación ferroviaria y material rodante",
      "Supervisión de obras civiles y equipamiento electromecánico",
    ],
    iconKey: "rail",
  },
  {
    id: "tuneles",
    number: "03",
    name: "Túneles y Obras Subterráneas",
    shortTag: "EXCAVACIÓN Y MECÁNICA DE ROCAS",
    summary:
      "Diseño geotécnico-estructural, métodos constructivos (NATM / TBM) y supervisión de túneles viales, ferroviarios e hidráulicos en condiciones andinas exigentes.",
    featuredWorks: [
      "Ingeniería de Túneles Viales de Alta Montaña en Corredores Transandinos",
      "Túneles de Conducción Hidráulica y Trasvase para Proyectos Hidroenergéticos",
      "Instrumentación Geotécnica, Auscultación y Sostenimiento de Cavernas",
    ],
    deliverables: [
      "Caracterización geomecánica del macizo rocoso e hidrogeología",
      "Diseño de sostenimiento primario, revestimiento definitivo e impermeabilización",
      "Protocolos de ventilación, seguridad contra incendios y auscultación",
    ],
    iconKey: "tunnels",
  },
  {
    id: "puertos",
    number: "04",
    name: "Puertos e Infraestructura Marítima",
    shortTag: "TERMINALES PORTUARIOS Y OBRAS COSTERAS",
    summary:
      "Planificación portuaria, ingeniería marítima y supervisión de terminales multipropósito, muelles de atraque y obras de abrigo en el litoral.",
    featuredWorks: [
      "Estudios de Ingeniería y Batimetría para Ampliación de Terminales Portuarios",
      "Diseño Estructural de Muelles sobre Pilotes, Defensas y Patios de Contenedores",
      "Evaluación de Oleaje, Dinámica Litoral y Obras de Protección Costera",
    ],
    deliverables: [
      "Estudios oceanográficos, batimétricos y de maniobrabilidad de naves",
      "Ingeniería estructural de muelles, rompeolas y dragado de canales",
      "Supervisión de construcción marítima y control ambiental portuario",
    ],
    iconKey: "ports",
  },
  {
    id: "airports",
    number: "05",
    name: "Aeropuertos y Navegación Aérea",
    shortTag: "INFRAESTRUCTURA AEROPORTUARIA",
    summary:
      "Diseño y supervisión de pistas de aterrizaje, calles de rodaje, plataformas de aeronaves y terminales de pasajeros bajo normativa OACI.",
    featuredWorks: [
      "Rehabilitación y Mejoramiento de Pistas de Aterrizaje y Plataformas para CORPAC",
      "Planes Maestros Aeroportuarios y Ampliación de Terminales Regionales",
      "Evaluación Estructural de Pavimentos Aeroportuarios (PCN) y Ayudas Visuales",
    ],
    deliverables: [
      "Diseño geométrico y estructural de pavimentos rígidos y flexibles OACI",
      "Sistemas de drenaje aeroportuario, cercos perimétricos y balizaje",
      "Supervisión de obras en aeropuertos operativos sin interrupción de vuelos",
    ],
    iconKey: "airports",
  },
  {
    id: "bridges",
    number: "06",
    name: "Puentes y Estructuras Especiales",
    shortTag: "VIADUCTOS Y PUENTES DE GRAN LUZ",
    summary:
      "Ingeniería estructural avanzada para puentes de concreto postensado, metálicos, en arco, atirantados, viaductos urbanos e intercambios viales.",
    featuredWorks: [
      "Diseño Definitivo y Supervisión de Puentes Vehiculares en Cuencas Amazónicas y Andinas",
      "Viaductos Elevados e Intercambios Viales a Desnivel en Lima Metropolitana",
      "Evaluación Sísmica, Reforzamiento Estructural y Rehabilitación de Puentes Existentes",
    ],
    deliverables: [
      "Análisis estructural dinámico, sísmico e interacción suelo-estructura",
      "Diseño de cimentaciones profundas (pilotes excavados y caissons)",
      "Ingeniería de montaje, dovelas sucesivas y pruebas de carga",
    ],
    iconKey: "bridges",
  },
  {
    id: "hydrology",
    number: "07",
    name: "Hidrología, Recursos Hídricos y Saneamiento",
    shortTag: "AGUA POTABLE, PRESAS Y DRENAJE",
    summary:
      "Soluciones integrales para abastecimiento de agua potable, alcantarillado, plantas de tratamiento, presas de regulación y defensas ribereñas.",
    featuredWorks: [
      "Ampliación y Mejoramiento de Redes Matrices y Esquemas de Agua Potable para SEDAPAL",
      "Estudios Hidrológicos, Hidráulicos y Defensas Ribereñas en Cuencas Críticas",
      "Ingeniería de Plantas de Tratamiento (PTAP / PTAR) y Conducciones a Presión",
    ],
    deliverables: [
      "Modelamiento hidrológico e hidráulico de cuencas y redes de distribución",
      "Diseño de presas, bocatomas, reservorios y estaciones de bombeo",
      "Supervisión de obras de saneamiento urbano y rural a gran escala",
    ],
    iconKey: "hydrology",
  },
  {
    id: "environment",
    number: "08",
    name: "Medio Ambiente y Sostenibilidad",
    shortTag: "ESTUDIOS AMBIENTALES Y GESTIÓN SOCIAL",
    summary:
      "Certificación ambiental, gestión socioambiental y planes de manejo para viabilizar proyectos de infraestructura y energía cumpliendo estándares nacionales e internacionales.",
    featuredWorks: [
      "Estudios de Impacto Ambiental Detallados (EIA-d) en Proyectos de Transporte y Energía",
      "Planes de Compensación, Reasentamiento Involuntario (PACRI) y Participación Ciudadana",
      "Supervisión y Monitoreo Ambiental en Construcción de Infraestructura Mayor",
    ],
    deliverables: [
      "Líneas base física, biológica y socioeconómica multidisciplinaria",
      "Gestión de permisos ante SENACE, ANA, SERFOR y Ministerio de Cultura",
      "Auditorías ambientales y planes de cierre de obras",
    ],
    iconKey: "environment",
  },
  {
    id: "urban",
    number: "09",
    name: "Transporte Urbano y Movilidad",
    shortTag: "CORREDORES BRT Y TRÁNSITO INTELIGENTE",
    summary:
      "Planificación de movilidad sostenible, corredores segregados de buses de alta capacidad, semaforización centralizada y reordenamiento vial urbano.",
    featuredWorks: [
      "Ingeniería y Supervisión de Corredores Segregados y Estaciones para PROTRANSPORTE",
      "Estudios de Tránsito, Microsimulación Vial e Intersecciones Semaforizadas",
      "Planes Integrales de Movilidad Urbana Sostenible y Ciclovías Metropolitanas",
    ],
    deliverables: [
      "Aforos vehiculares, encuestas origen-destino y microsimulación de flujo",
      "Diseño geométrico de carriles exclusivos, paraderos y terminales de transferencia",
      "Sistemas inteligentes de transporte (ITS) y gestión de semaforización",
    ],
    iconKey: "urban",
  },
  {
    id: "costs",
    number: "10",
    name: "Costos, Presupuestos y Licitaciones",
    shortTag: "INGENIERÍA DE VALOR Y PERITAJES",
    summary:
      "Estructuración económica de expedientes técnicos, bases de licitación internacional, administración de contratos y peritajes técnicos en arbitrajes.",
    featuredWorks: [
      "Elaboración de Presupuestos Base, Fórmulas Polinómicas y Cronogramas Valorizados",
      "Asesoría Técnica en Procesos de Licitación Pública y Concesiones APP",
      "Peritajes Técnicos de Ingeniería y Liquidación de Contratos de Obra",
    ],
    deliverables: [
      "Análisis de precios unitarios, metrados auditables y programación CPM",
      "Ingeniería de valor y optimización de CAPEX / OPEX",
      "Informes periciales para juntas de resolución de disputas (JRD) y arbitrajes",
    ],
    iconKey: "costs",
  },
];

const ENTITY_TYPES: string[] = [
  "Entidad Pública / Ministerio",
  "Concesionaria / Consorcio EPC",
  "Empresa Privada / Energía",
  "Organismo Multilateral",
];

const PROJECT_PHASES: string[] = [
  "Perfil / Preinversión",
  "Expediente Técnico / Detalle",
  "Supervisión de Obra",
  "Peritaje / Ingeniería de Valor",
];

function AnimatedCounter({
  startFrom = 0,
  end,
  suffix = "",
  label,
  code,
  formatThousands = false,
  duration = 1600,
}: CounterProps) {
  const [value, setValue] = useState<number>(startFrom);
  const [started, setStarted] = useState<boolean>(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        entries.forEach((entry: IntersectionObserverEntry) => {
          if (entry.isIntersecting && !started) {
            setStarted(true);
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
    };
  }, [started]);

  useEffect(() => {
    if (!started) return;

    let frameId: number;
    let startTime: number | null = null;

    const step = (timestamp: number): void => {
      if (startTime === null) {
        startTime = timestamp;
      }
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = Math.round(startFrom + (end - startFrom) * eased);
      setValue(current);

      if (progress < 1) {
        frameId = window.requestAnimationFrame(step);
      } else {
        setValue(end);
      }
    };

    frameId = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [started, startFrom, end, duration]);

  const formattedValue = formatThousands
    ? value.toLocaleString("en-US")
    : String(value);

  return (
    <div ref={ref} className="p-6 sm:p-8 relative">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-[10px] tracking-[0.2em] text-[#10B981]">
          {code}
        </span>
        <Crosshair className="w-3.5 h-3.5 text-slate-600" />
      </div>
      <p className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white tabular-nums">
        {formattedValue}
        <span className="text-[#F59E0B]">{suffix}</span>
      </p>
      <p className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-slate-400">
        {label}
      </p>
    </div>
  );
}

export function EngineeringPage() {
  // 1. Hero Interactivo (4 escenarios)
  const [activeHeroIndex, setActiveHeroIndex] = useState<number>(0);

  // 3. Explorador de los 10 Sectores y Obras
  const [selectedSectorIndex, setSelectedSectorIndex] = useState<number>(0);

  // 4. Configurador Técnico B2B en 3 pasos
  const [configStep, setConfigStep] = useState<number>(1);
  const [selectedSectorName, setSelectedSectorName] = useState<string>(
    SECTORS_DATA[0].name
  );
  const [selectedEntity, setSelectedEntity] = useState<string>(
    "Concesionaria / Consorcio EPC"
  );
  const [selectedPhase, setSelectedPhase] = useState<string>(
    "Expediente Técnico / Detalle"
  );
  const [contactPerson, setContactPerson] = useState<string>("");
  const [organizationName, setOrganizationName] = useState<string>("");
  const [contactEmail, setContactEmail] = useState<string>("");
  const [copiedDossier, setCopiedDossier] = useState<boolean>(false);

  const dossierCode = "GEO-2026-842";

  // Rotación automática sutil del Hero cada 5.5 segundos
  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveHeroIndex(
        (prev: number) => (prev + 1) % HERO_SCENARIOS.length
      );
    }, 5500);
    return () => {
      window.clearInterval(timer);
    };
  }, []);

  const scrollToSection = (id: string): void => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleConfigureFromSector = (sectorName: string): void => {
    setSelectedSectorName(sectorName);
    setConfigStep(2);
    scrollToSection("configurador");
  };

  const buildTechnicalDossierText = (): string => {
    const person = contactPerson.trim() || "Por especificar";
    const org = organizationName.trim() || "Por especificar";
    const email = contactEmail.trim() || "Por especificar";

    return [
      `EXPEDIENTE TÉCNICO B2B — ${dossierCode}`,
      "Destinatario: Gerencia Técnica · Geoconsult S.A. – Ingenieros Consultores",
      "------------------------------------------------------------",
      `• Código de Referencia: ${dossierCode}`,
      `• Sector de Ingeniería: ${selectedSectorName}`,
      `• Tipo de Entidad: ${selectedEntity}`,
      `• Fase del Proyecto: ${selectedPhase}`,
      `• Solicitante / Cargo: ${person}`,
      `• Entidad / Consorcio: ${org}`,
      `• Correo de Contacto: ${email}`,
      "------------------------------------------------------------",
      "Solicitamos coordinar una reunión técnica para evaluar alcance y términos de referencia.",
    ].join("\n");
  };

  const buildMailtoHref = (): string => {
    const subject = `Requerimiento Técnico [${dossierCode}] - ${selectedSectorName}`;
    const body = buildTechnicalDossierText();
    return `mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyDossier = async (): Promise<void> => {
    const text = buildTechnicalDossierText();
    try {
      await navigator.clipboard.writeText(text);
      setCopiedDossier(true);
      window.setTimeout(() => {
        setCopiedDossier(false);
      }, 2800);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopiedDossier(true);
      window.setTimeout(() => {
        setCopiedDossier(false);
      }, 2800);
    }
  };

  const renderSectorIcon = (
    iconKey: EngineeringSector["iconKey"],
    isSelected: boolean
  ) => {
    const colorClass = isSelected ? "text-[#05090D]" : "text-[#10B981]";
    switch (iconKey) {
      case "roads":
        return <Navigation className={`w-4 h-4 ${colorClass}`} />;
      case "rail":
        return <Train className={`w-4 h-4 ${colorClass}`} />;
      case "tunnels":
        return <Mountain className={`w-4 h-4 ${colorClass}`} />;
      case "ports":
        return <Anchor className={`w-4 h-4 ${colorClass}`} />;
      case "airports":
        return <Plane className={`w-4 h-4 ${colorClass}`} />;
      case "bridges":
        return <Layers className={`w-4 h-4 ${colorClass}`} />;
      case "hydrology":
        return <Waves className={`w-4 h-4 ${colorClass}`} />;
      case "environment":
        return <Leaf className={`w-4 h-4 ${colorClass}`} />;
      case "urban":
        return <Radio className={`w-4 h-4 ${colorClass}`} />;
      case "costs":
        return <Calculator className={`w-4 h-4 ${colorClass}`} />;
    }
  };

  const currentHero: HeroScenario = HERO_SCENARIOS[activeHeroIndex];
  const currentSector: EngineeringSector = SECTORS_DATA[selectedSectorIndex];

  return (
    <div className="min-h-screen bg-[#05090D] text-[#F8FAFC] font-sans antialiased selection:bg-[#10B981] selection:text-[#05090D]">
      {/* Estilos internos CAD Grid & Marquee */}
      <style>{`
        .cad-blueprint-grid {
          background-size: 48px 48px;
          background-image:
            linear-gradient(to right, rgba(16, 185, 129, 0.06) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(16, 185, 129, 0.06) 1px, transparent 1px);
        }
        @keyframes geo-marquee {
          0% {
            transform: translate3d(0%, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .animate-geo-marquee {
          display: flex;
          width: max-content;
          animation: geo-marquee 30s linear infinite;
        }
        .animate-geo-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* BARRA DE NAVEGACIÓN FLOTANTE INDUSTRIAL */}
      <div className="fixed top-4 inset-x-0 z-50 px-4 sm:px-8 pointer-events-none flex justify-center">
        <header className="pointer-events-auto max-w-6xl w-full bg-[#05090D]/90 backdrop-blur-xl border border-white/15 px-5 sm:px-7 h-16 flex items-center justify-between gap-4 shadow-2xl">
          <a
            href="#inicio"
            onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
              e.preventDefault();
              scrollToSection("inicio");
            }}
            className="flex items-center gap-3 group"
          >
            <div className="h-9 w-9 bg-[#10B981]/15 border border-[#10B981]/60 flex items-center justify-center text-[#10B981]">
              <Compass className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-white text-sm sm:text-base tracking-tight leading-none">
                GEOCONSULT <span className="text-[#10B981]">S.A.</span>
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400 mt-1">
                Ingenieros Consultores · 1992
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-7 font-mono text-xs uppercase tracking-[0.16em] text-slate-300">
            <button
              type="button"
              onClick={() => scrollToSection("sectores")}
              className="hover:text-[#10B981] transition-colors cursor-pointer"
            >
              10 Sectores
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("configurador")}
              className="hover:text-[#10B981] transition-colors cursor-pointer"
            >
              Configurador B2B
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("sede")}
              className="hover:text-[#10B981] transition-colors cursor-pointer"
            >
              San Isidro
            </button>
          </nav>

          <button
            type="button"
            onClick={() => scrollToSection("configurador")}
            className="inline-flex items-center gap-2 bg-[#10B981] hover:bg-emerald-400 text-[#05090D] px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer"
          >
            <span>Iniciar Expediente</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </header>
      </div>

      {/* 1. HERO INTERACTIVO (4 ESCENARIOS + CONTADORES + LEMA INSTITUCIONAL) */}
      <section
        id="inicio"
        className="relative min-h-screen flex flex-col justify-between bg-[#05090D] pt-28 pb-0 overflow-hidden border-b border-white/10"
      >
        {/* Fotografía de escenario de mega-ingeniería con crossfade */}
        {HERO_SCENARIOS.map((scenario: HeroScenario, idx: number) => (
          <img
            key={scenario.id}
            src={scenario.imageUrl}
            alt={scenario.imageAlt}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${
              idx === activeHeroIndex ? "opacity-35" : "opacity-0"
            }`}
          />
        ))}

        {/* Superposición CAD Grid y degradado obsidiana */}
        <div className="absolute inset-0 cad-blueprint-grid pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#05090D] via-[#05090D]/88 to-[#05090D]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#05090D] via-transparent to-[#05090D]/75" />

        {/* Telemetría CAD superior derecha */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full pt-4">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4 font-mono text-[11px] text-slate-400">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 bg-[#10B981]" />
              <span className="text-[#10B981] font-bold">{currentHero.code}</span>
              <span className="hidden sm:inline text-white/20">|</span>
              <span className="hidden sm:inline">{currentHero.coordinates}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[#F59E0B]">{currentHero.elevation}</span>
              <span className="hidden md:inline text-white/20">|</span>
              <span className="hidden md:inline">LIMA · PERÚ</span>
            </div>
          </div>
        </div>

        {/* Bloque Central del Hero */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-12 lg:py-16 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              {/* Lema Institucional */}
              <div className="inline-flex items-center gap-2.5 bg-white/[0.04] border border-[#10B981]/35 px-3.5 py-1.5 mb-6">
                <HardHat className="w-4 h-4 text-[#F59E0B]" />
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-slate-200">
                  Ingeniería de consulta que transforma territorio en infraestructura estratégica
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-extrabold tracking-tight leading-[1.06] text-white">
                {currentHero.headline}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                {currentHero.subline}
              </p>

              {/* Selector Interactivo de los 4 Escenarios */}
              <div className="mt-8">
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400 mb-3">
                  SELECCIONE ESCENARIO DE INFRAESTRUCTURA:
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {HERO_SCENARIOS.map((sc: HeroScenario, idx: number) => {
                    const active = idx === activeHeroIndex;
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => setActiveHeroIndex(idx)}
                        className={`px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] font-bold border transition-all cursor-pointer ${
                          active
                            ? "bg-[#10B981] text-[#05090D] border-[#10B981]"
                            : "bg-[#05090D]/80 text-slate-300 border-white/15 hover:border-[#10B981]/60"
                        }`}
                      >
                        0{idx + 1}. {sc.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToSection("configurador")}
                  className="inline-flex items-center justify-center gap-3 bg-[#F59E0B] hover:bg-amber-400 text-[#05090D] px-7 py-4 font-mono text-xs font-extrabold uppercase tracking-[0.16em] transition-colors cursor-pointer"
                >
                  <span>Configurar Requerimiento B2B</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection("sectores")}
                  className="inline-flex items-center justify-center gap-2.5 border border-white/20 hover:border-[#10B981] bg-white/[0.03] text-white px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer"
                >
                  <span>Explorar 10 Sectores</span>
                </button>
              </div>
            </div>

            {/* Ficha Técnica CAD del Escenario Activo */}
            <div className="lg:col-span-4">
              <div className="bg-[#0A1017]/90 backdrop-blur-md border border-white/15 p-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[10px] text-slate-400">
                  <span>TELEMETRÍA DE PROYECTO</span>
                  <span className="text-[#10B981]">ACTIVO</span>
                </div>
                <p className="mt-4 font-mono text-[11px] text-[#F59E0B]">
                  {currentHero.metricLabel}
                </p>
                <p className="mt-1 font-mono text-sm font-bold text-white">
                  {currentHero.metricValue}
                </p>
                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between font-mono text-[11px] text-slate-400">
                  <span>ESTÁNDAR</span>
                  <span className="text-white">ISO · OACI · MTC</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BARRA INFERIOR DE CONTADORES ANIMADOS (1992, 30+ AÑOS, 10 SECTORES) */}
        <div className="relative z-10 border-t border-white/15 bg-[#070D14]/95">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/15">
            <AnimatedCounter
              startFrom={1940}
              end={1992}
              label="Año de fundación en Lima, Perú"
              code="HIST // FUNDACIÓN"
              formatThousands={false}
              duration={1500}
            />

            <AnimatedCounter
              startFrom={0}
              end={30}
              suffix="+"
              label="Años ejecutando ingeniería de consulta"
              code="EXP // TRAYECTORIA"
              duration={1400}
            />

            <AnimatedCounter
              startFrom={0}
              end={10}
              label="Sectores de mega-infraestructura"
              code="CAP // ESPECIALIDADES"
              duration={1200}
            />
          </div>
        </div>
      </section>

      {/* 2. BARRA DE CLIENTES INSTITUCIONALES Y CORPORATIVOS */}
      <section
        aria-label="Clientes institucionales"
        className="bg-[#0A1017] border-b border-white/10 py-6 overflow-hidden select-none"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
          <span>CLIENTES Y ENTIDADES ATENDIDAS</span>
          <span className="text-[#10B981]">SECTOR PÚBLICO &amp; PRIVADO</span>
        </div>

        <div className="animate-geo-marquee items-center">
          {[0, 1].map((loopIdx: number) => (
            <div key={loopIdx} className="flex items-center shrink-0">
              {CLIENTS_LIST.map((client) => (
                <div
                  key={`${loopIdx}-${client.name}`}
                  className="mx-4 px-6 py-3 bg-[#05090D] border border-white/10 flex items-center gap-4"
                >
                  <span className="text-lg sm:text-xl font-extrabold tracking-tight text-white">
                    {client.name}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-[#10B981] border-l border-white/15 pl-4">
                    {client.sector}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* 3. EXPLORADOR INTERACTIVO DE LOS 10 SECTORES Y OBRAS */}
      <section
        id="sectores"
        className="py-24 lg:py-32 bg-[#05090D] cad-blueprint-grid border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between pb-10 border-b border-white/15 gap-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#10B981]">
                01 // CAPACIDAD MULTIDISCIPLINARIA
              </span>
              <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
                10 Sectores de Ingeniería y Obras
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-400 max-w-md">
              Seleccione una especialidad para revisar obras representativas,
              alcance técnico y entregables de consultoría.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Lista de los 10 Sectores */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              {SECTORS_DATA.map((sector: EngineeringSector, idx: number) => {
                const isSelected = idx === selectedSectorIndex;
                return (
                  <button
                    key={sector.id}
                    type="button"
                    onClick={() => setSelectedSectorIndex(idx)}
                    className={`w-full text-left px-4 py-3.5 border flex items-center justify-between gap-3 transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#10B981] text-[#05090D] border-[#10B981] font-extrabold"
                        : "bg-[#0A1017]/90 hover:border-[#10B981]/50 text-slate-200 border-white/10"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`font-mono text-xs font-bold shrink-0 ${
                          isSelected ? "text-[#05090D]" : "text-[#10B981]"
                        }`}
                      >
                        {sector.number}
                      </span>
                      <div className="h-7 w-7 flex items-center justify-center shrink-0 bg-black/20">
                        {renderSectorIcon(sector.iconKey, isSelected)}
                      </div>
                      <span className="text-sm truncate">{sector.name}</span>
                    </div>

                    <ArrowRight
                      className={`w-4 h-4 shrink-0 ${
                        isSelected ? "text-[#05090D]" : "text-slate-500"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Visor Técnico del Sector Seleccionado */}
            <div className="lg:col-span-7 bg-[#0A1017] border border-white/15 p-7 sm:p-11 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-[#10B981]/15 border border-[#10B981]/40 font-mono text-xs font-bold text-[#10B981]">
                    SECTOR {currentSector.number} / 10
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F59E0B]">
                    {currentSector.shortTag}
                  </span>
                </div>
                <Cpu className="w-5 h-5 text-slate-500" />
              </div>

              <h3 className="mt-6 text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                {currentSector.name}
              </h3>

              <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                {currentSector.summary}
              </p>

              {/* Obras Representativas */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#F59E0B] mb-4">
                  OBRAS Y EXPERIENCIA REPRESENTATIVA
                </p>
                <div className="space-y-3">
                  {currentSector.featuredWorks.map((work: string) => (
                    <div
                      key={work}
                      className="p-3.5 bg-[#05090D] border-l-2 border-[#10B981] text-sm text-slate-200"
                    >
                      {work}
                    </div>
                  ))}
                </div>
              </div>

              {/* Entregables Técnicos */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-slate-400 mb-4">
                  ENTREGABLES Y ALCANCE DE CONSULTORÍA
                </p>
                <ul className="space-y-2.5">
                  {currentSector.deliverables.map((deliv: string) => (
                    <li
                      key={deliv}
                      className="flex items-start gap-3 text-sm text-slate-300"
                    >
                      <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      <span>{deliv}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-9 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => handleConfigureFromSector(currentSector.name)}
                  className="inline-flex items-center justify-center gap-2.5 bg-[#10B981] hover:bg-emerald-400 text-[#05090D] px-6 py-3.5 font-mono text-xs font-extrabold uppercase tracking-[0.15em] transition-colors cursor-pointer"
                >
                  <span>Cotizar este sector</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <span className="font-mono text-[11px] text-slate-500">
                  NORMATIVA APLICABLE: RNE · MTC · OACI · ISO
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CONFIGURADOR TÉCNICO B2B EN 3 PASOS (EXPEDIENTE GEO-2026-842) */}
      <section
        id="configurador"
        className="py-24 lg:py-32 bg-[#080E15] border-b border-white/10"
      >
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F59E0B]">
                02 // CANAL DE LICITACIONES Y CONSULTAS B2B
              </span>
              <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
                Configurador Técnico B2B
              </h2>
            </div>

            <div className="bg-[#05090D] border border-[#10B981]/50 px-4 py-2.5 font-mono text-xs">
              <span className="text-slate-400">EXPEDIENTE: </span>
              <span className="text-[#10B981] font-bold">{dossierCode}</span>
            </div>
          </div>

          <div className="bg-[#05090D] border border-white/15 p-6 sm:p-10 lg:p-12 shadow-2xl">
            {/* Barra de progreso industrial */}
            <div className="mb-9">
              <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.16em] mb-3">
                <span className="text-[#10B981]">PASO 0{configStep} / 03</span>
                <span className="text-slate-400">
                  {configStep === 1 && "SELECCIÓN DE SECTOR"}
                  {configStep === 2 && "ENTIDAD Y FASE DE INGENIERÍA"}
                  {configStep === 3 && "EMISIÓN DE FICHA TÉCNICA"}
                </span>
              </div>
              <div className="w-full h-1.5 bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#10B981] to-[#F59E0B] transition-all duration-500"
                  style={{ width: `${(configStep / 3) * 100}%` }}
                />
              </div>
            </div>

            {/* PASO 1: SECTOR */}
            {configStep === 1 && (
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  1. Seleccione el sector principal del proyecto
                </h3>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SECTORS_DATA.map((sec: EngineeringSector) => {
                    const active = selectedSectorName === sec.name;
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => setSelectedSectorName(sec.name)}
                        className={`p-4 border text-left flex items-center justify-between gap-3 transition-all cursor-pointer ${
                          active
                            ? "border-[#10B981] bg-[#10B981]/15 text-white"
                            : "border-white/10 bg-[#0A1017] hover:border-white/30 text-slate-300"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="font-mono text-xs text-[#10B981]">
                            {sec.number}
                          </span>
                          <span className="text-sm font-semibold truncate">
                            {sec.name}
                          </span>
                        </div>
                        {active && (
                          <Check className="w-4 h-4 text-[#10B981] shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-8 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setConfigStep(2)}
                    className="inline-flex items-center gap-2.5 bg-[#10B981] hover:bg-emerald-400 text-[#05090D] px-7 py-3.5 font-mono text-xs font-extrabold uppercase tracking-[0.16em] transition-colors cursor-pointer"
                  >
                    <span>Siguiente: Entidad y Fase</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* PASO 2: TIPO DE ENTIDAD Y FASE */}
            {configStep === 2 && (
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  2. Tipo de entidad solicitante y fase del proyecto
                </h3>
                <p className="mt-1.5 font-mono text-xs text-[#10B981]">
                  SECTOR SELECCIONADO: {selectedSectorName}
                </p>

                <div className="mt-6">
                  <label className="block font-mono text-xs uppercase tracking-[0.16em] text-slate-400 mb-3">
                    Tipo de Entidad / Organización
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {ENTITY_TYPES.map((ent: string) => {
                      const active = selectedEntity === ent;
                      return (
                        <button
                          key={ent}
                          type="button"
                          onClick={() => setSelectedEntity(ent)}
                          className={`p-4 border text-left text-sm font-semibold flex items-center justify-between transition-all cursor-pointer ${
                            active
                              ? "border-[#10B981] bg-[#10B981]/15 text-white"
                              : "border-white/10 bg-[#0A1017] hover:border-white/30 text-slate-300"
                          }`}
                        >
                          <span>{ent}</span>
                          {active && (
                            <Check className="w-4 h-4 text-[#10B981]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6">
                  <label className="block font-mono text-xs uppercase tracking-[0.16em] text-slate-400 mb-3">
                    Fase de Ingeniería Requerida
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {PROJECT_PHASES.map((phase: string) => {
                      const active = selectedPhase === phase;
                      return (
                        <button
                          key={phase}
                          type="button"
                          onClick={() => setSelectedPhase(phase)}
                          className={`p-4 border text-left text-sm font-semibold flex items-center justify-between transition-all cursor-pointer ${
                            active
                              ? "border-[#F59E0B] bg-[#F59E0B]/15 text-white"
                              : "border-white/10 bg-[#0A1017] hover:border-white/30 text-slate-300"
                          }`}
                        >
                          <span>{phase}</span>
                          {active && (
                            <Check className="w-4 h-4 text-[#F59E0B]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setConfigStep(1)}
                    className="font-mono text-xs uppercase tracking-[0.16em] text-slate-400 hover:text-white py-3 cursor-pointer"
                  >
                    ← Anterior
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfigStep(3)}
                    className="inline-flex items-center gap-2.5 bg-[#10B981] hover:bg-emerald-400 text-[#05090D] px-7 py-3.5 font-mono text-xs font-extrabold uppercase tracking-[0.16em] transition-colors cursor-pointer"
                  >
                    <span>Generar Expediente</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* PASO 3: DATOS DE CONTACTO + ENVÍO MAILTO / COPIAR */}
            {configStep === 3 && (
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  3. Datos de contacto y envío a Gerencia Técnica
                </h3>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="geo-contact-person"
                      className="block font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400 mb-2"
                    >
                      Nombre y Cargo
                    </label>
                    <input
                      id="geo-contact-person"
                      type="text"
                      value={contactPerson}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setContactPerson(e.target.value)
                      }
                      placeholder="Ing. Roberto Silva / Gerente"
                      className="w-full bg-[#0A1017] border border-white/20 focus:border-[#10B981] focus:outline-none px-4 py-3 text-sm text-white placeholder:text-slate-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="geo-org-name"
                      className="block font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400 mb-2"
                    >
                      Entidad / Consorcio
                    </label>
                    <input
                      id="geo-org-name"
                      type="text"
                      value={organizationName}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setOrganizationName(e.target.value)
                      }
                      placeholder="Consorcio Vial Sur S.A."
                      className="w-full bg-[#0A1017] border border-white/20 focus:border-[#10B981] focus:outline-none px-4 py-3 text-sm text-white placeholder:text-slate-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="geo-contact-email"
                      className="block font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400 mb-2"
                    >
                      Correo Corporativo
                    </label>
                    <input
                      id="geo-contact-email"
                      type="email"
                      value={contactEmail}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setContactEmail(e.target.value)
                      }
                      placeholder="rsilva@empresa.com"
                      className="w-full bg-[#0A1017] border border-white/20 focus:border-[#10B981] focus:outline-none px-4 py-3 text-sm text-white placeholder:text-slate-500"
                    />
                  </div>
                </div>

                {/* Ficha Técnica Generada */}
                <div className="mt-6 bg-[#0A1017] border border-[#10B981]/35 p-5">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10 font-mono text-xs">
                    <span className="text-[#10B981] font-bold flex items-center gap-2">
                      <FileText className="w-4 h-4" />
                      FICHA TÉCNICA · {dossierCode}
                    </span>
                    <span className="text-[#F59E0B]">LISTA PARA ENVÍO</span>
                  </div>

                  <pre className="mt-3 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed">
                    {buildTechnicalDossierText()}
                  </pre>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setConfigStep(2)}
                    className="font-mono text-xs uppercase tracking-[0.16em] text-slate-400 hover:text-white py-3 text-left cursor-pointer"
                  >
                    ← Modificar parámetros
                  </button>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopyDossier}
                      className="inline-flex items-center justify-center gap-2 border border-white/25 hover:border-[#10B981] bg-white/[0.03] text-white px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                    >
                      {copiedDossier ? (
                        <>
                          <Check className="w-4 h-4 text-[#10B981]" />
                          <span>Ficha Copiada</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-[#10B981]" />
                          <span>Copiar al Portapapeles</span>
                        </>
                      )}
                    </button>

                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center justify-center gap-2.5 bg-[#10B981] hover:bg-emerald-400 text-[#05090D] px-7 py-4 font-mono text-xs font-extrabold uppercase tracking-[0.14em] transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Enviar a {OFFICIAL_EMAIL}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. SEDE CORPORATIVA EN SAN ISIDRO & FOOTER */}
      <section id="sede" className="py-24 bg-[#05090D] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#10B981]">
                03 // SEDE CORPORATIVA
              </span>
              <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
                San Isidro, Lima.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-400 leading-relaxed">
                Centro financiero de Lima. Atención a entidades públicas,
                concesionarias y consorcios internacionales previa coordinación.
              </p>

              <div className="mt-8 space-y-5 border-t border-white/10 pt-7">
                <div className="flex items-start gap-3.5">
                  <Building2 className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                      DIRECCIÓN OFICIAL
                    </p>
                    <p className="mt-1 text-sm sm:text-base text-white font-medium">
                      {HQ_ADDRESS}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                      CORREO INSTITUCIONAL
                    </p>
                    <a
                      href={`mailto:${OFFICIAL_EMAIL}`}
                      className="mt-1 inline-block text-sm sm:text-base text-white hover:text-[#10B981] font-medium transition-colors"
                    >
                      {OFFICIAL_EMAIL}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <ShieldCheck className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                      ESTÁNDARES DE CALIDAD
                    </p>
                    <p className="mt-1 text-sm text-slate-300">
                      Consultoría de Ingeniería Civil, Transporte, Hidráulica y Medio Ambiente
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href={GOOGLE_MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-[#10B981] hover:bg-emerald-400 text-[#05090D] px-6 py-3.5 font-mono text-xs font-extrabold uppercase tracking-[0.15em] transition-colors"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Abrir en Google Maps</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Mapa Funcional Google Maps */}
            <div className="lg:col-span-7">
              <div className="bg-[#0A1017] border border-white/15 p-3 shadow-2xl">
                <div className="flex items-center justify-between px-2 pb-2.5 font-mono text-[10px] text-slate-400">
                  <span>COORDENADAS // SAN ISIDRO · LIMA</span>
                  <span className="text-[#10B981]">EDIFICIO PLATINUM / WEWORK</span>
                </div>
                <div className="w-full h-80 sm:h-[380px] bg-slate-900 overflow-hidden">
                  <iframe
                    title="Ubicación Geoconsult S.A. - Calle Coronel Andrés Reyes 338, San Isidro"
                    src={GOOGLE_MAPS_EMBED}
                    className="w-full h-full border-0 grayscale contrast-125 opacity-90"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER INDUSTRIAL */}
      <footer className="bg-[#05090D] py-12 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 bg-[#10B981]/15 border border-[#10B981]/60 flex items-center justify-center text-[#10B981]">
                <Scale className="w-4 h-4" />
              </div>
              <div>
                <p className="font-extrabold text-white text-base tracking-tight">
                  GEOCONSULT S.A. – Ingenieros Consultores
                </p>
                <p className="font-mono text-[11px] text-slate-400 mt-0.5">
                  {HQ_ADDRESS}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 font-mono text-xs text-slate-300">
              <a
                href={`mailto:${OFFICIAL_EMAIL}`}
                className="hover:text-[#10B981] transition-colors"
              >
                {OFFICIAL_EMAIL}
              </a>
              <span className="text-white/20">|</span>
              <span className="text-[#F59E0B]">DESDE 1992</span>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-slate-500">
            <p>
              © {new Date().getFullYear()} Geoconsult S.A. Todos los derechos
              reservados.
            </p>
            <p>
              Diseñado por{" "}
              <a
                href="https://cuatroweb.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#10B981] hover:text-emerald-300 underline font-bold transition-colors"
              >
                CuatroWeb
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
