import { createFileRoute } from "@tanstack/react-router";
import { EngineeringPage } from "@/components/EngineeringPage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Geoconsult S.A. | Ingenieros Consultores en Infraestructura" },
      { name: "description", content: "Más de 30 años liderando consultoría de ingeniería, infraestructura vial, ferrocarriles y saneamiento en el Perú." },
      { property: "og:title", content: "Geoconsult S.A. | Ingenieros Consultores" },
      { property: "og:description", content: "Consultoría de ingeniería e infraestructura con más de 30 años de experiencia." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EngineeringPage,
});
