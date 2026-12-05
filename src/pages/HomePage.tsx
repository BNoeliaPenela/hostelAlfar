// src/pages/HomePage.tsx
import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "@/components/layout/Sidebar";
import { NAV_ITEMS } from "@/components/layout/navItems";
import { AppHeader } from "@/components/layout/AppHeader";
import { ErrorBoundary } from "@/components/layout/ErrorBoundary";

export default function HomePage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  // El título sale de la sección actual; /home a secas muestra Camas.
  const actual = NAV_ITEMS.find((item) => location.pathname.startsWith(item.to));
  const title = actual?.label ?? "Camas";

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar escritorio */}
      <div className="hidden lg:sticky lg:top-0 lg:block lg:h-screen lg:w-64 lg:shrink-0">
        <Sidebar />
      </div>

      {/* Sidebar móvil */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-opacity duration-200 ${
          isSidebarOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!isSidebarOpen}
      >
        <div className="absolute inset-0 bg-ocean-950/60 backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)} />
        <div
          className={`absolute bottom-0 left-0 top-0 w-72 max-w-[80%] shadow-2xl transform transition-transform duration-200 ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <Sidebar onNavigate={() => setIsSidebarOpen(false)} />
        </div>
      </div>

      {/* Contenido principal */}
      <main className="relative min-w-0 flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
        {/* Franja de color detrás del encabezado */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-br from-cyan-100/70 via-sand to-orange-100/60" />
        <div className="relative">
          <AppHeader title={title} onMenuClick={() => setIsSidebarOpen(true)} />
          <section className="card min-h-[500px] p-4 sm:p-6">
            {/* key: al cambiar de sección se limpia el error */}
            <ErrorBoundary key={location.pathname}>
              <Outlet />
            </ErrorBoundary>
          </section>
        </div>
      </main>
    </div>
  );
}
