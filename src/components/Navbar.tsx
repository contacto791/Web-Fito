import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Logo } from "./Logo";

const services = [
  { to: "/servicios/neveras", label: "Mantenimiento y Reparación de Refrigeradores" },
  { to: "/servicios/lavadoras", label: "Mantenimiento y Reparación de Lavadoras" },
  { to: "/servicios/secadoras", label: "Mantenimiento y Reparación de Secadoras" },
  {
    to: "/servicios/aire-acondicionado",
    label: "Mantenimiento y Reparación de Aire Acondicionado",
  },
] as const;

const navItems = [
  { to: "/", label: "INICIO" },
  { to: "/nosotros", label: "NOSOTROS" },
  { to: "/portafolio", label: "PORTAFOLIO" },
  { to: "/contacto", label: "CONTACTO" },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const location = useLocation();

  const isActive = (to: string) =>
    to === "/" ? location.pathname === "/" : location.pathname.startsWith(to);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Top bar */}
      <div className="bg-primary-dark text-white text-xs">
        <div className="container mx-auto px-4 py-2 flex items-center justify-center">
          <a
            href="mailto:contacto@rossservice.net"
            className="hover:text-accent transition-colors truncate"
          >
            ✉ contacto@rossservice.net
          </a>
        </div>
      </div>

      {/* Main navbar */}
      <div className="bg-white/85 backdrop-blur-xl border-b border-white/50 shadow-soft">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <Link to="/" className="shrink-0">
            <Logo />
          </Link>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+56983619405"
              className="flex items-center gap-2 text-primary font-bold text-lg hover:text-accent transition-colors"
            >
              <span>☎</span>
              <span>+56 9 8361 9405</span>
            </a>
            <a
              href="https://wa.me/56983619405?text=Hola%20Ross%20Service%2C%20quisiera%20solicitar%20informaci%C3%B3n%20sobre%20sus%20servicios."
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="bg-[#25D366] hover:scale-110 transition-transform rounded-full p-2 shadow-md"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
            </a>
          </div>

          <a
            href="tel:+56983619405"
            className="hidden md:inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-accent-foreground font-bold px-5 py-3 rounded-full transition-colors shadow-md"
          >
            ¡Agenda tu cita! 🚐
          </a>

          <button
            className="md:hidden text-primary p-2"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menu"
          >
            <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              {mobileOpen ? (
                <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>

        {/* Desktop nav links */}
        <nav className="hidden md:block border-t border-border">
          <div className="container mx-auto px-4 flex items-center justify-center gap-8 py-3 text-sm font-semibold">
            {navItems.slice(0, 2).map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`hover:text-accent transition-colors ${
                  isActive(item.to) ? "text-accent" : "text-primary-dark"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                onClick={() => setServicesOpen((v) => !v)}
                className={`hover:text-accent transition-colors flex items-center gap-1 ${
                  location.pathname.startsWith("/servicios") ? "text-accent" : "text-primary-dark"
                }`}
              >
                SERVICIOS <span className="text-xs">▾</span>
              </button>
              {servicesOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-80">
                  <div className="bg-white rounded-lg shadow-xl border border-border overflow-hidden">
                    {services.map((s) => (
                      <Link
                        key={s.to}
                        to={s.to}
                        onClick={() => setServicesOpen(false)}
                        className={`block px-4 py-3 text-sm hover:bg-secondary transition-colors ${
                          isActive(s.to) ? "text-accent font-bold" : "text-primary-dark"
                        }`}
                      >
                        {s.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {navItems.slice(2).map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`hover:text-accent transition-colors ${
                  isActive(item.to) ? "text-accent" : "text-primary-dark"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>

        {/* Mobile menu */}
        {mobileOpen && (
          <nav className="md:hidden bg-white border-t border-border">
            <div className="px-4 py-3 space-y-1 text-sm font-semibold">
              {navItems.slice(0, 2).map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={`block py-2 ${isActive(item.to) ? "text-accent" : "text-primary-dark"}`}
                >
                  {item.label}
                </Link>
              ))}
              <button
                onClick={() => setMobileServicesOpen((v) => !v)}
                className={`w-full text-left py-2 flex items-center justify-between ${
                  location.pathname.startsWith("/servicios") ? "text-accent" : "text-primary-dark"
                }`}
              >
                SERVICIOS <span>{mobileServicesOpen ? "▴" : "▾"}</span>
              </button>
              {mobileServicesOpen && (
                <div className="pl-4 space-y-1 border-l-2 border-accent">
                  {services.map((s) => (
                    <Link
                      key={s.to}
                      to={s.to}
                      onClick={() => setMobileOpen(false)}
                      className={`block py-2 text-xs ${
                        isActive(s.to) ? "text-accent" : "text-primary-dark"
                      }`}
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              )}
              {navItems.slice(2).map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={`block py-2 ${isActive(item.to) ? "text-accent" : "text-primary-dark"}`}
                >
                  {item.label}
                </Link>
              ))}
              <a
                href="tel:+56983619405"
                className="block mt-3 bg-accent text-accent-foreground text-center font-bold py-3 rounded-full"
              >
                ¡Agenda tu cita! 🚐
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
