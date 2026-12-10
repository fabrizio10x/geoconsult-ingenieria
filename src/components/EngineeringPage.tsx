import React, { useState, useEffect, useRef } from "react";
import {
  Anchor,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calculator,
  Check,
  ChevronRight,
  ClipboardCheck,
  Compass,
  Copy,
  Crosshair,
  ExternalLink,
  FileSpreadsheet,
  HardHat,
  Layers,
  Leaf,
  Mail,
  MapPin,
  Navigation,
  Plane,
  Radio,
  ShieldCheck,
  Sparkles,
  Train,
  Waves,
} from "lucide-react";

interface HeroSlide {
  id: string;
  tag: string;
  imageUrl: string;
  imageAlt: string;
}

interface SectorCardItem {
  id: string;
  number: string;
  title: string;
  description: string;
  emblematicWork: string;
  quoterCategory: string;
  imageUrl: string;
  imageAlt: string;
  iconKey:
    | "roads"
    | "rail"
    | "tunnels"
    | "ports"
    | "airports"
    | "bridges"
    | "hydrology"
    | "environment"
    | "costs"
    | "urban";
}

interface AnimatedStatProps {
  startFrom?: number;
  end: number;
  prefix?: string;
  suffix?: string;
  label: string;
  detail: string;
  duration?: number;
}

const OFFICIAL_EMAIL = "contacto@geoconsult.com.pe";

const OFFICE_ADDRESS =
  "Calle Coronel Andrés Reyes 338, Of. 402, Edificio Platinum, San Isidro, Lima";

const GOOGLE_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  OFFICE_ADDRESS
)}`;

const GOOGLE_MAPS_EMBED = `https://maps.google.com/maps?q=${encodeURIComponent(
  "Calle Coronel Andrés Reyes 338, San Isidro, Lima, Perú"
)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "puente-transito",
    tag: "PUENTES Y VIADUCTOS DE GRAN LUZ",
    imageUrl:
      "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=2200&q=85",
    imageAlt: "Puente moderno de gran luz con tránsito vehicular",
  },
  {
    id: "autopista-intercambio",
    tag: "AUTOPISTAS E INTERCAMBIOS VIALES",
    imageUrl:
      "https://images.unsplash.com/photo-1465447142348-e9952c393450?auto=format&fit=crop&w=2200&q=85",
    imageAlt: "Autopista e intercambio vial multinivel",
  },
  {
    id: "infraestructura-ferroviaria",
    tag: "FERROCARRILES Y TRANSPORTE MASIVO",
    imageUrl:
      "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=2200&q=85",
    imageAlt: "Infraestructura ferroviaria y tren moderno",
  },
  {
    id: "construccion-gruas",
    tag: "SUPERVISIÓN Y CONSTRUCCIÓN DE OBRA",
    imageUrl:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=2200&q=85",
    imageAlt: "Construcción de puente y grúas de ingeniería civil",
  },
];

const INSTITUTIONAL_CLIENTS: string[] = [
  "SEDAPAL",
  "MTC",
  "ENERSUR",
  "PROTRANSPORTE",
  "CORPAC",
];

const SECTORS_LIST: SectorCardItem[] = [
  {
    id: "carreteras",
    number: "01",
    title: "Carreteras y Autopistas",
    description:
      "Diseño geométrico, geotecnia y supervisión de corredores viales nacionales en costa, sierra y selva.",
    emblematicWork: "Carretera Puerto Bermúdez",
    quoterCategory: "Carreteras / Puentes",
    imageUrl:
      "https://images.unsplash.com/photo-1465447142348-e9952c393450?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Autopista e intercambio vial de ingeniería civil",
    iconKey: "roads",
  },
  {
    id: "puentes",
    number: "02",
    title: "Puentes",
    description:
      "Estructuras de gran luz, viaductos urbanos, cimentaciones profundas y reforzamiento sísmico.",
    emblematicWork: "Puentes y Viaductos Red Vial Nacional",
    quoterCategory: "Carreteras / Puentes",
    imageUrl:
      "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Puente atirantado moderno",
    iconKey: "bridges",
  },
  {
    id: "ferrocarriles",
    number: "03",
    title: "Ferrocarriles y Metro",
    description:
      "Ingeniería de vías férreas, sistemas electromecánicos y supervisión de transporte masivo.",
    emblematicWork: "Línea 1 y 2 del Metro de Lima",
    quoterCategory: "Ferrocarriles / Transporte",
    imageUrl:
      "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Infraestructura ferroviaria y metro",
    iconKey: "rail",
  },
  {
    id: "tuneles",
    number: "04",
    title: "Túneles",
    description:
      "Excavación subterránea, sostenimiento de macizos rocosos y auscultación geotécnica de precisión.",
    emblematicWork: "Túnel Chancay",
    quoterCategory: "Túneles / Puertos",
    imageUrl:
      "https://images.unsplash.com/photo-1519817914152-22d216bb9170?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Túnel vial de ingeniería subterránea",
    iconKey: "tunnels",
  },
  {
    id: "puertos",
    number: "05",
    title: "Puertos",
    description:
      "Ingeniería marítima, diseño de muelles multipropósito, rompeolas y batimetría costera.",
    emblematicWork: "Muelle Sur Callao",
    quoterCategory: "Túneles / Puertos",
    imageUrl:
      "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Terminal portuario y grúas marítimas",
    iconKey: "ports",
  },
  {
    id: "aeropuertos",
    number: "06",
    title: "Aeropuertos",
    description:
      "Rehabilitación de pistas, plataformas y terminales bajo estándares internacionales OACI.",
    emblematicWork: "Infraestructura Aeroportuaria CORPAC",
    quoterCategory: "Costos y Supervisión",
    imageUrl:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Pista e infraestructura aeroportuaria",
    iconKey: "airports",
  },
  {
    id: "hidrologia",
    number: "07",
    title: "Hidrología e Hidráulica",
    description:
      "Redes matrices de agua potable, saneamiento mayor, presas y defensas ribereñas.",
    emblematicWork: "Esquemas Integrales SEDAPAL",
    quoterCategory: "Agua y Saneamiento",
    imageUrl:
      "https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Presa hidráulica y obras de ingeniería hídrica",
    iconKey: "hydrology",
  },
  {
    id: "medio-ambiente",
    number: "08",
    title: "Medio Ambiente",
    description:
      "Estudios de Impacto Ambiental (EIA), gestión socioambiental y viabilidad sostenible de obras.",
    emblematicWork: "Certificación Ambiental en Energía y Transporte",
    quoterCategory: "Costos y Supervisión",
    imageUrl:
      "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Gestión ambiental y sostenibilidad en proyectos",
    iconKey: "environment",
  },
  {
    id: "costos",
    number: "09",
    title: "Costos, Presupuestos y Supervisión",
    description:
      "Expedientes técnicos, ingeniería de valor, bases de licitación y control de calidad en obra.",
    emblematicWork: "Licitaciones Públicas y Concesiones APP",
    quoterCategory: "Costos y Supervisión",
    imageUrl:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Planos de ingeniería, costos y supervisión técnica",
    iconKey: "costs",
  },
  {
    id: "transporte-urbano",
    number: "10",
    title: "Transporte Urbano",
    description:
      "Corredores segregados de buses, semaforización inteligente y planificación de movilidad.",
    emblematicWork: "Corredores Segregados PROTRANSPORTE",
    quoterCategory: "Ferrocarriles / Transporte",
    imageUrl:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Corredor de transporte urbano moderno",
    iconKey: "urban",
  },
];

