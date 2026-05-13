import { createFileRoute } from "@tanstack/react-router";
import { PageBanner } from "@/components/PageBanner";
import puertoMontt from "@/assets/puerto-montt.jpg";

export const Route = createFileRoute("/nosotros")({
  head: () => ({
    meta: [
      { title: "Nosotros — Ross Service" },
      {
        name: "description",
        content:
          "Conoce la historia, misión y visión de Ross Service, especialistas en reparación de electrodomésticos y refrigeración en New Jersey.",
      },
      { property: "og:title", content: "Nosotros — Ross Service" },
      {
        property: "og:description",
        content: "Familia, principios y profesionalismo al servicio de tu hogar.",
      },
    ],
  }),
  component: NosotrosPage,
});

function NosotrosPage() {
  return (
    <>
      <PageBanner title="Ross Service" />

      <section className="container mx-auto px-4 py-16 max-w-5xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary-dark">
            Nuestra Historia
          </h2>
          <div className="h-1 w-20 bg-accent rounded-full mx-auto mt-3" />
        </div>

        <div className="space-y-5 text-muted-foreground leading-relaxed text-lg">
          <p>
            Somos una empresa familiar con base en <strong>Puerto Montt</strong>, impulsada por
            sueños, metas y el compromiso de crecer cada día junto a nuestra comunidad.
          </p>
          <p>
            A lo largo de nuestro camino, hemos enfrentado diversas adversidades que no solo nos
            desafiaron, sino que también nos enseñaron y fortalecieron. Gracias a ellas, hoy
            tenemos una visión clara: entregar un servicio basado en la calidad, la rapidez y la
            confianza para cada uno de nuestros clientes en Puerto Montt y sus alrededores.
          </p>
          <p>
            Nuestros principios y valores cristianos son el pilar fundamental de nuestro
            trabajo. Nos guían a actuar con honestidad, responsabilidad y profesionalismo en
            cada servicio que realizamos.
          </p>
        </div>

        <div className="my-12">
          <img
            src={puertoMontt}
            alt="Vista panorámica nocturna de Puerto Montt, ciudad donde opera Ross Service"
            loading="lazy"
            width={1920}
            height={600}
            className="rounded-2xl shadow-lg w-full h-72 md:h-96 object-cover"
          />
          <p className="text-center text-sm text-muted-foreground mt-3 italic">
            Puerto Montt — nuestra ciudad y el corazón de Ross Service.
          </p>
        </div>

        <p className="text-muted-foreground leading-relaxed text-lg">
          Ross Service comenzó enfocado en la reparación de electrodomésticos de uso
          domiciliario. Con el tiempo, y entendiendo las necesidades de nuestros clientes,
          ampliamos nuestros servicios hacia la refrigeración comercial y el aire acondicionado.
          Nuestro propósito es brindar un servicio de excelencia, caracterizado por la
          transparencia en el diagnóstico, el cumplimiento en los tiempos de reparación y un
          trato cercano que genere confianza.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mt-16">
          <div className="bg-secondary rounded-2xl p-8 text-center shadow-md">
            <div className="text-5xl mb-3">🎯</div>
            <h3 className="text-2xl font-extrabold text-primary-dark">Nuestra Misión</h3>
            <div className="h-1 w-16 bg-accent rounded-full mx-auto my-3" />
            <p className="text-muted-foreground leading-relaxed">
              Brindar servicios de reparación, mantenimiento e instalación en refrigeración,
              aire acondicionado y electrodomésticos, entregando soluciones eficientes,
              transparentes y de calidad. Nos comprometemos a trabajar con honestidad,
              responsabilidad y profesionalismo, guiados por nuestros valores cristianos, para
              generar confianza y satisfacción en cada cliente.
            </p>
          </div>
          <div className="bg-secondary rounded-2xl p-8 text-center shadow-md">
            <div className="text-5xl mb-3">👁</div>
            <h3 className="text-2xl font-extrabold text-primary-dark">Nuestra Visión</h3>
            <div className="h-1 w-16 bg-accent rounded-full mx-auto my-3" />
            <p className="text-muted-foreground leading-relaxed">
              Ser una empresa reconocida y recomendada en el rubro de la refrigeración y
              electrodomésticos, destacando por la excelencia en el servicio, la rapidez en la
              atención y la confianza que generamos en nuestros clientes, creciendo de manera
              sostenida y ampliando nuestras soluciones a nivel domiciliario y comercial.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
