import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-primary-dark text-white pt-12 pb-24 md:pb-12">
      <div className="container mx-auto px-4 grid md:grid-cols-3 gap-10">
        <div>
          <Logo variant="light" />
          <p className="mt-4 text-sm text-white/80 leading-relaxed">
            En Ross Service somos especialistas en mantenimiento y reparación de equipos de
            refrigeración, aires acondicionados y electrodomésticos.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-4 border-b border-accent pb-2 inline-block">
            La Empresa
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/nosotros" className="hover:text-accent transition-colors">
                › Sobre Nosotros
              </Link>
            </li>
            <li>
              <Link to="/contacto" className="hover:text-accent transition-colors">
                › Ayuda Técnica
              </Link>
            </li>
            <li>
              <a href="#" className="hover:text-accent transition-colors">
                › Políticas de Privacidad
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-4 border-b border-accent pb-2 inline-block">
            Servicios
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/servicios/neveras" className="hover:text-accent transition-colors">
                › Mantenimiento y Reparación de Refrigeradores
              </Link>
            </li>
            <li>
              <Link to="/servicios/lavadoras" className="hover:text-accent transition-colors">
                › Mantenimiento y Reparación de Lavadoras
              </Link>
            </li>
            <li>
              <Link to="/servicios/secadoras" className="hover:text-accent transition-colors">
                › Mantenimiento y Reparación de Secadoras
              </Link>
            </li>
            <li>
              <Link
                to="/servicios/aire-acondicionado"
                className="hover:text-accent transition-colors"
              >
                › Mantenimiento y Reparación de Aire Acondicionado
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-10 pt-6 border-t border-white/10 text-center text-xs text-white/60">
        © {new Date().getFullYear()} Ross Service. Todos los derechos reservados.
      </div>
    </footer>
  );
}
