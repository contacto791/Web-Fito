import { createFileRoute } from "@tanstack/react-router";
import { PageBanner } from "@/components/PageBanner";
import { ContactForm } from "@/components/ContactForm";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto — Ross Service" },
      {
        name: "description",
        content:
          "Contáctanos para servicios de reparación y mantenimiento de refrigeración, aires acondicionados y electrodomésticos.",
      },
      { property: "og:title", content: "Contacto — Ross Service" },
      {
        property: "og:description",
        content: "Llámanos al +56 9 8361 9405 o envíanos un mensaje.",
      },
    ],
  }),
  component: ContactoPage,
});

function ContactoPage() {
  return (
    <>
      <PageBanner title="Contáctenos" />

      <section className="container mx-auto px-4 py-16 grid lg:grid-cols-2 gap-10">
        <div className="bg-brand-gradient text-white rounded-2xl p-8 md:p-10 shadow-xl relative overflow-hidden">
          <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-white/5" />
          <div className="relative z-10">
            <h2 className="text-2xl md:text-3xl font-extrabold">
              Ponte en contacto con Ross Service
            </h2>
            <div className="h-1 w-20 bg-accent rounded-full mt-3 mb-6" />
            <p className="text-white/90 leading-relaxed">
              Solicita nuestros servicios de mantenimiento y reparación de equipos de
              refrigeración, aires acondicionados y electrodomésticos.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-4">
                <div className="bg-accent rounded-full p-3 text-xl shrink-0">📞</div>
                <div>
                  <div className="font-bold">Teléfono</div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <a href="tel:+56983619405" className="text-white/90 hover:text-accent">
                      +56 9 8361 9405
                    </a>
                    <a
                      href="https://wa.me/56983619405?text=Hola%20Ross%20Service%2C%20quisiera%20solicitar%20informaci%C3%B3n%20sobre%20sus%20servicios."
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp"
                      className="inline-flex items-center justify-center bg-[#25D366] rounded-full p-1.5 hover:scale-110 transition-transform shadow-md"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-4 h-4">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-accent rounded-full p-3 text-xl shrink-0">✉</div>
                <div>
                  <div className="font-bold">Email</div>
                  <a
                    href="mailto:contacto@rossservice.net"
                    className="text-white/90 hover:text-accent break-all"
                  >
                    contacto@rossservice.net
                  </a>
                </div>
              </div>

              <a
                href="https://wa.me/56983619405?text=Hola%20Ross%20Service%2C%20quisiera%20solicitar%20informaci%C3%B3n%20sobre%20sus%20servicios."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="bg-[#25D366] rounded-full p-3 shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="white"
                    className="w-6 h-6"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                </div>
                <div>
                  <div className="font-bold">WhatsApp</div>
                  <span className="block text-white/90 group-hover:text-accent">
                    Escríbenos ahora
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-primary-dark">
              Formulario de Contacto
            </h2>
            <div className="h-1 w-20 bg-accent rounded-full mt-3 mb-4" />
            <p className="text-muted-foreground">
              Puedes contactarte con nosotros a través del siguiente formulario:
            </p>
          </div>
          <ContactForm />

          <div className="bg-white border border-border rounded-2xl p-6 shadow-md">
            <div className="flex items-center gap-3">
              <div className="text-3xl">🕐</div>
              <h3 className="text-xl font-extrabold text-primary-dark">Horarios de Atención</h3>
            </div>
            <ul className="mt-4 space-y-2 text-muted-foreground">
              <li>
                <span className="font-bold text-foreground">Lunes a Viernes:</span> 9:00 a 18:00 hrs
              </li>
              <li>
                <span className="font-bold text-foreground">Sábados:</span> 9:00 a 13:00 hrs
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
