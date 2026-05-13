import { createFileRoute } from "@tanstack/react-router";
import { PageBanner } from "@/components/PageBanner";
import tamborLavadora from "@/assets/portfolio/tambor-lavadora.jpeg";
import tinaLavadora from "@/assets/portfolio/tina-lavadora.jpeg";
import instalacionSamsung from "@/assets/portfolio/instalacion-split-samsung.jpeg";
import instalacionAnwo from "@/assets/portfolio/instalacion-aire-anwo.jpeg";
import splitAnwoInterior from "@/assets/portfolio/split-anwo-interior.jpeg";
import instalacionDobleSplit from "@/assets/portfolio/instalacion-doble-split.jpeg";
import instalacionAnwoExterior from "@/assets/portfolio/instalacion-anwo-exterior.jpeg";
import splitAnwoInterior2 from "@/assets/portfolio/split-anwo-interior-2.jpeg";
import cargaGasCamara from "@/assets/portfolio/carga-gas-camara-frigorifica.jpeg";

export const Route = createFileRoute("/portafolio")({
  head: () => ({
    meta: [
      { title: "Portafolio de Trabajos — Ross Service" },
      {
        name: "description",
        content:
          "Galería de trabajos realizados por Ross Service: reparación y mantenimiento de lavadoras, refrigeradores, secadoras y aire acondicionado.",
      },
      { property: "og:title", content: "Portafolio — Ross Service" },
      {
        property: "og:description",
        content: "Trabajos reales realizados por nuestro equipo técnico.",
      },
    ],
  }),
  component: PortafolioPage,
});

type Work = {
  image: string;
  title: string;
  category: string;
  description: string;
  objectPosition?: string;
};

const works: Work[] = [
  {
    image: tamborLavadora,
    title: "Limpieza profunda de tambor",
    category: "Lavadoras",
    description:
      "Desmontaje completo y limpieza del tambor de acero inoxidable, eliminando suciedad, residuos y malos olores acumulados.",
  },
  {
    image: tinaLavadora,
    title: "Mantenimiento de tina exterior",
    category: "Lavadoras",
    description:
      "Lavado y desinfección de la tina exterior, revisión del eje y sello, dejando el equipo listo para muchos ciclos más.",
  },
  {
    image: instalacionSamsung,
    title: "Instalación de split Samsung",
    category: "Aire Acondicionado",
    description:
      "Instalación completa de unidad exterior Samsung con base nivelada, canaleta prolija y conexión sellada para máxima eficiencia.",
    objectPosition: "center 70%",
  },
  {
    image: instalacionAnwo,
    title: "Carga de gas y vacío en equipo Anwo",
    category: "Aire Acondicionado",
    description:
      "Proceso de vacío con bomba profesional y carga de refrigerante en equipo inverter Anwo, asegurando un funcionamiento óptimo.",
  },
  {
    image: splitAnwoInterior,
    title: "Instalación de split interior Anwo",
    category: "Aire Acondicionado",
    description:
      "Montaje de unidad interior Anwo con canaleta prolija y nivelación precisa, listo para entregar climatización eficiente.",
  },
  {
    image: instalacionDobleSplit,
    title: "Instalación doble split en cabaña",
    category: "Aire Acondicionado",
    description:
      "Instalación de dos unidades interiores en ambiente de gran tamaño, asegurando confort térmico parejo en todo el espacio.",
  },
  {
    image: instalacionAnwoExterior,
    title: "Instalación exterior Anwo Inverter",
    category: "Aire Acondicionado",
    description:
      "Montaje de unidad exterior Anwo Inverter sobre base de hormigón nivelada, con canaleta vertical prolija y conexiones selladas.",
  },
  {
    image: splitAnwoInterior2,
    title: "Split interior Anwo en living",
    category: "Aire Acondicionado",
    description:
      "Instalación de unidad interior Anwo en zona alta del muro, con canaleta lateral discreta y nivelación precisa para máximo confort.",
  },
  {
    image: cargaGasCamara,
    title: "Mantenimiento de cámara frigorífica",
    category: "Refrigeración Industrial",
    description:
      "Diagnóstico y carga de gas refrigerante con manómetros profesionales en unidad condensadora de cámara frigorífica, asegurando temperatura óptima de conservación.",
  },
];

function PortafolioPage() {
  return (
    <>
      <PageBanner title="Portafolio de Trabajos" />

      <section className="container mx-auto px-4 py-16 max-w-6xl">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary-dark">
            Trabajos realizados
          </h2>
          <div className="h-1 w-20 bg-accent rounded-full mx-auto mt-3 mb-5" />
          <p className="text-muted-foreground leading-relaxed">
            Una muestra real de servicios realizados por nuestro equipo técnico.
            Calidad, transparencia y compromiso en cada visita.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {works.map((w, i) => (
            <article
              key={i}
              className="group glass-card rounded-3xl overflow-hidden hover:shadow-elegant transition-all duration-500 hover:-translate-y-1 flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                <img
                  src={w.image}
                  alt={w.title}
                  loading="lazy"
                  style={{ objectPosition: w.objectPosition ?? "center" }}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute top-3 left-3 bg-accent text-accent-foreground text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                  {w.category}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-serif text-xl font-semibold text-primary-dark">
                  {w.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">
                  {w.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 text-center bg-secondary rounded-3xl p-8 md:p-10">
          <h3 className="text-2xl md:text-3xl font-extrabold text-primary-dark">
            ¿Necesitas un servicio similar?
          </h3>
          <p className="mt-3 text-muted-foreground">
            Contáctanos y agenda tu visita técnica hoy mismo.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href="tel:+56983619405"
              className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-accent-foreground font-semibold px-6 py-3 rounded-2xl transition-all shadow-md"
            >
              ☎ +56 9 8361 9405
            </a>
            <a
              href="https://wa.me/56983619405?text=Hola%20Ross%20Service%2C%20vi%20su%20portafolio%20y%20quisiera%20solicitar%20un%20servicio."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:opacity-90 text-white font-semibold px-6 py-3 rounded-2xl transition-all shadow-md"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
