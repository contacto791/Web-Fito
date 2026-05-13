import { createFileRoute } from "@tanstack/react-router";
import { ServiceLayout } from "@/components/ServiceLayout";
import acService from "@/assets/ac-service.jpg";

export const Route = createFileRoute("/servicios/aire-acondicionado")({
  head: () => ({
    meta: [
      { title: "Mantenimiento y Reparación de Aire Acondicionado — Ross Service" },
      {
        name: "description",
        content:
          "Servicio técnico de aire acondicionado y HVAC. Mantenimiento preventivo y reparación.",
      },
    ],
  }),
  component: () => (
    <ServiceLayout
      path="/servicios/aire-acondicionado"
      title="Mantenimiento y Reparación de Aire Acondicionado"
      sections={[
        {
          heading: "Especialistas en aire acondicionado a tu servicio",
          paragraphs: [
            "Nuestro equipo de expertos se encarga de realizar el mantenimiento preventivo, instalación de equipos y solucionar cualquier problema que pueda afectar el rendimiento de tu aire acondicionado.",
            "Confía en nosotros para mantener tu aire acondicionado en óptimas condiciones y disfruta de un clima agradable en todo momento.",
          ],
          image: acService,
        },
        {
          heading: "¿Problemas con el Aire Acondicionado?",
          paragraphs: [
            "Atendemos sistemas split muro. Diagnóstico preciso, recarga de refrigerante, limpieza de filtros y reparaciones.",
          ],
        },
      ]}
    />
  ),
});
