import { Outlet, createRootRoute, HeadContent, Scripts, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StickyMobileBar } from "@/components/StickyMobileBar";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 pt-32">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-primary-dark">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Página no encontrada</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          La página que buscas no existe o fue movida.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-foreground hover:bg-accent-hover"
          >
            Ir al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Ross Service — Reparación de Refrigeración y Electrodomésticos en NJ" },
      {
        name: "description",
        content:
          "Servicio técnico especializado en refrigeración, aires acondicionados, lavadoras y secadoras. Atención de emergencia.",
      },
      { property: "og:title", content: "Ross Service — Reparación de Refrigeración y Electrodomésticos en NJ" },
      {
        property: "og:description",
        content: "Reparación y mantenimiento de electrodomésticos en New Jersey.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "Ross Service — Reparación de Refrigeración y Electrodomésticos en NJ" },
      { name: "description", content: "A professional Spanish-language website for refrigeration and appliance repair services." },
      { property: "og:description", content: "A professional Spanish-language website for refrigeration and appliance repair services." },
      { name: "twitter:description", content: "A professional Spanish-language website for refrigeration and appliance repair services." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/2ddb7293-a057-499b-beac-1718ad28c0ad/id-preview-bb2f7a03--55896a0b-8f73-43a7-89e2-57c83a7f078e.lovable.app-1776738061727.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/2ddb7293-a057-499b-beac-1718ad28c0ad/id-preview-bb2f7a03--55896a0b-8f73-43a7-89e2-57c83a7f078e.lovable.app-1776738061727.png" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-[140px] md:pt-[200px]">
        <Outlet />
      </main>
      <Footer />
      <StickyMobileBar />
    </div>
  );
}
