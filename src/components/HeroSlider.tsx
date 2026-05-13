import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import commercialFridge from "@/assets/commercial-fridge.jpg";
import homeFridge from "@/assets/home-fridge.jpg";
import miniSplit from "@/assets/split-wall-ac.jpg";
import washerDryerTech from "@/assets/washer-dryer-tech.jpg";

const slides = [
  {
    title: "Soporte técnico en refrigeración comercial",
    image: commercialFridge,
    badges: ["Reparación", "Mantenimiento", "Garantía", "Servicio Express"],
  },
  {
    title: "Soporte técnico en refrigeración doméstica",
    image: homeFridge,
    badges: ["Reparación", "Servicio Express", "Garantía"],
  },
  {
    title: "Soporte técnico en aire acondicionado",
    image: miniSplit,
    badges: ["Instalación", "Mantenimiento", "Reparación"],
  },
  {
    title: "Soporte técnico en lavadoras y secadoras",
    image: washerDryerTech,
    badges: ["Lavadoras", "Secadoras", "Reparación"],
  },
] as const;

export function HeroSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(id);
  }, []);

  const slide = slides[index];

  return (
    <section className="relative bg-hero-gradient overflow-hidden pt-10 pb-20">
      {/* Decorative blurred orbs */}
      <div className="pointer-events-none absolute -top-40 -right-32 w-[28rem] h-[28rem] rounded-full bg-primary-light/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 w-[32rem] h-[32rem] rounded-full bg-accent/20 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 right-1/4 w-40 h-40 rounded-full bg-primary/10 blur-2xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-5 gap-10 items-center min-h-[540px]">
          <div className="space-y-7 order-2 md:order-1 md:col-span-3 relative z-10">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-primary-dark leading-[1.05] tracking-tight">
              {slide.title.split(" ").slice(0, -2).join(" ")}{" "}
              <span className="text-gradient">
                {slide.title.split(" ").slice(-2).join(" ")}
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              Diagnóstico transparente, reparaciones rápidas y garantía en cada visita.
              Soluciones técnicas a domicilio que devuelven la tranquilidad a tu hogar y negocio.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 bg-primary-dark hover:bg-primary text-white font-semibold px-7 py-4 rounded-2xl text-base transition-all shadow-elegant hover:shadow-glow hover:-translate-y-0.5"
              >
                Solicitar visita técnica →
              </Link>
              <a
                href="tel:+56983619405"
                className="inline-flex items-center gap-2 glass-card hover:bg-white text-primary-dark font-semibold px-7 py-4 rounded-2xl text-base transition-all"
              >
                ☎ +56 9 8361 9405
              </a>
            </div>
          </div>

          <div className="order-1 md:order-2 md:col-span-2 relative flex justify-center">
            <div className="relative w-full max-w-sm aspect-square">
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent/40 via-primary/30 to-primary-light/40 blur-2xl scale-110" />
              <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden shadow-elegant ring-1 ring-white/40">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover transition-transform duration-700"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/40 via-transparent to-transparent" />
              </div>
              {slide.badges.slice(0, 4).map((b, i) => {
                const positions = [
                  "top-4 -left-3 md:-left-6",
                  "top-1/4 -right-3 md:-right-6",
                  "bottom-1/4 -left-3 md:-left-6",
                  "bottom-4 -right-3 md:-right-6",
                ];
                return (
                  <div
                    key={b}
                    className={`absolute ${positions[i]} glass-card text-primary-dark text-xs font-bold px-3 py-2 rounded-full shadow-soft`}
                  >
                    {b}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-center gap-6">
          <button
            onClick={() => setIndex((i) => (i - 1 + slides.length) % slides.length)}
            className="glass-card hover:bg-white text-primary-dark w-11 h-11 rounded-full font-bold transition-all hover:-translate-y-0.5"
            aria-label="Anterior"
          >
            ‹
          </button>
          <div className="flex gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-10 bg-primary-dark" : "w-2 bg-primary/25"
                }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={() => setIndex((i) => (i + 1) % slides.length)}
            className="glass-card hover:bg-white text-primary-dark w-11 h-11 rounded-full font-bold transition-all hover:-translate-y-0.5"
            aria-label="Siguiente"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
