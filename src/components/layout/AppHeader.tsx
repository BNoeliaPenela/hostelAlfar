// encabezado reutilizable para las distintas páginas del panel
import { LogOut, Menu } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

interface AppHeaderProps {
  title: string;
  onMenuClick?: () => void;
}

const capitalizar = (texto: string) => texto.charAt(0).toUpperCase() + texto.slice(1);

export const AppHeader = ({ title, onMenuClick }: AppHeaderProps) => {
  const { logout } = useAuth();
  const hoy = capitalizar(
    new Date().toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" })
  );

  return (
    <header className="mb-6 flex items-center justify-between gap-4">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          className="rounded-xl bg-card p-2.5 shadow-sm ring-1 ring-border hover:bg-accent focus:outline-none focus:ring-2 focus:ring-ring lg:hidden"
          aria-label="Abrir menú"
          onClick={onMenuClick}
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="min-w-0">
          <p className="text-xs font-medium text-muted-foreground">{hoy}</p>
          <h2 className="truncate text-xl font-extrabold tracking-tight text-ocean-900 lg:text-2xl">{title}</h2>
        </div>
      </div>

      <button
        className="inline-flex items-center gap-2 rounded-xl bg-ocean-900 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-ocean-900/20 transition-colors hover:bg-ocean-800"
        onClick={logout}
      >
        <LogOut className="h-4 w-4" />
        <span className="hidden sm:inline">Cerrar sesión</span>
      </button>
    </header>
  );
};