const QUOTER_WORK_OPTIONS: {
  label: string;
  desc: string;
  iconKey: "roads" | "rail" | "water" | "tunnel" | "costs";
}[] = [
  {
    label: "Carreteras / Puentes",
    desc: "Vías, viaductos y estudios geotécnicos",
    iconKey: "roads",
  },
  {
    label: "Ferrocarriles / Transporte",
    desc: "Sistemas ferroviarios, metro y movilidad",
    iconKey: "rail",
  },
  {
    label: "Agua y Saneamiento",
    desc: "Hidráulica, redes matrices y presas",
    iconKey: "water",
  },
  {
    label: "Túneles / Puertos",
    desc: "Obras subterráneas y terminales marítimos",
    iconKey: "tunnel",
  },
  {
    label: "Costos y Supervisión",
    desc: "Presupuestos, licitaciones y control de obra",
    iconKey: "costs",
  },
];

const QUOTER_STAGE_OPTIONS: {
  stepBadge: string;
  title: string;
  subtitle: string;
}[] = [
  {
    stepBadge: "ETAPA 01",
    title: "1. Idea o Perfil Inicial",
    subtitle: "Estudios de preinversión, factibilidad y viabilidad técnica.",
  },
  {
    stepBadge: "ETAPA 02",
    title: "2. Diseño y Expediente Técnico",
    subtitle: "Ingeniería de detalle, planos, metrados y presupuesto base.",
  },
  {
    stepBadge: "ETAPA 03",
    title: "3. Supervisión de Obra en Marcha",
    subtitle: "Control de calidad, plazos, seguridad y gestión contractual.",
  },
];

