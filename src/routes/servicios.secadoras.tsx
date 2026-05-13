import { createFileRoute } from "@tanstack/react-router";
import { ServiceLayout } from "@/components/ServiceLayout";
import dryerService from "@/assets/dryer-service.jpg";

export const Route = createFileRoute("/servicios/secadoras")({
  head: () => ({
    meta: [
      { title: "Mantenimiento y Reparación de Secadoras — Ross Service" },
      {
        name: "description",
        content:
          "Mantenimiento preventivo y reparación de secadoras a gas y eléctricas en New Jersey.",
      },
    ],
  }),
  component: () => (
    <ServiceLayout
      path="/servicios/secadoras"
      title="Mantenimiento y Reparación de Secadoras"
      sections={[
        {
          heading: "Mantenimiento Preventivo para un Secado Eficiente y Duradero",
          paragraphs: [
            "Mantén tu secadora en excelente forma con nuestros servicios de mantenimiento especializados. Confía en nosotros para mantener tu electrodoméstico en su mejor estado.",
            "Realizamos limpieza profunda de ductos, revisión del sistema de calentamiento y verificación del rendimiento general para mejorar la eficiencia y prevenir riesgos.",
          ],
          image: dryerService,
        },
        {
          heading: "¿Tu secadora de ropa ya no seca como antes?",
          paragraphs: [
            "Si notas que los ciclos toman más tiempo, la ropa sale húmeda o sientes olor a quemado, es momento de agendar una revisión profesional.",
            "Nuestros técnicos diagnostican el problema con precisión y te ofrecen una solución honesta, ya sea reparación o reemplazo de componentes específicos.",
          ],
        },
      ]}
    />
  ),
});
