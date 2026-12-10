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
  marker1: { top: string; left: string; label: string };
  marker2: { top: string; left: string; label: string };
  marker3: { top: string; left: string; label: string };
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
  formatNumber?: boolean;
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
    id: "puentes",
    tag: "PUENTES Y VIADUCTOS DE GRAN LUZ",
    imageUrl:
      "https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=2200&q=85",
    imageAlt: "Puente atirantado moderno en construcción e infraestructura vial",
    marker1: { top: "24%", left: "58%", label: "TENSOR PRINCIPAL · OK" },
    marker2: { top: "54%", left: "72%", label: "SUPERVISIÓN DE OBRA" },
    marker3: { top: "74%", left: "52%", label: "COTA +142.50 m" },
  },
  {
    id: "carreteras",
    tag: "CORREDORES VIALES Y AUTOPISTAS",
    imageUrl:
      "https://images.unsplash.com/photo-1519452575417-564c1401ecc0?auto=format&fit=crop&w=2200&q=85",
    imageAlt: "Carretera y paso a desnivel de ingeniería civil",
    marker1: { top: "28%", left: "66%", label: "TRAMO VIAL · EN EJECUCIÓN" },
    marker2: { top: "60%", left: "54%", label: "ESTUDIO GEOTÉCNICO · OK" },
    marker3: { top: "42%", left: "78%", label: "KM 184+400" },
  },
  {
    id: "metro",
    tag: "FERROCARRILES Y METRO DE LIMA",
    imageUrl:
      "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=2200&q=85",
    imageAlt: "Sistema ferroviario moderno y transporte masivo",
    marker1: { top: "30%", left: "60%", label: "SUPERESTRUCTURA DE VÍA" },
    marker2: { top: "64%", left: "70%", label: "SUPERVISIÓN DE OBRA" },
    marker3: { top: "46%", left: "50%", label: "EJE FERROVIARIO · OK" },
  },
  {
    id: "maquinaria",
    tag: "MEGA-INFRAESTRUCTURA Y TÚNELES",
    imageUrl:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2200&q=85",
    imageAlt: "Grúas y maquinaria pesada en mega-construcción",
    marker1: { top: "22%", left: "64%", label: "IZAJE ESTRUCTURAL · OK" },
    marker2: { top: "56%", left: "75%", label: "ESTUDIO GEOTÉCNICO · OK" },
    marker3: { top: "70%", left: "56%", label: "CONTROL TOPOGRÁFICO" },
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
      "https://images.unsplash.com/photo-1519452575417-564c1401ecc0?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Carreteras y autopistas de alta ingeniería",
    iconKey: "roads",
  },
  {
    id: "ferrocarriles",
    number: "02",
    title: "Ferrocarriles y Metro",
    description:
      "Ingeniería de vías férreas, sistemas electromecánicos y supervisión de transporte masivo.",
    emblematicWork: "Línea 1 y 2 del Metro de Lima",
    quoterCategory: "Ferrocarriles / Transporte",
    imageUrl:
      "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Ferrocarriles y Metro de Lima",
    iconKey: "rail",
  },
  {
    id: "tuneles",
    number: "03",
    title: "Túneles",
    description:
      "Excavación subterránea, sostenimiento de macizos rocosos y auscultación geotécnica de precisión.",
    emblematicWork: "Túnel Chancay",
    quoterCategory: "Túneles / Puertos",
    imageUrl:
      "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Construcción y supervisión de túneles",
    iconKey: "tunnels",
  },
  {
    id: "puertos",
    number: "04",
    title: "Puertos",
    description:
      "Ingeniería marítima, diseño de muelles multipropósito, rompeolas y batimetría costera.",
    emblematicWork: "Muelle Sur Callao",
    quoterCategory: "Túneles / Puertos",
    imageUrl:
      "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Terminales portuarios y obras marítimas",
    iconKey: "ports",
  },
  {
    id: "aeropuertos",
    number: "05",
    title: "Aeropuertos",
    description:
      "Rehabilitación de pistas, plataformas y terminales bajo estándares internacionales OACI.",
    emblematicWork: "Infraestructura Aeroportuaria CORPAC",
    quoterCategory: "Costos y Supervisión",
    imageUrl:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Pistas e infraestructura aeroportuaria",
    iconKey: "airports",
  },
  {
    id: "puentes",
    number: "06",
    title: "Puentes",
    description:
      "Estructuras de gran luz, viaductos urbanos, cimentaciones profundas y reforzamiento sísmico.",
    emblematicWork: "Puentes y Viaductos Red Vial Nacional",
    quoterCategory: "Carreteras / Puentes",
    imageUrl:
      "https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Puentes atirantados y estructuras especiales",
    iconKey: "bridges",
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
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Obras hidráulicas y saneamiento",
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
    imageAlt: "Medio ambiente y sostenibilidad en ingeniería",
    iconKey: "environment",
  },
  {
    id: "costos",
    number: "09",
    title: "Costos y Presupuestos",
    description:
      "Expedientes técnicos, ingeniería de valor, bases de licitación y peritajes especializados.",
    emblematicWork: "Licitaciones Públicas y Concesiones APP",
    quoterCategory: "Costos y Supervisión",
    imageUrl:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Planos técnicos, costos y presupuestos de obra",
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
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Transporte urbano y movilidad metropolitana",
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
  formatNumber = false,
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

  const displayVal = formatNumber ? value.toLocaleString("en-US") : String(value);

  return (
    <div
      ref={boxRef}
      className="bg-white rounded-2xl border border-slate-200 p-7 sm:p-9 shadow-sm hover:shadow-lg hover:border-amber-400 transition-all duration-300"
    >
      <p className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#0F294A] tabular-nums">
        <span className="text-[#F59E0B]">{prefix}</span>
        {displayVal}
        <span className="text-[#F59E0B]">{suffix}</span>
      </p>
      <h3 className="mt-3 text-lg sm:text-xl font-bold text-slate-900">
        {label}
      </h3>
      <p className="mt-1 text-base text-slate-600">{detail}</p>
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

  // Hero Slider & Interactive Mouse 3D Zoom/Pan
  const [heroSlideIndex, setHeroSlideIndex] = useState<number>(0);
  const [heroMouseOffset, setHeroMouseOffset] = useState<{
    x: number;
    y: number;
    hovered: boolean;
  }>({ x: 0, y: 0, hovered: false });

  // Interactive Visual Quoter (3 Steps)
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

  // Hero automatic image rotation every 3.5 seconds
  useEffect(() => {
    const interval = window.setInterval(() => {
      setHeroSlideIndex((prev: number) => (prev + 1) % HERO_SLIDES.length);
    }, 3500);
    return () => {
      window.clearInterval(interval);
    };
  }, []);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>): void => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    setHeroMouseOffset({
      x: -normX * 26,
      y: -normY * 20,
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
    const cls = "w-5 h-5 text-[#0F294A]";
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
    const cls = active ? "w-6 h-6 text-[#0F294A]" : "w-6 h-6 text-[#F59E0B]";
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
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-[#F59E0B] selection:text-[#0F294A]">
      {/* Animaciones CSS internas */}
      <style>{`
        .architectural-grid {
          background-size: 48px 48px;
          background-image:
            linear-gradient(to right, rgba(15, 41, 74, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(15, 41, 74, 0.05) 1px, transparent 1px);
        }
        @keyframes drawDimensionLine {
          0% {
            stroke-dashoffset: 280;
          }
          50%, 100% {
            stroke-dashoffset: 0;
          }
        }
        .animate-dimension-line {
          stroke-dasharray: 280;
          animation: drawDimensionLine 3.5s ease-in-out infinite;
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
                ? "scale-125 bg-[#F59E0B] text-[#0F294A] shadow-[0_0_24px_rgba(245,158,11,0.85)] ring-4 ring-amber-300/60"
                : "bg-[#0F294A]/90 text-[#F59E0B] border border-[#F59E0B]/70 shadow-md"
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

      {/* BARRA SUPERIOR LUMINOSA (HEADER) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
          <a
            href="#inicio"
            onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
              e.preventDefault();
              scrollToSection("inicio");
            }}
            className="flex items-center gap-3 group"
          >
            <div className="h-11 w-11 rounded-xl bg-[#0F294A] flex items-center justify-center text-[#F59E0B] shadow-sm">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <span className="font-extrabold text-[#0F294A] text-lg sm:text-xl tracking-tight leading-none block">
                GEOCONSULT <span className="text-[#F59E0B]">S.A.</span>
              </span>
              <span className="text-xs font-semibold text-slate-500 mt-1 block">
                Ingenieros Consultores · San Isidro
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-bold text-slate-700">
            <button
              type="button"
              onClick={() => scrollToSection("trayectoria")}
              className="hover:text-[#0F294A] transition-colors cursor-pointer"
            >
              Trayectoria
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("sectores")}
              className="hover:text-[#0F294A] transition-colors cursor-pointer"
            >
              10 Sectores
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("cotizador")}
              className="hover:text-[#0F294A] transition-colors cursor-pointer"
            >
              Cotizador Visual
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("ubicacion")}
              className="hover:text-[#0F294A] transition-colors cursor-pointer"
            >
              San Isidro
            </button>
          </nav>

          <button
            type="button"
            onClick={() => scrollToSection("cotizador")}
            className="inline-flex items-center gap-2 bg-[#F59E0B] hover:bg-[#EAB308] text-[#0F294A] px-5 py-2.5 rounded-xl text-sm font-extrabold shadow-sm transition-all cursor-pointer"
          >
            <span>Cotizar Proyecto</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* 1. PORTADA (HERO) LUMINOSA, INTERACTIVA Y EN MOVIMIENTO CONTINUO */}
      <section
        id="inicio"
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
        className="relative min-h-[90vh] flex items-center overflow-hidden bg-slate-100 border-b border-slate-200"
      >
        {/* 4 Fotografías Luminosas de Mega-Construcción con Zoom 3D Interactivo al Mouse */}
        <div
          className="absolute inset-0 transition-transform duration-300 ease-out"
          style={{
            transform: heroMouseOffset.hovered
              ? `scale(1.08) translate3d(${heroMouseOffset.x}px, ${heroMouseOffset.y}px, 0)`
              : "scale(1.02) translate3d(0px, 0px, 0)",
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

        {/* Degradado Lateral Limpio para Lectura Nítida */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/15 lg:to-transparent" />
        <div className="absolute inset-0 architectural-grid pointer-events-none" />

        {/* CAPAS ANIMADAS "EN CONSTRUCCIÓN" (PLANOS CAD, COTAS Y MARCADORES TOPOGRÁFICOS) */}
        <div
          className="hidden md:block absolute inset-0 pointer-events-none z-10"
          aria-hidden="true"
        >
          {/* Líneas de Cota CAD dibujándose solas */}
          <svg
            className="absolute right-8 top-12 w-[48%] h-[78%] opacity-85"
            viewBox="0 0 500 420"
            fill="none"
          >
            <path
              d="M60 70 H420 V340"
              stroke="#F59E0B"
              strokeWidth="2"
              className="animate-dimension-line"
            />
            <path
              d="M110 310 L390 120"
              stroke="#0F294A"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <circle cx="60" cy="70" r="5" fill="#F59E0B" />
            <circle cx="420" cy="70" r="5" fill="#0F294A" />
            <circle cx="420" cy="340" r="5" fill="#F59E0B" />
          </svg>

          {/* Marcador Topográfico 1 */}
          <div
            className="absolute transition-all duration-1000 flex items-center gap-2.5"
            style={{
              top: activeSlide.marker1.top,
              left: activeSlide.marker1.left,
            }}
          >
            <span className="relative flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F59E0B] opacity-75" />
              <span className="relative inline-flex rounded-full h-4 w-4 bg-[#F59E0B] border-2 border-[#0F294A]" />
            </span>
            <span className="bg-[#0F294A]/95 text-white px-3 py-1.5 rounded-lg text-xs font-extrabold tracking-wider shadow-lg border border-amber-400/50">
              {activeSlide.marker1.label}
            </span>
          </div>

          {/* Marcador Topográfico 2 */}
          <div
            className="absolute transition-all duration-1000 flex items-center gap-2.5"
            style={{
              top: activeSlide.marker2.top,
              left: activeSlide.marker2.left,
            }}
          >
            <span className="relative flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F59E0B] opacity-75" />
              <span className="relative inline-flex rounded-full h-4 w-4 bg-[#F59E0B] border-2 border-[#0F294A]" />
            </span>
            <span className="bg-white/95 text-[#0F294A] px-3 py-1.5 rounded-lg text-xs font-extrabold tracking-wider shadow-lg border border-[#0F294A]/20">
              {activeSlide.marker2.label}
            </span>
          </div>

          {/* Marcador Topográfico 3 */}
          <div
            className="absolute transition-all duration-1000 flex items-center gap-2"
            style={{
              top: activeSlide.marker3.top,
              left: activeSlide.marker3.left,
            }}
          >
            <span className="h-2.5 w-2.5 rotate-45 bg-[#F59E0B] border border-[#0F294A]" />
            <span className="bg-[#F59E0B] text-[#0F294A] px-2.5 py-1 rounded text-xs font-extrabold shadow-md">
              {activeSlide.marker3.label}
            </span>
          </div>
        </div>

        {/* CONTENIDO EDITORIAL DE PORTADA */}
        <div className="relative z-20 max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-24 w-full">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 bg-[#0F294A] text-white px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase shadow-sm mb-6">
              <HardHat className="w-4 h-4 text-[#F59E0B]" />
              <span>Geoconsult S.A. · {activeSlide.tag}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-extrabold tracking-tight text-slate-900 leading-[1.06]">
              Ingeniería que construye el futuro del Perú desde{" "}
              <span className="text-[#0F294A] underline decoration-[#F59E0B] decoration-4 underline-offset-8">
                1992
              </span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-slate-700 font-medium leading-relaxed">
              Consultoría, diseño y supervisión de mega-infraestructura en 10
              sectores estratégicos.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection("cotizador")}
                className="inline-flex items-center justify-center gap-3 bg-[#0F294A] hover:bg-[#173c6b] text-white px-8 py-4 rounded-xl text-base font-extrabold shadow-xl shadow-slate-900/15 transition-all cursor-pointer"
              >
                <span>Cotizar Proyecto</span>
                <ArrowRight className="w-5 h-5 text-[#F59E0B]" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("sectores")}
                className="inline-flex items-center justify-center gap-2.5 bg-[#F59E0B] hover:bg-[#EAB308] text-[#0F294A] px-8 py-4 rounded-xl text-base font-extrabold shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
              >
                <span>Explorar 10 Sectores</span>
              </button>
            </div>

            {/* Indicadores interactivos de las 4 escenas */}
            <div className="mt-10 flex items-center gap-3">
              {HERO_SLIDES.map((s: HeroSlide, idx: number) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setHeroSlideIndex(idx)}
                  aria-label={`Ver escena ${idx + 1}: ${s.tag}`}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === heroSlideIndex
                      ? "w-10 bg-[#0F294A]"
                      : "w-2.5 bg-slate-400 hover:bg-[#F59E0B]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. SECCIÓN 1 — CONTADORES ANIMADOS Y CLIENTES INSTITUCIONALES */}
      <section
        id="trayectoria"
        className="py-16 lg:py-24 bg-[#F1F5F9] border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <AnimatedStat
              startFrom={1945}
              end={1992}
              label="Fundación"
              detail="Trayectoria ininterrumpida en ingeniería de consulta."
              formatNumber={false}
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
          <div className="mt-14 bg-white rounded-2xl border border-slate-200 py-6 overflow-hidden shadow-sm">
            <p className="text-center text-xs font-extrabold uppercase tracking-[0.2em] text-slate-500 mb-4">
              Clientes institucionales y corporativos que confían en Geoconsult S.A.
            </p>
            <div className="animate-client-marquee items-center">
              {[0, 1].map((loop: number) => (
                <div key={loop} className="flex items-center shrink-0">
                  {INSTITUTIONAL_CLIENTS.map((client: string) => (
                    <div key={`${loop}-${client}`} className="flex items-center">
                      <span className="px-8 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F294A]">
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
        className="py-20 lg:py-28 bg-white border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <span className="inline-flex items-center gap-2 bg-amber-100 text-[#0F294A] px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider">
                Especialidades de Ingeniería
              </span>
              <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
                10 Sectores de Infraestructura
              </h2>
            </div>
            <p className="text-base sm:text-lg text-slate-600 max-w-md">
              Obras emblemáticas ejecutadas en todo el Perú con rigor técnico y
              certificación internacional.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SECTORS_LIST.map((sector: SectorCardItem) => (
              <article
                key={sector.id}
                className="group bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1.5 hover:border-[#F59E0B] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Fotografía con zoom suave al pasar el cursor */}
                  <div className="relative h-52 w-full overflow-hidden bg-slate-100">
                    <img
                      src={sector.imageUrl}
                      alt={sector.imageAlt}
                      className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F294A]/75 via-transparent to-transparent" />

                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="h-11 w-11 rounded-xl bg-[#F59E0B] flex items-center justify-center shadow-md">
                        {renderSectorIcon(sector.iconKey)}
                      </span>
                      <span className="bg-white/95 text-[#0F294A] px-3 py-1 rounded-full text-xs font-extrabold">
                        Sector {sector.number}
                      </span>
                    </div>

                    <div className="absolute bottom-3.5 left-4 right-4">
                      <span className="inline-block bg-[#0F294A]/90 text-amber-300 px-3 py-1 rounded-lg text-xs font-bold">
                        Obra: {sector.emblematicWork}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7">
                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                      {sector.title}
                    </h3>
                    <p className="mt-2.5 text-base text-slate-600 leading-relaxed line-clamp-2">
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
                    className="w-full inline-flex items-center justify-between px-4 py-3 rounded-xl bg-[#F1F5F9] group-hover:bg-[#0F294A] text-[#0F294A] group-hover:text-white text-sm font-bold transition-colors cursor-pointer"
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

      {/* 4. SECCIÓN 3 — COTIZADOR VISUAL DE PROYECTOS DE INGENIERÍA */}
      <section
        id="cotizador"
        className="py-20 lg:py-28 bg-[#F1F5F9] architectural-grid border-b border-slate-200"
      >
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 bg-[#0F294A] text-[#F59E0B] px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Asistente de Cotización
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
              Cotizador Visual de Proyectos de Ingeniería
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600">
              Configura tu requerimiento en 3 pasos claros y envíalo al instante
              a nuestro equipo en San Isidro.
            </p>
          </div>

          <div className="mt-12 bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-10 lg:p-12">
            {/* Barra de progreso visual */}
            <div className="mb-10">
              <div className="flex items-center justify-between text-sm font-extrabold text-[#0F294A] mb-3">
                <span>Paso {quoterStep} de 3</span>
                <span className="text-slate-500">
                  {quoterStep === 1 && "Tipo de Obra o Estudio"}
                  {quoterStep === 2 && "Etapa del Proyecto"}
                  {quoterStep === 3 && "Envío Directo"}
                </span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#0F294A] to-[#F59E0B] transition-all duration-500 rounded-full"
                  style={{ width: `${(quoterStep / 3) * 100}%` }}
                />
              </div>
            </div>

            {/* PASO 1: ¿QUÉ OBRA O ESTUDIO NECESITAS? */}
            {quoterStep === 1 && (
              <div className="animate-panel-reveal">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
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
                            ? "border-[#0F294A] bg-[#0F294A] text-white shadow-lg"
                            : "border-slate-200 bg-[#F8FAFC] hover:border-[#F59E0B] text-slate-900"
                        }`}
                      >
                        <div
                          className={`h-12 w-12 rounded-xl flex items-center justify-center shrink-0 ${
                            active ? "bg-[#F59E0B]" : "bg-[#0F294A]"
                          }`}
                        >
                          {renderQuoterOptionIcon(opt.iconKey, active)}
                        </div>
                        <div className="flex-1">
                          <p className="text-lg font-extrabold leading-snug">
                            {opt.label}
                          </p>
                          <p
                            className={`mt-1 text-base ${
                              active ? "text-slate-200" : "text-slate-600"
                            }`}
                          >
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
                    className="inline-flex items-center gap-2.5 bg-[#F59E0B] hover:bg-[#EAB308] text-[#0F294A] px-8 py-4 rounded-xl text-base font-extrabold shadow-md transition-all cursor-pointer"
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
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  2. ¿En qué etapa está el proyecto?
                </h3>
                <p className="mt-1 text-base font-semibold text-[#0F294A]">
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
                            ? "border-[#F59E0B] bg-[#0F294A] text-white shadow-xl -translate-y-1"
                            : "border-slate-200 bg-[#F8FAFC] hover:border-[#0F294A] text-slate-900"
                        }`}
                      >
                        <div>
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-extrabold ${
                              active
                                ? "bg-[#F59E0B] text-[#0F294A]"
                                : "bg-slate-200 text-slate-700"
                            }`}
                          >
                            {st.stepBadge}
                          </span>
                          <h4 className="mt-4 text-lg font-extrabold">
                            {st.title}
                          </h4>
                          <p
                            className={`mt-2 text-base leading-relaxed ${
                              active ? "text-slate-200" : "text-slate-600"
                            }`}
                          >
                            {st.subtitle}
                          </p>
                        </div>

                        <div className="mt-5 flex items-center justify-end">
                          <span
                            className={`h-6 w-6 rounded-full flex items-center justify-center ${
                              active
                                ? "bg-[#F59E0B] text-[#0F294A]"
                                : "border border-slate-300"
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
                    className="text-base font-bold text-slate-600 hover:text-[#0F294A] py-2 cursor-pointer"
                  >
                    ← Anterior
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuoterStep(3)}
                    className="inline-flex items-center gap-2.5 bg-[#F59E0B] hover:bg-[#EAB308] text-[#0F294A] px-8 py-4 rounded-xl text-base font-extrabold shadow-md transition-all cursor-pointer"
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
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  3. Completa tus datos para generar tu solicitud
                </h3>

                <div className="mt-6">
                  <label
                    htmlFor="geo-client-name"
                    className="block text-base font-bold text-slate-800 mb-2"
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
                    className="w-full rounded-2xl bg-[#F8FAFC] border-2 border-slate-200 focus:border-[#0F294A] focus:outline-none px-5 py-4 text-base sm:text-lg text-slate-900"
                  />
                </div>

                {/* Resumen visual */}
                <div className="mt-6 rounded-2xl bg-[#F1F5F9] border border-slate-200 p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-base">
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 block">
                      Obra o Estudio
                    </span>
                    <strong className="text-[#0F294A]">{selectedWorkType}</strong>
                  </div>
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 block">
                      Etapa del Proyecto
                    </span>
                    <strong className="text-[#0F294A]">{selectedStage}</strong>
                  </div>
                </div>

                <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowSendPanel(false);
                      setQuoterStep(2);
                    }}
                    className="text-base font-bold text-slate-600 hover:text-[#0F294A] py-2 text-left cursor-pointer"
                  >
                    ← Cambiar etapa
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowSendPanel(true)}
                    className="inline-flex items-center justify-center gap-3 bg-[#0F294A] hover:bg-[#173c6b] text-white px-8 py-4 rounded-xl text-base font-extrabold shadow-xl transition-all cursor-pointer"
                  >
                    <ClipboardCheck className="w-5 h-5 text-[#F59E0B]" />
                    <span>Solicitar Cotización Ahora</span>
                  </button>
                </div>

                {/* Panel Limpio con 3 Botones Garantizados */}
                {showSendPanel && (
                  <div className="animate-panel-reveal mt-8 rounded-2xl bg-slate-50 border-2 border-[#0F294A]/20 p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200">
                      <span className="text-base font-extrabold text-[#0F294A]">
                        Tu solicitud está lista para enviarse a {OFFICIAL_EMAIL}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
                        3 Opciones Directas
                      </span>
                    </div>

                    <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* 1. Abrir en Gmail Web */}
                      <a
                        href={buildGmailWebUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2.5 bg-[#0F294A] hover:bg-[#183d6e] text-white px-5 py-4 rounded-xl text-base font-extrabold shadow-md transition-all text-center"
                      >
                        <ExternalLink className="w-5 h-5 text-[#F59E0B] shrink-0" />
                        <span>Abrir en Gmail Web</span>
                      </a>

                      {/* 2. Abrir App de Correo */}
                      <a
                        href={buildMailtoUrl()}
                        className="inline-flex items-center justify-center gap-2.5 bg-[#F59E0B] hover:bg-[#EAB308] text-[#0F294A] px-5 py-4 rounded-xl text-base font-extrabold shadow-md transition-all text-center"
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
                            : "bg-white hover:bg-slate-100 border-slate-300 text-slate-900"
                        }`}
                      >
                        {copiedSuccess ? (
                          <>
                            <Check className="w-5 h-5 shrink-0" />
                            <span>¡Solicitud Copiada!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-5 h-5 text-[#0F294A] shrink-0" />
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
          <div className="bg-[#0F294A] text-white rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12">
            {/* Tarjeta Luminosa en Blanco / Azul Marino */}
            <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between bg-white text-slate-900 border border-slate-200 lg:border-r-0 rounded-t-3xl lg:rounded-tr-none lg:rounded-l-3xl">
              <div>
                <span className="inline-flex items-center gap-2 bg-amber-100 text-[#0F294A] px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider">
                  <Building2 className="w-4 h-4 text-[#F59E0B]" />
                  Sede Principal · San Isidro
                </span>

                <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-[#0F294A] tracking-tight">
                  Oficina Central en Lima
                </h2>

                <div className="mt-7 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-6 h-6 text-[#F59E0B] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                        Dirección Oficial
                      </p>
                      <p className="mt-1 text-base sm:text-lg font-bold text-slate-900">
                        {OFFICE_ADDRESS}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="w-6 h-6 text-[#F59E0B] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                        Correo Corporativo
                      </p>
                      <a
                        href={`mailto:${OFFICIAL_EMAIL}`}
                        className="mt-1 inline-block text-base sm:text-lg font-bold text-[#0F294A] hover:text-[#F59E0B] transition-colors"
                      >
                        {OFFICIAL_EMAIL}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <ShieldCheck className="w-6 h-6 text-[#F59E0B] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                        Consultoría de Ingeniería
                      </p>
                      <p className="mt-1 text-base text-slate-600">
                        Estudios, expedientes técnicos y supervisión de obras en
                        todo el Perú.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200">
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-[#0F294A] hover:bg-[#173c6b] text-white px-6 py-4 rounded-xl text-base font-extrabold transition-colors"
                >
                  <MapPin className="w-5 h-5 text-[#F59E0B]" />
                  <span>Abrir en Google Maps</span>
                  <ArrowUpRight className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Mapa Funcional Google Maps */}
            <div className="lg:col-span-7 min-h-[360px] lg:min-h-[460px] bg-slate-200">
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

      {/* FOOTER CON CRÉDITO OBLIGATORIO CUATROWEB */}
      <footer className="bg-[#0F294A] text-white py-12 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/15">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center text-[#F59E0B]">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <p className="font-extrabold text-white text-lg">
                  GEOCONSULT S.A. – Ingenieros Consultores
                </p>
                <p className="text-sm text-slate-300 mt-0.5">{OFFICE_ADDRESS}</p>
              </div>
            </div>

            <div className="text-sm font-semibold text-slate-200">
              <a
                href={`mailto:${OFFICIAL_EMAIL}`}
                className="hover:text-[#F59E0B] transition-colors"
              >
                {OFFICIAL_EMAIL}
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-300">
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
                className="font-semibold text-amber-500 underline"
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