function AnimatedStat({
  startFrom = 0,
  end,
  prefix = "",
  suffix = "",
  label,
  detail,
  duration = 1500,
}: AnimatedStatProps) {
  const [value, setValue] = useState<number>(startFrom);
  const [hasTriggered, setHasTriggered] = useState<boolean>(false);
  const boxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = boxRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        entries.forEach((entry: IntersectionObserverEntry) => {
          if (entry.isIntersecting && !hasTriggered) {
            setHasTriggered(true);
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
    };
  }, [hasTriggered]);

  useEffect(() => {
    if (!hasTriggered) return;

    let frameId: number;
    let startTime: number | null = null;

    const animate = (timestamp: number): void => {
      if (startTime === null) {
        startTime = timestamp;
      }
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      const nextVal = Math.round(startFrom + (end - startFrom) * eased);
      setValue(nextVal);

      if (progress < 1) {
        frameId = window.requestAnimationFrame(animate);
      } else {
        setValue(end);
      }
    };

    frameId = window.requestAnimationFrame(animate);
    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [hasTriggered, startFrom, end, duration]);

  return (
    <div
      ref={boxRef}
      className="bg-white rounded-2xl border border-[#E4E4E7] p-7 sm:p-9 shadow-sm hover:shadow-lg hover:border-[#F59E0B] transition-all duration-300"
    >
      <p className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#18181B] tabular-nums">
        <span className="text-[#F59E0B]">{prefix}</span>
        {value}
        <span className="text-[#F59E0B]">{suffix}</span>
      </p>
      <h3 className="mt-3 text-lg sm:text-xl font-bold text-[#18181B]">
        {label}
      </h3>
      <p className="mt-1 text-base text-zinc-600">{detail}</p>
    </div>
  );
}

export function EngineeringPage() {
  // Custom Engineering Cursor State (Desktop only)
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number }>({
    x: -100,
    y: -100,
  });
  const [cursorVisible, setCursorVisible] = useState<boolean>(false);
  const [cursorInteractive, setCursorInteractive] = useState<boolean>(false);

  // Hero Slider (4s) & Subtle Mouse Zoom/Pan
  const [heroSlideIndex, setHeroSlideIndex] = useState<number>(0);
  const [heroMouseOffset, setHeroMouseOffset] = useState<{
    x: number;
    y: number;
    hovered: boolean;
  }>({ x: 0, y: 0, hovered: false });

  // Visual Quoter (3 Steps)
  const [quoterStep, setQuoterStep] = useState<number>(1);
  const [selectedWorkType, setSelectedWorkType] = useState<string>(
    "Carreteras / Puentes"
  );
  const [selectedStage, setSelectedStage] = useState<string>(
    "2. Diseño y Expediente Técnico"
  );
  const [clientNameOrCompany, setClientNameOrCompany] = useState<string>("");
  const [showSendPanel, setShowSendPanel] = useState<boolean>(false);
  const [copiedSuccess, setCopiedSuccess] = useState<boolean>(false);

  // Global custom cursor listener on desktop
  useEffect(() => {
    const handlePointerMove = (e: MouseEvent): void => {
      setCursorPos({ x: e.clientX, y: e.clientY });
      if (!cursorVisible) setCursorVisible(true);

      const target = e.target as HTMLElement | null;
      if (target) {
        const clickable = target.closest(
          "button, a, input, [role='button'], [data-interactive='true']"
        );
        setCursorInteractive(Boolean(clickable));
      }
    };

    const handlePointerLeave = (): void => {
      setCursorVisible(false);
    };

    window.addEventListener("mousemove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);
    return () => {
      window.removeEventListener("mousemove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, [cursorVisible]);

  // Hero automatic image rotation every 4 seconds
  useEffect(() => {
    const interval = window.setInterval(() => {
      setHeroSlideIndex((prev: number) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => {
      window.clearInterval(interval);
    };
  }, []);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>): void => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    setHeroMouseOffset({
      x: -normX * 22,
      y: -normY * 16,
      hovered: true,
    });
  };

  const handleHeroMouseLeave = (): void => {
    setHeroMouseOffset({ x: 0, y: 0, hovered: false });
  };

  const scrollToSection = (id: string): void => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSelectSectorToQuote = (quoterCategory: string): void => {
    setSelectedWorkType(quoterCategory);
    setQuoterStep(2);
    setShowSendPanel(false);
    scrollToSection("cotizador");
  };

  const buildFormattedQuoteRequest = (): string => {
    const client = clientNameOrCompany.trim() || "Cliente / Empresa interesada";
    return [
      "SOLICITUD DE COTIZACIÓN DE INGENIERÍA — GEOCONSULT S.A.",
      "--------------------------------------------------------",
      `• Obra o Estudio Requerido: ${selectedWorkType}`,
      `• Etapa del Proyecto: ${selectedStage}`,
      `• Nombre / Empresa: ${client}`,
      "--------------------------------------------------------",
      "Estimados Ingenieros de Geoconsult S.A., solicitamos coordinar una reunión técnica para evaluar el alcance y propuesta económica de este proyecto.",
    ].join("\n");
  };

  const buildGmailWebUrl = (): string => {
    const subject = `Solicitud de Cotización - ${selectedWorkType} (${
      clientNameOrCompany.trim() || "Nuevo Proyecto"
    })`;
    const body = buildFormattedQuoteRequest();
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      OFFICIAL_EMAIL
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const buildMailtoUrl = (): string => {
    const subject = `Solicitud de Cotización - ${selectedWorkType}`;
    const body = buildFormattedQuoteRequest();
    return `mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyRequest = async (): Promise<void> => {
    const text = buildFormattedQuoteRequest();
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSuccess(true);
      window.setTimeout(() => setCopiedSuccess(false), 3000);
    } catch {
      const el = document.createElement("textarea");
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopiedSuccess(true);
      window.setTimeout(() => setCopiedSuccess(false), 3000);
    }
  };

  const renderSectorIcon = (iconKey: SectorCardItem["iconKey"]) => {
    const cls = "w-5 h-5 text-[#18181B]";
    switch (iconKey) {
      case "roads":
        return <Navigation className={cls} />;
      case "rail":
        return <Train className={cls} />;
      case "tunnels":
        return <Layers className={cls} />;
      case "ports":
        return <Anchor className={cls} />;
      case "airports":
        return <Plane className={cls} />;
      case "bridges":
        return <Compass className={cls} />;
      case "hydrology":
        return <Waves className={cls} />;
      case "environment":
        return <Leaf className={cls} />;
      case "costs":
        return <Calculator className={cls} />;
      case "urban":
        return <Radio className={cls} />;
    }
  };

  const renderQuoterOptionIcon = (
    iconKey: "roads" | "rail" | "water" | "tunnel" | "costs",
    active: boolean
  ) => {
    const cls = active ? "w-6 h-6 text-[#18181B]" : "w-6 h-6 text-[#F59E0B]";
    switch (iconKey) {
      case "roads":
        return <Navigation className={cls} />;
      case "rail":
        return <Train className={cls} />;
      case "water":
        return <Waves className={cls} />;
      case "tunnel":
        return <Anchor className={cls} />;
      case "costs":
        return <FileSpreadsheet className={cls} />;
    }
  };

  const activeSlide: HeroSlide = HERO_SLIDES[heroSlideIndex];

  return (
    <div className="min-h-screen bg-white text-[#18181B] font-sans antialiased selection:bg-[#F59E0B] selection:text-[#18181B]">
      {/* Animaciones CSS internas para Plano Estructural SVG en Vivo y Marquesina */}
      <style>{`
        @keyframes blueprintDraw {
          0% {
            stroke-dashoffset: 1200;
          }
          55%, 100% {
            stroke-dashoffset: 0;
          }
        }
        @keyframes blueprintCables {
          0%, 25% {
            stroke-dashoffset: 420;
            opacity: 0.25;
          }
          65%, 100% {
            stroke-dashoffset: 0;
            opacity: 0.9;
          }
        }
        @keyframes calloutAssemble {
          0%, 35% {
            opacity: 0;
            transform: translateY(10px);
          }
          55%, 95% {
            opacity: 1;
            transform: translateY(0px);
          }
          100% {
            opacity: 0;
            transform: translateY(10px);
          }
        }
        .animate-bridge-beam {
          stroke-dasharray: 1200;
          animation: blueprintDraw 7s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }
        .animate-bridge-cable {
          stroke-dasharray: 420;
          animation: blueprintCables 7s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }
        .animate-callout-1 {
          animation: calloutAssemble 7s ease-in-out infinite;
        }
        .animate-callout-2 {
          animation: calloutAssemble 7s ease-in-out 0.35s infinite;
        }
        .animate-callout-3 {
          animation: calloutAssemble 7s ease-in-out 0.7s infinite;
        }
        @keyframes clientMarquee {
          0% {
            transform: translate3d(0%, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .animate-client-marquee {
          display: flex;
          width: max-content;
          animation: clientMarquee 26s linear infinite;
        }
        .animate-client-marquee:hover {
          animation-play-state: paused;
        }
        @keyframes panelReveal {
          0% {
            opacity: 0;
            transform: translateY(12px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-panel-reveal {
          animation: panelReveal 0.45s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
      `}</style>

      {/* CURSOR PERSONALIZADO DE INGENIERÍA / CONSTRUCCIÓN (SOLO ESCRITORIO) */}
      {cursorVisible && (
        <div
          aria-hidden="true"
          className="hidden lg:flex pointer-events-none fixed top-0 left-0 z-[9999] items-center justify-center transition-transform duration-75 ease-out"
          style={{
            transform: `translate3d(${cursorPos.x - 18}px, ${
              cursorPos.y - 18
            }px, 0)`,
          }}
        >
          <div
            className={`h-9 w-9 rounded-full flex items-center justify-center transition-all duration-200 ${
              cursorInteractive
                ? "scale-125 bg-[#F59E0B] text-[#18181B] shadow-[0_0_24px_rgba(245,158,11,0.85)] ring-4 ring-amber-300/60"
                : "bg-[#18181B]/90 text-[#F59E0B] border border-[#F59E0B]/70 shadow-md"
            }`}
          >
            {cursorInteractive ? (
              <HardHat className="w-4 h-4 stroke-[2.5]" />
            ) : (
              <Crosshair className="w-4 h-4" />
            )}
          </div>
        </div>
      )}

      {/* BARRA SUPERIOR BLANCA PURA (HEADER) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
          <a
            href="#inicio"
            onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
              e.preventDefault();
              scrollToSection("inicio");
            }}
            className="flex items-center gap-3 group"
          >
            <div className="h-11 w-11 rounded-xl bg-[#18181B] flex items-center justify-center text-[#F59E0B] shadow-sm">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <span className="font-extrabold text-[#18181B] text-lg sm:text-xl tracking-tight leading-none block">
                GEOCONSULT <span className="text-[#F59E0B]">S.A.</span>
              </span>
              <span className="text-xs font-semibold text-zinc-500 mt-1 block">
                Ingenieros Consultores · San Isidro
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-bold text-zinc-700">
            <button
              type="button"
              onClick={() => scrollToSection("trayectoria")}
              className="hover:text-[#18181B] transition-colors cursor-pointer"
            >
              Trayectoria
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("sectores")}
              className="hover:text-[#18181B] transition-colors cursor-pointer"
            >
              10 Sectores
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("cotizador")}
              className="hover:text-[#18181B] transition-colors cursor-pointer"
            >
              Cotizador Visual
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("ubicacion")}
              className="hover:text-[#18181B] transition-colors cursor-pointer"
            >
              San Isidro
            </button>
          </nav>

          <button
            type="button"
            onClick={() => scrollToSection("cotizador")}
            className="inline-flex items-center gap-2 bg-[#F59E0B] hover:bg-amber-400 text-[#18181B] px-5 py-2.5 rounded-xl text-sm font-extrabold shadow-sm transition-all cursor-pointer"
          >
            <span>Cotizar Proyecto</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* 1. PORTADA (HERO) REDISEÑADA — TEXTO CENTRADO, FOTOS REALES Y PLANO DE PUENTE ANIMADO */}
      <section
        id="inicio"
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
        className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#18181B] border-b border-[#3F3F46]"
      >
        {/* 4 Fotografías Reales de Mega-Obras cambiando cada 4s con Zoom/Pan al Mouse */}
        <div
          className="absolute inset-0 transition-transform duration-300 ease-out"
          style={{
            transform: heroMouseOffset.hovered
              ? `scale(1.07) translate3d(${heroMouseOffset.x}px, ${heroMouseOffset.y}px, 0)`
              : "scale(1.01) translate3d(0px, 0px, 0)",
          }}
        >
          {HERO_SLIDES.map((slide: HeroSlide, index: number) => (
            <img
              key={slide.id}
              src={slide.imageUrl}
              alt={slide.imageAlt}
              className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${
                index === heroSlideIndex ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>

        {/* Capa oscura equilibrada (bg-zinc-950/65) */}
        <div className="absolute inset-0 bg-zinc-950/65" />

        {/* ANIMACIÓN CREATIVA: "ESTRUCTURA CONSTRUYÉNDOSE EN VIVO" (PUENTE ATIRANTADO SVG + COTAS) */}
        <div
          className="absolute inset-0 pointer-events-none z-10 overflow-hidden"
          aria-hidden="true"
        >
          <svg
            className="w-full h-full opacity-80"
            viewBox="0 0 1200 650"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
          >
            {/* Línea de cota superior (+120m) */}
            <line
              x1="210"
              y1="95"
              x2="990"
              y2="95"
              stroke="#F59E0B"
              strokeWidth="1.2"
              strokeDasharray="6 6"
            />
            <line x1="210" y1="84" x2="210" y2="106" stroke="#F59E0B" strokeWidth="1.5" />
            <line x1="990" y1="84" x2="990" y2="106" stroke="#F59E0B" strokeWidth="1.5" />

            {/* Pilona Izquierda del Puente Atirantado */}
            <path
              d="M195 560 L210 130 L225 560"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              className="animate-bridge-beam"
            />
            <line
              x1="185"
              y1="560"
              x2="235"
              y2="560"
              stroke="#F59E0B"
              strokeWidth="3"
            />

            {/* Pilona Derecha del Puente Atirantado */}
            <path
              d="M975 560 L990 130 L1005 560"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              className="animate-bridge-beam"
            />
            <line
              x1="965"
              y1="560"
              x2="1015"
              y2="560"
              stroke="#F59E0B"
              strokeWidth="3"
            />

            {/* Tablero Principal y Vigas Estructurales Horizontales */}
            <line
              x1="40"
              y1="470"
              x2="1160"
              y2="470"
              stroke="#F59E0B"
              strokeWidth="2.2"
              className="animate-bridge-beam"
            />
            <line
              x1="40"
              y1="484"
              x2="1160"
              y2="484"
              stroke="#FFFFFF"
              strokeOpacity="0.6"
              strokeWidth="1.2"
              className="animate-bridge-beam"
            />

            {/* Tirantes Izquierdos (Cables en abanico) */}
            <line x1="210" y1="150" x2="90" y2="470" stroke="#F59E0B" strokeWidth="1.2" className="animate-bridge-cable" />
            <line x1="210" y1="175" x2="145" y2="470" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1" className="animate-bridge-cable" />
            <line x1="210" y1="150" x2="290" y2="470" stroke="#F59E0B" strokeWidth="1.2" className="animate-bridge-cable" />
            <line x1="210" y1="175" x2="365" y2="470" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1" className="animate-bridge-cable" />
            <line x1="210" y1="200" x2="440" y2="470" stroke="#F59E0B" strokeWidth="1.1" className="animate-bridge-cable" />

            {/* Tirantes Derechos (Cables en abanico) */}
            <line x1="990" y1="150" x2="1110" y2="470" stroke="#F59E0B" strokeWidth="1.2" className="animate-bridge-cable" />
            <line x1="990" y1="175" x2="1055" y2="470" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1" className="animate-bridge-cable" />
            <line x1="990" y1="150" x2="910" y2="470" stroke="#F59E0B" strokeWidth="1.2" className="animate-bridge-cable" />
            <line x1="990" y1="175" x2="835" y2="470" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1" className="animate-bridge-cable" />
            <line x1="990" y1="200" x2="760" y2="470" stroke="#F59E0B" strokeWidth="1.1" className="animate-bridge-cable" />
          </svg>

          {/* Cotas de Medición Flotantes */}
          <div className="animate-callout-1 hidden md:flex items-center gap-2 absolute top-20 left-1/2 -translate-x-1/2 bg-[#18181B]/90 border border-[#F59E0B]/60 px-3.5 py-1 rounded text-xs font-mono font-bold text-[#F59E0B]">
            <span>LUZ CENTRAL +120m</span>
          </div>

          <div className="animate-callout-2 hidden lg:flex items-center gap-2 absolute bottom-36 left-12 bg-[#18181B]/90 border border-white/25 px-3.5 py-1.5 rounded text-xs font-mono font-bold text-white">
            <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
            <span>NIVEL 01 · TABLERO VIAL</span>
          </div>

          <div className="animate-callout-3 hidden lg:flex items-center gap-2 absolute bottom-20 right-12 bg-[#18181B]/90 border border-[#F59E0B]/60 px-3.5 py-1.5 rounded text-xs font-mono font-bold text-[#F59E0B]">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>CIMENTACIÓN OK</span>
          </div>
        </div>

        {/* COMPOSICIÓN CENTRADA (text-center mx-auto max-w-3xl) */}
        <div className="relative z-20 max-w-3xl mx-auto px-5 sm:px-8 py-16 text-center">
          <div className="inline-flex items-center gap-2.5 bg-[#18181B]/85 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase text-[#F59E0B] mb-7">
            <HardHat className="w-4 h-4" />
            <span>Geoconsult S.A. · {activeSlide.tag}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-extrabold tracking-tight text-white leading-[1.08] drop-shadow-lg">
            Ingeniería que construye el futuro del Perú desde 1992
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-zinc-200 font-medium leading-relaxed max-w-2xl mx-auto">
            Consultoría, estudios definitivos y supervisión de mega-obras en 10
            sectores estratégicos.
          </p>

          {/* Dos botones centrados lado a lado */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => scrollToSection("cotizador")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#F59E0B] hover:bg-amber-400 text-[#18181B] px-8 py-4 rounded-xl text-base font-extrabold shadow-xl transition-all cursor-pointer"
            >
              <span>Cotizar Proyecto</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("sectores")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-transparent hover:bg-white/10 text-white border-2 border-white px-8 py-4 rounded-xl text-base font-extrabold transition-all cursor-pointer"
            >
              <span>Ver 10 Sectores</span>
            </button>
          </div>

          {/* Indicadores centrados del carrusel */}
          <div className="mt-12 flex items-center justify-center gap-3">
            {HERO_SLIDES.map((s: HeroSlide, idx: number) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setHeroSlideIndex(idx)}
                aria-label={`Ver escena ${idx + 1}: ${s.tag}`}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === heroSlideIndex
                    ? "w-10 bg-[#F59E0B]"
                    : "w-2.5 bg-white/45 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. SECCIÓN 1 — CONTADORES ANIMADOS Y CLIENTES INSTITUCIONALES */}
      <section
        id="trayectoria"
        className="py-16 lg:py-24 bg-[#F4F4F5] border-b border-[#E4E4E7]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <AnimatedStat
              startFrom={1945}
              end={1992}
              label="Fundación"
              detail="Trayectoria ininterrumpida en ingeniería de consulta."
              duration={1500}
            />

            <AnimatedStat
              startFrom={0}
              end={30}
              prefix="+"
              label="Años de experiencia"
              detail="Respaldo técnico en proyectos públicos y privados."
              duration={1400}
            />

            <AnimatedStat
              startFrom={0}
              end={10}
              label="Sectores de ingeniería"
              detail="Especialización integral en infraestructura mayor."
              duration={1200}
            />
          </div>

          {/* Cinta Continua de Clientes Institucionales Reales */}
          <div className="mt-14 bg-white rounded-2xl border border-[#E4E4E7] py-6 overflow-hidden shadow-sm">
            <p className="text-center text-xs font-extrabold uppercase tracking-[0.2em] text-zinc-500 mb-4">
              Clientes institucionales y corporativos que confían en Geoconsult S.A.
            </p>
            <div className="animate-client-marquee items-center">
              {[0, 1].map((loop: number) => (
                <div key={loop} className="flex items-center shrink-0">
                  {INSTITUTIONAL_CLIENTS.map((client: string) => (
                    <div key={`${loop}-${client}`} className="flex items-center">
                      <span className="px-8 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#18181B]">
                        {client}
                      </span>
                      <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. SECCIÓN 2 — VITRINA VISUAL DE LOS 10 SECTORES */}
      <section
        id="sectores"
        className="py-20 lg:py-28 bg-white border-b border-[#E4E4E7]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <span className="inline-flex items-center gap-2 bg-[#18181B] text-[#F59E0B] px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider">
                Especialidades de Ingeniería
              </span>
              <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#18181B]">
                10 Sectores de Infraestructura
              </h2>
            </div>
            <p className="text-base sm:text-lg text-zinc-600 max-w-md">
              Obras emblemáticas ejecutadas en todo el Perú con rigor técnico y
              certificación internacional.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SECTORS_LIST.map((sector: SectorCardItem) => (
              <article
                key={sector.id}
                className="group bg-white rounded-3xl border border-[#E4E4E7] overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1.5 hover:border-[#F59E0B] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 w-full overflow-hidden bg-zinc-200">
                    <img
                      src={sector.imageUrl}
                      alt={sector.imageAlt}
                      className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />

                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="h-11 w-11 rounded-xl bg-[#F59E0B] flex items-center justify-center shadow-md">
                        {renderSectorIcon(sector.iconKey)}
                      </span>
                      <span className="bg-white/95 text-[#18181B] px-3 py-1 rounded-full text-xs font-extrabold">
                        Sector {sector.number}
                      </span>
                    </div>

                    <div className="absolute bottom-3.5 left-4 right-4">
                      <span className="inline-block bg-[#18181B]/95 text-[#F59E0B] px-3 py-1 rounded-lg text-xs font-bold border border-white/10">
                        Obra: {sector.emblematicWork}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7">
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#18181B] tracking-tight">
                      {sector.title}
                    </h3>
                    <p className="mt-2.5 text-base text-zinc-600 leading-relaxed line-clamp-2">
                      {sector.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      handleSelectSectorToQuote(sector.quoterCategory)
                    }
                    className="w-full inline-flex items-center justify-between px-4 py-3 rounded-xl bg-zinc-100 group-hover:bg-[#18181B] text-[#18181B] group-hover:text-white text-sm font-bold transition-colors cursor-pointer"
                  >
                    <span>Cotizar en este sector</span>
                    <ArrowRight className="w-4 h-4 text-[#F59E0B]" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SECCIÓN 3 — COTIZADOR VISUAL DE PROYECTOS DE INGENIERÍA (GRIS OSCURO ANTRACITA) */}
      <section
        id="cotizador"
        className="py-20 lg:py-28 bg-[#18181B] text-white border-b border-[#3F3F46]"
      >
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 bg-[#27272A] text-[#F59E0B] border border-[#3F3F46] px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Asistente de Cotización
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Cotizador Visual de Proyectos de Ingeniería
            </h2>
            <p className="mt-3 text-base sm:text-lg text-zinc-300">
              Configura tu requerimiento en 3 pasos claros y envíalo al instante
              a nuestro equipo en San Isidro.
            </p>
          </div>

          <div className="mt-12 bg-[#27272A] rounded-3xl border border-[#3F3F46] shadow-2xl p-6 sm:p-10 lg:p-12">
            {/* Barra de progreso visual */}
            <div className="mb-10">
              <div className="flex items-center justify-between text-sm font-extrabold text-white mb-3">
                <span className="text-[#F59E0B]">Paso {quoterStep} de 3</span>
                <span className="text-zinc-400">
                  {quoterStep === 1 && "Tipo de Obra o Estudio"}
                  {quoterStep === 2 && "Etapa del Proyecto"}
                  {quoterStep === 3 && "Envío Directo"}
                </span>
              </div>
              <div className="w-full h-2.5 bg-[#18181B] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#F59E0B] transition-all duration-500 rounded-full"
                  style={{ width: `${(quoterStep / 3) * 100}%` }}
                />
              </div>
            </div>

            {/* PASO 1: ¿QUÉ OBRA O ESTUDIO NECESITAS? */}
            {quoterStep === 1 && (
              <div className="animate-panel-reveal">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  1. ¿Qué obra o estudio necesitas?
                </h3>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {QUOTER_WORK_OPTIONS.map((opt) => {
                    const active = selectedWorkType === opt.label;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setSelectedWorkType(opt.label)}
                        className={`p-5 rounded-2xl border-2 text-left flex items-start gap-4 transition-all cursor-pointer ${
                          active
                            ? "border-[#F59E0B] bg-[#18181B] text-white shadow-lg"
                            : "border-[#3F3F46] bg-[#18181B]/60 hover:border-[#F59E0B]/70 text-zinc-200"
                        }`}
                      >
                        <div
                          className={`h-12 w-12 rounded-xl flex items-center justify-center shrink-0 ${
                            active ? "bg-[#F59E0B]" : "bg-[#27272A]"
                          }`}
                        >
                          {renderQuoterOptionIcon(opt.iconKey, active)}
                        </div>
                        <div className="flex-1">
                          <p className="text-lg font-extrabold leading-snug">
                            {opt.label}
                          </p>
                          <p className="mt-1 text-base text-zinc-400">
                            {opt.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-8 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setQuoterStep(2)}
                    className="inline-flex items-center gap-2.5 bg-[#F59E0B] hover:bg-amber-400 text-[#18181B] px-8 py-4 rounded-xl text-base font-extrabold shadow-md transition-all cursor-pointer"
                  >
                    <span>Siguiente Paso</span>
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}

            {/* PASO 2: ¿EN QUÉ ETAPA ESTÁ EL PROYECTO? */}
            {quoterStep === 2 && (
              <div className="animate-panel-reveal">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  2. ¿En qué etapa está el proyecto?
                </h3>
                <p className="mt-1 text-base font-semibold text-[#F59E0B]">
                  Área elegida: {selectedWorkType}
                </p>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                  {QUOTER_STAGE_OPTIONS.map((st) => {
                    const active = selectedStage === st.title;
                    return (
                      <button
                        key={st.title}
                        type="button"
                        onClick={() => setSelectedStage(st.title)}
                        className={`p-6 rounded-2xl border-2 text-left flex flex-col justify-between transition-all cursor-pointer ${
                          active
                            ? "border-[#F59E0B] bg-[#18181B] text-white shadow-xl -translate-y-1"
                            : "border-[#3F3F46] bg-[#18181B]/60 hover:border-[#F59E0B]/70 text-zinc-200"
                        }`}
                      >
                        <div>
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-extrabold ${
                              active
                                ? "bg-[#F59E0B] text-[#18181B]"
                                : "bg-[#27272A] text-zinc-300"
                            }`}
                          >
                            {st.stepBadge}
                          </span>
                          <h4 className="mt-4 text-lg font-extrabold">
                            {st.title}
                          </h4>
                          <p className="mt-2 text-base text-zinc-400 leading-relaxed">
                            {st.subtitle}
                          </p>
                        </div>

                        <div className="mt-5 flex items-center justify-end">
                          <span
                            className={`h-6 w-6 rounded-full flex items-center justify-center ${
                              active
                                ? "bg-[#F59E0B] text-[#18181B]"
                                : "border border-zinc-500"
                            }`}
                          >
                            {active && <Check className="w-4 h-4 stroke-[3]" />}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-8 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setQuoterStep(1)}
                    className="text-base font-bold text-zinc-400 hover:text-white py-2 cursor-pointer"
                  >
                    ← Anterior
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuoterStep(3)}
                    className="inline-flex items-center gap-2.5 bg-[#F59E0B] hover:bg-amber-400 text-[#18181B] px-8 py-4 rounded-xl text-base font-extrabold shadow-md transition-all cursor-pointer"
                  >
                    <span>Continuar al Envío</span>
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}

            {/* PASO 3: ENVÍO DIRECTO QUE SÍ FUNCIONA */}
            {quoterStep === 3 && (
              <div className="animate-panel-reveal">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  3. Completa tus datos para generar tu solicitud
                </h3>

                <div className="mt-6">
                  <label
                    htmlFor="geo-client-name"
                    className="block text-base font-bold text-zinc-200 mb-2"
                  >
                    Nombre / Empresa
                  </label>
                  <input
                    id="geo-client-name"
                    type="text"
                    value={clientNameOrCompany}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setClientNameOrCompany(e.target.value)
                    }
                    placeholder="Ej. Ing. Carlos Mendoza / Constructora Vial S.A.C."
                    className="w-full rounded-2xl bg-[#18181B] border-2 border-[#3F3F46] focus:border-[#F59E0B] focus:outline-none px-5 py-4 text-base sm:text-lg text-white placeholder:text-zinc-500"
                  />
                </div>

                {/* Resumen visual */}
                <div className="mt-6 rounded-2xl bg-[#18181B] border border-[#3F3F46] p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-base">
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-zinc-400 block">
                      Obra o Estudio
                    </span>
                    <strong className="text-white">{selectedWorkType}</strong>
                  </div>
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-zinc-400 block">
                      Etapa del Proyecto
                    </span>
                    <strong className="text-[#F59E0B]">{selectedStage}</strong>
                  </div>
                </div>

                <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowSendPanel(false);
                      setQuoterStep(2);
                    }}
                    className="text-base font-bold text-zinc-400 hover:text-white py-2 text-left cursor-pointer"
                  >
                    ← Cambiar etapa
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowSendPanel(true)}
                    className="inline-flex items-center justify-center gap-3 bg-[#F59E0B] hover:bg-amber-400 text-[#18181B] px-8 py-4 rounded-xl text-base font-extrabold shadow-xl transition-all cursor-pointer"
                  >
                    <ClipboardCheck className="w-5 h-5" />
                    <span>Solicitar Cotización Ahora</span>
                  </button>
                </div>

                {/* Panel Limpio con 3 Botones Garantizados */}
                {showSendPanel && (
                  <div className="animate-panel-reveal mt-8 rounded-2xl bg-[#18181B] border border-[#F59E0B]/50 p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#3F3F46]">
                      <span className="text-base font-extrabold text-white">
                        Tu solicitud está lista para enviarse a {OFFICIAL_EMAIL}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-[#F59E0B]/20 text-[#F59E0B] text-xs font-extrabold">
                        3 Opciones Directas
                      </span>
                    </div>

                    <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* 1. Abrir en Gmail Web */}
                      <a
                        href={buildGmailWebUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2.5 bg-[#F59E0B] hover:bg-amber-400 text-[#18181B] px-5 py-4 rounded-xl text-base font-extrabold shadow-md transition-all text-center"
                      >
                        <ExternalLink className="w-5 h-5 shrink-0" />
                        <span>Abrir en Gmail Web</span>
                      </a>

                      {/* 2. Abrir App de Correo */}
                      <a
                        href={buildMailtoUrl()}
                        className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-zinc-200 text-[#18181B] px-5 py-4 rounded-xl text-base font-extrabold shadow-md transition-all text-center"
                      >
                        <Mail className="w-5 h-5 shrink-0" />
                        <span>Abrir App de Correo</span>
                      </a>

                      {/* 3. Copiar Solicitud Lista */}
                      <button
                        type="button"
                        onClick={handleCopyRequest}
                        className={`inline-flex items-center justify-center gap-2.5 px-5 py-4 rounded-xl text-base font-extrabold border-2 transition-all cursor-pointer ${
                          copiedSuccess
                            ? "bg-emerald-600 border-emerald-600 text-white"
                            : "bg-[#27272A] hover:bg-zinc-700 border-[#3F3F46] text-white"
                        }`}
                      >
                        {copiedSuccess ? (
                          <>
                            <Check className="w-5 h-5 shrink-0" />
                            <span>¡Solicitud Copiada!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-5 h-5 text-[#F59E0B] shrink-0" />
                            <span>Copiar Solicitud Lista</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. SECCIÓN 4 — UBICACIÓN EN SAN ISIDRO + MAPA FUNCIONAL */}
      <section id="ubicacion" className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="bg-white rounded-3xl overflow-hidden border border-[#E4E4E7] shadow-2xl grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between bg-white text-[#18181B]">
              <div>
                <span className="inline-flex items-center gap-2 bg-[#18181B] text-[#F59E0B] px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider">
                  <Building2 className="w-4 h-4" />
                  Sede Principal · San Isidro
                </span>

                <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-[#18181B] tracking-tight">
                  Oficina Central en Lima
                </h2>

                <div className="mt-7 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-6 h-6 text-[#F59E0B] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-zinc-500">
                        Dirección Oficial
                      </p>
                      <p className="mt-1 text-base sm:text-lg font-bold text-[#18181B]">
                        {OFFICE_ADDRESS}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="w-6 h-6 text-[#F59E0B] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-zinc-500">
                        Correo Corporativo
                      </p>
                      <a
                        href={`mailto:${OFFICIAL_EMAIL}`}
                        className="mt-1 inline-block text-base sm:text-lg font-bold text-[#18181B] hover:text-[#F59E0B] transition-colors"
                      >
                        {OFFICIAL_EMAIL}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <ShieldCheck className="w-6 h-6 text-[#F59E0B] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-zinc-500">
                        Consultoría de Ingeniería
                      </p>
                      <p className="mt-1 text-base text-zinc-600">
                        Estudios, expedientes técnicos y supervisión de obras en
                        todo el Perú.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E4E4E7]">
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-[#18181B] hover:bg-[#27272A] text-white px-6 py-4 rounded-xl text-base font-extrabold transition-colors"
                >
                  <MapPin className="w-5 h-5 text-[#F59E0B]" />
                  <span>Abrir en Google Maps</span>
                  <ArrowUpRight className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Mapa Funcional Google Maps */}
            <div className="lg:col-span-7 min-h-[360px] lg:min-h-[460px] bg-zinc-100 border-t lg:border-t-0 lg:border-l border-[#E4E4E7]">
              <iframe
                title="Ubicación Geoconsult S.A. - Calle Coronel Andrés Reyes 338, Edificio Platinum, San Isidro"
                src={GOOGLE_MAPS_EMBED}
                className="w-full h-full min-h-[360px] lg:min-h-[460px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER EN GRIS OSCURO CON CRÉDITO CUATROWEB */}
      <footer className="bg-[#18181B] text-white py-12 px-5 sm:px-8 border-t border-[#3F3F46]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-[#3F3F46]">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-[#27272A] border border-[#3F3F46] flex items-center justify-center text-[#F59E0B]">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <p className="font-extrabold text-white text-lg">
                  GEOCONSULT S.A. – Ingenieros Consultores
                </p>
                <p className="text-sm text-zinc-400 mt-0.5">{OFFICE_ADDRESS}</p>
              </div>
            </div>

            <div className="text-sm font-semibold text-zinc-300">
              <a
                href={`mailto:${OFFICIAL_EMAIL}`}
                className="hover:text-[#F59E0B] transition-colors"
              >
                {OFFICIAL_EMAIL}
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-400">
            <p>
              © {new Date().getFullYear()} Geoconsult S.A. Todos los derechos
              reservados.
            </p>
            <p>
              Diseñado por{" "}
              <a
                href="https://cuatroweb.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-amber-400 underline"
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
