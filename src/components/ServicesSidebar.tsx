import { Link } from "@tanstack/react-router";

const services = [
  { to: "/servicios/neveras", label: "Mantenimiento y Reparación de Refrigeradores" },
  { to: "/servicios/lavadoras", label: "Mantenimiento y Reparación de Lavadoras" },
  { to: "/servicios/secadoras", label: "Mantenimiento y Reparación de Secadoras" },
  {
    to: "/servicios/aire-acondicionado",
    label: "Mantenimiento y Reparación de Aire Acondicionado",
  },
] as const;

type Props = { activePath: string };

export function ServicesSidebar({ activePath }: Props) {
  return (
    <aside className="bg-white rounded-2xl shadow-md border border-border overflow-hidden">
      <div className="bg-primary-dark text-white font-bold px-5 py-4 text-lg">
        Nuestros Servicios
      </div>
      <ul>
        {services.map((s) => {
          const active = s.to === activePath;
          return (
            <li key={s.to}>
              <Link
                to={s.to}
                className={`block px-5 py-3 text-sm border-b border-border transition-colors ${
                  active
                    ? "bg-accent text-accent-foreground font-bold"
                    : "text-primary-dark hover:bg-secondary"
                }`}
              >
                › {s.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
