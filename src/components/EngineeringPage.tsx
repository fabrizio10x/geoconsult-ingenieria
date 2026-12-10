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
  id: "puente" | "autopista" | "ferrocarril" | "construccion";
  tag: string;
  imageUrl: string;
  imageAlt: string;
  calloutTop: string;
  calloutLeft: string;
  calloutRight: string;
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
    id: "puente",
    tag: "PUENTES Y VIADUCTOS DE GRAN LUZ",
    imageUrl:
      "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=2200&q=85",
    imageAlt: "Puente moderno con tránsito vehicular",
    calloutTop: "LUZ CENTRAL +120m",
    calloutLeft: "NIVEL 01 · TABLERO VIAL",
    calloutRight: "CIMENTACIÓN OK",
  },
  {
    id: "autopista",
    tag: "AUTOPISTAS E INTERCAMBIOS VIALES",
    imageUrl:
      "https://images.unsplash.com/photo-1465447142348-e9952c393450?auto=format&fit=crop&w=2200&q=85",
    imageAlt: "Autopista e intercambio vial real",
    calloutTop: "RADIO CURVATURA R=450m",
    calloutLeft: "NIVEL 02 · INTERCAMBIO VIAL",
    calloutRight: "TRAZADO GEOMÉTRICO OK",
  },
  {
    id: "ferrocarril",
    tag: "FERROCARRILES Y TRANSPORTE MASIVO",
    imageUrl:
      "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=2200&q=85",
    imageAlt: "Infraestructura ferroviaria y tren moderno",
    calloutTop: "TROCHA ESTÁNDAR · 1,435mm",
    calloutLeft: "EJE FERROVIARIO · TÚNEL",
    calloutRight: "SEÑALIZACIÓN OK",
  },
  {
    id: "construccion",
    tag: "SUPERVISIÓN Y CONSTRUCCIÓN DE OBRA",
    imageUrl:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=2200&q=85",
    imageAlt: "Construcción de puente y grúas de ingeniería civil",
    calloutTop: "ALTURA DE GRÚA +85m",
    calloutLeft: "IZAJE ESTRUCTURAL · OBRA",
    calloutRight: "CONTROL DE CALIDAD OK",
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
    imageAlt: "Carreteras y autopistas de ingeniería civil",
    iconKey: "roads",
  },
  {
    id: "puentes",
    number: "02",
    title: "Puentes",
    description:
      "Estructuras de gran luz, viaductos urbanos, cimentaciones profundas y reforzamiento sísmico.",
    emblematicWork: "Puentes Red Vial Nacional",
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
    imageAlt: "Ferrocarriles y Metro de Lima",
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
    emblematicWork: "Aeropuertos Regionales CORPAC",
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
    emblematicWork: "Certificación Ambiental EIA",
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
    emblematicWork: "Licitaciones y Concesiones APP",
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
    emblematicWork: "Corredores PROTRANSPORTE",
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
  duration = 1200,
}: AnimatedStatProps) {
  const [value, setValue] = useState<number>(startFrom);
  const [hasTriggered, setHasTriggered] = useState<boolean>(false);
  const boxRef = useRef<HTMLDivElement | null>(null);

  // 1. Disparador por IntersectionObserver (threshold: 0.1) + respaldo automático
  useEffect(() => {
    const node = boxRef.current;

    const observer = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        entries.forEach((entry: IntersectionObserverEntry) => {
          if (entry.isIntersecting) {
            setHasTriggered(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (node) {
      observer.observe(node);
    }

    // Respaldo de 1500ms para garantizar que siempre inicie y llegue a su valor final
    const backupTimer = window.setTimeout(() => {
      setHasTriggered(true);
      setValue(end);
    }, 1500);

    return () => {
      observer.disconnect();
      window.clearTimeout(backupTimer);
    };
  }, [end]);

  // 2. Animación rápida de conteo (1.2s) una vez activado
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
      const eased = 1 - Math.pow(1 - progress, 3);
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
  // Cursor Personalizado de Ingeniería / Constructor en escritorio
  const [cursorTarget, setCursorTarget] = useState<{ x: number; y: number }>({
    x: -120,
    y: -120,
  });
  const [cursorSmooth, setCursorSmooth] = useState<{ x: number; y: number }>({
    x: -120,
    y: -120,
  });
  const [cursorVisible, setCursorVisible] = useState<boolean>(false);
  const [cursorInteractive, setCursorInteractive] = useState<boolean>(false);

  // Hero Slider automático (cada 4 segundos) + Zoom/Pan con el mouse
  const [heroSlideIndex, setHeroSlideIndex] = useState<number>(0);
  const [heroMouseOffset, setHeroMouseOffset] = useState<{
    x: number;
    y: number;
    hovered: boolean;
  }>({ x: 0, y: 0, hovered: false });

  // Cotizador Visual B2B en 3 Pasos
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

  // Seguimiento del puntero para el cursor personalizado
  useEffect(() => {
    const handlePointerMove = (e: MouseEvent): void => {
      setCursorTarget({ x: e.clientX, y: e.clientY });
      setCursorVisible(true);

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
  }, []);

  // Interpolación suave del cursor personalizado
  useEffect(() => {
    let rafId: number;
    const followLoop = (): void => {
      setCursorSmooth((prev: { x: number; y: number }) => ({
        x: prev.x + (cursorTarget.x - prev.x) * 0.28,
        y: prev.y + (cursorTarget.y - prev.y) * 0.28,
      }));
      rafId = window.requestAnimationFrame(followLoop);
    };
    rafId = window.requestAnimationFrame(followLoop);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [cursorTarget]);

  // Cambio automático de las 4 fotografías del Hero cada 4 segundos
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
      x: -normX * 24,
      y: -normY * 18,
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

  const renderHeroSyncedBlueprint = (slideId: HeroSlide["id"]) => {
    switch (slideId) {
      case "puente":
        return (
          <svg
            key="bp-puente"
            className="w-full h-full opacity-85"
            viewBox="0 0 1200 650"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
          >
            {/* Línea de cota superior */}
            <line
              x1="210"
              y1="95"
              x2="990"
              y2="95"
              stroke="#F59E0B"
              strokeWidth="1.4"
              strokeDasharray="6 6"
            />
            <circle cx="210" cy="95" r="5" fill="#F59E0B" className="animate-node-pulse" />
            <circle cx="990" cy="95" r="5" fill="#F59E0B" className="animate-node-pulse" />

            {/* Pilonas Puente Atirantado */}
            <path
              d="M195 560 L210 130 L225 560"
              stroke="#FFFFFF"
              strokeWidth="2"
              className="animate-svg-draw"
            />
            <path
              d="M975 560 L990 130 L1005 560"
              stroke="#FFFFFF"
              strokeWidth="2"
              className="animate-svg-draw"
            />

            {/* Tablero Principal */}
            <line
              x1="40"
              y1="470"
              x2="1160"
              y2="470"
              stroke="#F59E0B"
              strokeWidth="2.4"
              className="animate-svg-draw"
            />
            <line
              x1="40"
              y1="484"
              x2="1160"
              y2="484"
              stroke="#FFFFFF"
              strokeOpacity="0.6"
              strokeWidth="1.2"
              strokeDasharray="8 6"
              className="animate-svg-draw"
            />

            {/* Tirantes en abanico */}
            <line x1="210" y1="155" x2="95" y2="470" stroke="#F59E0B" strokeWidth="1.3" className="animate-svg-draw" />
            <line x1="210" y1="180" x2="150" y2="470" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.1" className="animate-svg-draw" />
            <line x1="210" y1="155" x2="295" y2="470" stroke="#F59E0B" strokeWidth="1.3" className="animate-svg-draw" />
            <line x1="210" y1="180" x2="375" y2="470" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.1" className="animate-svg-draw" />

            <line x1="990" y1="155" x2="1105" y2="470" stroke="#F59E0B" strokeWidth="1.3" className="animate-svg-draw" />
            <line x1="990" y1="180" x2="1050" y2="470" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.1" className="animate-svg-draw" />
            <line x1="990" y1="155" x2="905" y2="470" stroke="#F59E0B" strokeWidth="1.3" className="animate-svg-draw" />
            <line x1="990" y1="180" x2="825" y2="470" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.1" className="animate-svg-draw" />

            {/* Nodos circulares técnicos */}
            <circle cx="210" cy="155" r="6" fill="#F59E0B" />
            <circle cx="990" cy="155" r="6" fill="#F59E0B" />
            <circle cx="295" cy="470" r="4.5" fill="#FFFFFF" />
            <circle cx="905" cy="470" r="4.5" fill="#FFFFFF" />
          </svg>
        );

      case "autopista":
        return (
          <svg
            key="bp-autopista"
            className="w-full h-full opacity-85"
            viewBox="0 0 1200 650"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
          >
            {/* Trazo vial curvo de autopista / intercambio multinivel */}
            <path
              d="M-40 530 C 260 510, 380 220, 620 220 C 860 220, 940 480, 1240 460"
              stroke="#F59E0B"
              strokeWidth="2.4"
              className="animate-svg-draw"
            />
            <path
              d="M-40 555 C 260 535, 380 245, 620 245 C 860 245, 940 505, 1240 485"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              strokeDasharray="10 8"
              className="animate-svg-draw"
            />
            <path
              d="M-40 580 C 260 560, 380 270, 620 270 C 860 270, 940 530, 1240 510"
              stroke="#F59E0B"
              strokeOpacity="0.75"
              strokeWidth="2"
              className="animate-svg-draw"
            />

            {/* Ramal de intercambio elevado */}
            <path
              d="M180 140 Q 600 390 1040 130"
              stroke="#FFFFFF"
              strokeOpacity="0.65"
              strokeWidth="1.6"
              strokeDasharray="6 6"
              className="animate-svg-draw"
            />

            {/* Nodos circulares de replanteo topográfico */}
            <circle cx="620" cy="220" r="7" fill="#F59E0B" className="animate-node-pulse" />
            <circle cx="620" cy="220" r="18" stroke="#F59E0B" strokeWidth="1.2" strokeDasharray="4 4" />
            <circle cx="310" cy="390" r="5" fill="#FFFFFF" />
            <circle cx="910" cy="390" r="5" fill="#FFFFFF" />
            <circle cx="180" cy="140" r="5" fill="#F59E0B" />
            <circle cx="1040" cy="130" r="5" fill="#F59E0B" />
          </svg>
        );

      case "ferrocarril":
        return (
          <svg
            key="bp-ferrocarril"
            className="w-full h-full opacity-85"
            viewBox="0 0 1200 650"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
          >
            {/* Arco de Portal de Túnel Ferroviario */}
            <path
              d="M390 540 V310 A 210 210 0 0 1 810 310 V540"
              stroke="#F59E0B"
              strokeWidth="2.4"
              className="animate-svg-draw"
            />
            <path
              d="M425 540 V315 A 175 175 0 0 1 775 315 V540"
              stroke="#FFFFFF"
              strokeOpacity="0.7"
              strokeWidth="1.4"
              strokeDasharray="8 6"
              className="animate-svg-draw"
            />

            {/* Rieles paralelos en perspectiva */}
            <line x1="250" y1="610" x2="530" y2="360" stroke="#F59E0B" strokeWidth="2.5" className="animate-svg-draw" />
            <line x1="950" y1="610" x2="670" y2="360" stroke="#F59E0B" strokeWidth="2.5" className="animate-svg-draw" />

            {/* Traviesas / Durmientes */}
            <line x1="305" y1="560" x2="895" y2="560" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="2" />
            <line x1="365" y1="505" x2="835" y2="505" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.8" />
            <line x1="425" y1="450" x2="775" y2="450" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.5" />
            <line x1="480" y1="400" x2="720" y2="400" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.2" />

            {/* Nodos circulares de señalización ferroviaria */}
            <circle cx="600" cy="100" r="6" fill="#F59E0B" className="animate-node-pulse" />
            <circle cx="390" cy="310" r="5" fill="#FFFFFF" />
            <circle cx="810" cy="310" r="5" fill="#FFFFFF" />
            <circle cx="530" cy="360" r="4.5" fill="#F59E0B" />
            <circle cx="670" cy="360" r="4.5" fill="#F59E0B" />
          </svg>
        );

      case "construccion":
        return (
          <svg
            key="bp-construccion"
            className="w-full h-full opacity-85"
            viewBox="0 0 1200 650"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
          >
            {/* Torre de Grúa de Ingeniería Civil (Derecha) */}
            <rect
              x="920"
              y="130"
              width="34"
              height="440"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              className="animate-svg-draw"
            />
            {/* Pluma Horizontal de la Grúa */}
            <path
              d="M520 155 H1080 L1050 130 H550 Z"
              stroke="#F59E0B"
              strokeWidth="2.2"
              className="animate-svg-draw"
            />
            {/* Tirante superior de grúa */}
            <line x1="937" y1="85" x2="550" y2="155" stroke="#F59E0B" strokeWidth="1.5" className="animate-svg-draw" />
            <line x1="937" y1="85" x2="1065" y2="155" stroke="#FFFFFF" strokeWidth="1.5" className="animate-svg-draw" />

            {/* Cable de izaje y carga */}
            <line
              x1="640"
              y1="155"
              x2="640"
              y2="340"
              stroke="#F59E0B"
              strokeWidth="1.8"
              strokeDasharray="6 4"
              className="animate-svg-draw"
            />
            <rect
              x="595"
              y="340"
              width="90"
              height="36"
              stroke="#F59E0B"
              strokeWidth="2"
              fill="rgba(245, 158, 11, 0.12)"
            />

            {/* Pórtico estructural izquierdo en montaje */}
            <path
              d="M150 570 V260 H350 V570"
              stroke="#FFFFFF"
              strokeOpacity="0.75"
              strokeWidth="1.8"
              className="animate-svg-draw"
            />
            <line x1="150" y1="260" x2="350" y2="410" stroke="#F59E0B" strokeWidth="1.3" strokeDasharray="5 5" />
            <line x1="350" y1="260" x2="150" y2="410" stroke="#F59E0B" strokeWidth="1.3" strokeDasharray="5 5" />

            {/* Nodos circulares */}
            <circle cx="937" cy="85" r="6" fill="#F59E0B" className="animate-node-pulse" />
            <circle cx="640" cy="155" r="5" fill="#FFFFFF" />
            <circle cx="640" cy="340" r="5" fill="#F59E0B" />
            <circle cx="150" cy="260" r="5" fill="#F59E0B" />
            <circle cx="350" cy="260" r="5" fill="#F59E0B" />
          </svg>
        );
    }
  };

  const activeSlide: HeroSlide = HERO_SLIDES[heroSlideIndex];

  return (
    <div className="min-h-screen bg-white text-[#18181B] font-sans antialiased selection:bg-[#F59E0B] selection:text-[#18181B]">
      {/* Animaciones CSS internas */}
      <style>{`
        @keyframes svgStrokeDraw {
          0% {
            stroke-dashoffset: 1100;
            opacity: 0.35;
          }
          45%, 100% {
            stroke-dashoffset: 0;
            opacity: 1;
          }
        }
        @keyframes nodePulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.85;
          }
          50% {
            transform: scale(1.45);
            opacity: 1;
          }
        }
        .animate-svg-draw {
          stroke-dasharray: 1100;
          animation: svgStrokeDraw 3.6s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-node-pulse {
          transform-origin: center;
          transform-box: fill-box;
          animation: nodePulse 2s ease-in-out infinite;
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

      {/* 4. CURSOR PERSONALIZADO DE INGENIERÍA / CONSTRUCTOR EN ESCRITORIO */}
      {cursorVisible && (
        <div
          aria-hidden="true"
          className="hidden md:flex pointer-events-none fixed top-0 left-0 z-50 items-center justify-center"
          style={{
            transform: `translate3d(${cursorSmooth.x - 18}px, ${
              cursorSmooth.y - 18
            }px, 0)`,
          }}
        >
          <div
            className={`h-9 w-9 rounded-full flex items-center justify-center transition-all duration-200 ${
              cursorInteractive
                ? "scale-125 bg-[#F59E0B] text-[#18181B] shadow-[0_0_24px_rgba(245,158,11,0.9)] ring-4 ring-amber-300/60"
                : "bg-[#18181B]/90 text-[#F59E0B] border border-[#F59E0B]/80 shadow-md"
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

      {/* 1. PORTADA (HERO) — TEXTO CENTRADO, FOTOS ROTATIVAS SIN PUNTITOS Y SILUETA SVG SINCRONIZADA */}
      <section
        id="inicio"
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
        className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#18181B] border-b border-[#3F3F46]"
      >
        {/* 4 Fotografías Reales rotando automáticamente cada 4s + Zoom suave al mover el mouse */}
        <div
          className="absolute inset-0 transition-transform duration-300 ease-out"
          style={{
            transform: heroMouseOffset.hovered
              ? `scale(1.08) translate3d(${heroMouseOffset.x}px, ${heroMouseOffset.y}px, 0)`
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

        {/* 3. SILUETA ANIMADA DE PUNTOS Y RAYAS SINCRONIZADA CON CADA FOTO DEL HERO */}
        <div
          className="absolute inset-0 pointer-events-none z-10 overflow-hidden"
          aria-hidden="true"
        >
          {renderHeroSyncedBlueprint(activeSlide.id)}

          {/* Cotas de medición sincronizadas */}
          <div className="hidden md:flex items-center gap-2 absolute top-20 left-1/2 -translate-x-1/2 bg-[#18181B]/90 border border-[#F59E0B]/60 px-3.5 py-1 rounded text-xs font-mono font-bold text-[#F59E0B]">
            <span>{activeSlide.calloutTop}</span>
          </div>

          <div className="hidden lg:flex items-center gap-2 absolute bottom-28 left-12 bg-[#18181B]/90 border border-white/25 px-3.5 py-1.5 rounded text-xs font-mono font-bold text-white">
            <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
            <span>{activeSlide.calloutLeft}</span>
          </div>

          <div className="hidden lg:flex items-center gap-2 absolute bottom-16 right-12 bg-[#18181B]/90 border border-[#F59E0B]/60 px-3.5 py-1.5 rounded text-xs font-mono font-bold text-[#F59E0B]">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>{activeSlide.calloutRight}</span>
          </div>
        </div>

        {/* COMPOSICIÓN CENTRADA (SIN PUNTITOS INDICADORES INFERIORES) */}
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
        </div>
      </section>

      {/* 2. SECCIÓN 1 — CONTADORES ANIMADOS (1992, +30, 10) Y CLIENTES INSTITUCIONALES */}
      <section
        id="trayectoria"
        className="py-16 lg:py-24 bg-[#F4F4F5] border-b border-[#E4E4E7]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <AnimatedStat
              startFrom={1945}
              end={1992}
              label="Año de fundación"
              detail="Trayectoria ininterrumpida en ingeniería de consulta."
              duration={1200}
            />

            <AnimatedStat
              startFrom={0}
              end={30}
              prefix="+"
              label="Años de experiencia"
              detail="Respaldo técnico en proyectos públicos y privados."
              duration={1200}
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

      {/* 3. SECCIÓN 2 — VITRINA VISUAL DE LOS 10 SECTORES (ESTILO UNIFORME EN LAS 10 TARJETAS) */}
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
                  <div className="relative h-52 w-full overflow-hidden bg-zinc-100">
                    <img
                      src={sector.imageUrl}
                      alt={sector.imageAlt}
                      className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="h-11 w-11 rounded-xl bg-[#F59E0B] flex items-center justify-center shadow-md">
                        {renderSectorIcon(sector.iconKey)}
                      </span>
                      <span className="bg-white/95 text-[#18181B] px-3 py-1 rounded-full text-xs font-extrabold shadow-sm">
                        Sector {sector.number}
                      </span>
                    </div>

                    <div className="absolute bottom-3.5 left-4 right-4">
                      <span className="inline-block max-w-full truncate bg-white/95 text-[#18181B] px-3 py-1 rounded-lg text-xs font-extrabold shadow-sm border border-[#E4E4E7]">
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
