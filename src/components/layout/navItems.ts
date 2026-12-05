import { BedDouble, CalendarDays, CalendarRange, BarChart3, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

// Secciones del panel (las usan el menú lateral y el título del encabezado).
export const NAV_ITEMS: { to: string; label: string; icon: LucideIcon }[] = [
  { to: "/home/camas", label: "Camas", icon: BedDouble },
  { to: "/home/reservas", label: "Reservas", icon: CalendarRange },
  { to: "/home/calendario", label: "Calendario", icon: CalendarDays },
  { to: "/home/huespedes", label: "Huéspedes", icon: Users },
  { to: "/home/reportes", label: "Reportes", icon: BarChart3 },
];
