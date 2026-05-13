import { createFileRoute, Link } from "@tanstack/react-router";
import { HeroSlider } from "@/components/HeroSlider";
import acUnit from "@/assets/ac-unit.jpg";
import washerRepair from "@/assets/washer-repair.jpg";
import openFridge from "@/assets/open-fridge.jpg";
import dryerFix from "@/assets/dryer-fix.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ross Service — Reparación de Electrodomésticos en New Jersey" },
      {
        name: "description",
        content:
          "Servicio técnico de emergencia en refrigeración, aires acondicionados, lavadoras y secadoras.",
      },
    ],
  }),
  component: HomePage,
});

const services = [
  {
    to: "/servicios/aire-acondicionado",
    title: "Aire Acondicionado",
    image: acUnit,
    text: "Mantén tu hogar fresco con instalación, mantenimiento y reparación de equipos split por técnicos certificados.",
  },
  {
    to: "/servicios/lavadoras",
    title: "Lavadoras",
    image: washerRepair,
    text: "Soluciones rápidas y duraderas para tu lavadora, con repuestos de calidad y diagnóstico transparente.",
  },
  {
    to: "/servicios/neveras",
    title: "Refrigeración",
    image: openFridge,
    text: "Especialistas en refrigeración residencial y comercial. Equipos como nuevos, listos para muchos años más.",
  },
  {
    to: "/servicios/secadoras",
    title: "Secadoras",
    image: dryerFix,
    text: "Mantenimiento preventivo y reparación para un secado eficiente, silencioso y seguro en cada ciclo.",
  },
] as const;

const reasons = [
  {
    icon: "🏅",
    title: "Garantía en Nuestro Servicio",
    text: "Trabajos transparentes y bien realizados, sin intermediarios que encarezcan el servicio.",
  },
  {
    icon: "🚚",
    title: "Servicio a Domicilio",
    text: "Nuestro equipo móvil express te ofrece soporte en tu hogar o local, sin traslados molestos.",
  },
  {
    icon: "⚡",
    title: "Rapidez y Seriedad",
    text: "Diagnóstico inmediato y soluciones técnicas eficientes con el respaldo de Ross Service.",
  },
  {
    icon: "💳",
    title: "Aceptamos Tarjetas",
    text: "Paga fácil y seguro con tarjetas de crédito, débito y transferencias bancarias.",
  },
] as const;

const stats = [
  { value: "+20", label: "Años de experiencia" },
  { value: "5.000+", label: "Servicios completados" },
  { value: "100%", label: "Garantía en cada visita" },
] as const;

function HomePage() {
  return (
    <>
      <HeroSlider />

      {/* Stats strip */}
      <section className="relative -mt-10 z-20">
        <div className="container mx-auto px-4">
          <div className="glass-card rounded-3xl px-6 md:px-10 py-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-serif text-3xl md:text-4xl font-bold text-gradient">
                  {s.value}
                </div>
                <div className="mt-1 text-xs md:text-sm text-muted-foreground font-medium">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="bg-brand-gradient text-white py-24 md:py-28 relative overflow-hidden mt-16">
        <div className="pointer-events-none absolute -top-32 -right-20 w-[28rem] h-[28rem] rounded-full bg-white/5 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-20 w-[32rem] h-[32rem] rounded-full bg-accent/20 blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-dark text-xs font-semibold tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              ¿Por qué elegirnos?
            </span>
            <h2 className="mt-5 font-serif text-4xl md:text-5xl font-semibold leading-tight">
              Excelencia técnica con <em className="not-italic text-accent">trato cercano</em>
            </h2>
            <p className="mt-5 text-lg text-white/80 leading-relaxed">
              En Ross Service combinamos experiencia, transparencia y rapidez para ofrecerte la mejor
              atención en cada servicio que realizamos.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {reasons.map((r) => (
              <div
                key={r.title}
                className="glass-dark rounded-3xl p-7 text-center hover:bg-white/15 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-white/30 to-white/5 flex items-center justify-center text-3xl ring-1 ring-white/30">
                  {r.icon}
                </div>
                <h3 className="mt-5 font-serif text-xl font-semibold">{r.title}</h3>
                <p className="mt-2 text-sm text-white/80 leading-relaxed">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services cards */}
      <section className="py-24 md:py-28 bg-mesh-light relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-xs font-semibold text-primary-dark tracking-wider uppercase">
              Nuestros servicios
            </span>
            <h2 className="mt-5 font-serif text-4xl md:text-5xl font-semibold text-primary-dark leading-tight">
              Soluciones integrales para tu <span className="text-gradient">hogar y negocio</span>
            </h2>
            <p className="mt-5 text-muted-foreground text-lg">
              Atendemos toda la línea blanca y sistemas de climatización con técnicos especializados.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <Link
                key={s.to}
                to={s.to}
                className="group glass-card rounded-3xl overflow-hidden hover:shadow-elegant transition-all duration-500 hover:-translate-y-1 flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/70 via-primary-dark/10 to-transparent" />
                  <h3 className="absolute bottom-4 left-5 right-5 font-serif text-xl font-semibold text-white">
                    {s.title}
                  </h3>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">{s.text}</p>
                  <span className="inline-flex items-center gap-1 mt-4 text-accent font-semibold text-sm group-hover:gap-2 transition-all">
                    Saber más <span>→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Closing band */}
      <section className="bg-brand-gradient text-white py-24 relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[40rem] h-[40rem] rounded-full bg-accent/20 blur-3xl" />
        <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
          <h2 className="font-serif text-4xl md:text-5xl font-semibold leading-tight">
            ¿Listo para una <em className="not-italic text-accent">solución experta?</em>
          </h2>
          <p className="mt-5 text-lg text-white/80 leading-relaxed">
            Agenda tu visita técnica hoy mismo. Atención rápida, garantía y tranquilidad total.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contacto"
              className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-accent-foreground font-semibold px-8 py-4 rounded-2xl transition-all shadow-glow hover:-translate-y-0.5"
            >
              Solicitar servicio →
            </Link>
            <a
              href="tel:+56983619405"
              className="inline-flex items-center gap-2 glass-dark hover:bg-white/15 text-white font-semibold px-8 py-4 rounded-2xl transition-all"
            >
              ☎ +56 9 8361 9405
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
