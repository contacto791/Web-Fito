import { createFileRoute } from "@tanstack/react-router";
import { ServiceLayout } from "@/components/ServiceLayout";
import fridgeService from "@/assets/fridge-service.jpg";

export const Route = createFileRoute("/servicios/neveras")({
  head: () => ({
    meta: [
      { title: "Mantenimiento y Reparación de Refrigeradores — Ross Service" },
      {
        name: "description",
        content:
          "Servicio técnico especializado en refrigeradores en New Jersey. Reparación rápida y garantizada.",
      },
    ],
  }),
  component: () => (
    <ServiceLayout
      path="/servicios/neveras"
      title="Mantenimiento y Reparación de Refrigeradores"
      sections={[
        {
          heading: "Mantén tu refrigerador en óptimas condiciones",
          paragraphs: [
            "Nuestro equipo altamente capacitado está listo para brindarte un servicio confiable y eficiente, asegurando que tu refrigerador funcione de manera óptima y tus alimentos se mantengan frescos por más tiempo.",
            "Atendemos todas las marcas y modelos de refrigeradores residenciales y comerciales, con repuestos originales y diagnóstico transparente desde la primera visita.",
          ],
          image: fridgeService,
        },
        {
          heading: "Prolonga la vida útil de tu refrigerador",
          paragraphs: [
            "El mantenimiento preventivo es la clave para evitar daños mayores. Nuestros técnicos revisan compresor, sellos, termostato y sistema de enfriamiento para garantizar el mejor rendimiento.",
            "Programa una visita y te entregaremos un reporte detallado del estado de tu equipo junto con recomendaciones para alargar su vida útil.",
          ],
        },
      ]}
    />
  ),
});
