import { createFileRoute } from "@tanstack/react-router";
import { ServiceLayout } from "@/components/ServiceLayout";
import washerService from "@/assets/washer-service.jpg";

export const Route = createFileRoute("/servicios/lavadoras")({
  head: () => ({
    meta: [
      { title: "Mantenimiento y Reparación de Lavadoras — Ross Service" },
      {
        name: "description",
        content:
          "Reparación profesional de lavadoras de todas las marcas en New Jersey. Servicio a domicilio rápido.",
      },
    ],
  }),
  component: () => (
    <ServiceLayout
      path="/servicios/lavadoras"
      title="Mantenimiento y Reparación de Lavadoras"
      sections={[
        {
          heading: "Servicio experto para tu lavadora",
          paragraphs: [
            "Nuestro equipo cuenta con la experiencia necesaria para diagnosticar y reparar cualquier falla en tu lavadora: motor, bomba, válvulas, electrónica y más.",
            "Trabajamos con las principales marcas como Whirlpool, LG, Samsung, Maytag, GE y Kenmore, con garantía sobre cada reparación.",
          ],
          image: washerService,
        },
        {
          heading: "Soluciones rápidas para fallas comunes",
          paragraphs: [
            "¿Tu lavadora no centrifuga, hace ruido o pierde agua? Llegamos a tu hogar con las herramientas y repuestos necesarios para resolver el problema en una sola visita siempre que sea posible.",
            "Llámanos y agenda tu cita; te brindamos un servicio claro y honesto en cada paso del proceso.",
          ],
        },
      ]}
    />
  ),
});
