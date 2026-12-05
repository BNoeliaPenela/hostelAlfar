import { NavLink } from "react-router-dom";
import { Waves } from "lucide-react";
import { NAV_ITEMS } from "./navItems";

interface SidebarProps {
  onNavigate?: () => void;
}

export default function Sidebar({ onNavigate }: SidebarProps) {
  return (
    <aside className="relative flex h-full min-h-screen w-full flex-col overflow-hidden bg-gradient-to-b from-ocean-900 via-ocean-900 to-ocean-950 p-4 text-white lg:w-64">
      {/* Brillo decorativo tipo atardecer */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-coral/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-sea/20 blur-3xl" />

      <div className="relative mb-8 flex items-center gap-3 px-2 pt-2">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-coral to-sun shadow-lg shadow-coral/30">
          <Waves className="h-6 w-6 text-white" />
        </div>
        <div className="leading-tight">
          <h1 className="text-lg font-extrabold tracking-tight">Hostel Alfar</h1>
          <p className="text-xs text-cyan-100/70">Mar del Plata</p>
        </div>
      </div>

      <nav className="relative flex flex-col gap-1">
        <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-widest text-cyan-100/50">Gestión</p>
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onNavigate}
            className={({ isActive }) =>
              `group flex items-center gap-3 rounded-xl px-3 py-3 text-base font-medium transition-all lg:py-2.5 lg:text-sm ${
                isActive
                  ? "bg-white/12 text-white shadow-inner ring-1 ring-white/15"
                  : "text-cyan-50/75 hover:bg-white/8 hover:text-white"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                    isActive ? "bg-coral text-white shadow-md shadow-coral/40" : "bg-white/5 text-cyan-100 group-hover:bg-white/10"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="relative mt-auto rounded-xl bg-white/5 p-3 text-xs text-cyan-100/70 ring-1 ring-white/10">
        <p className="font-semibold text-white">Recepción</p>
        <p>Los estados de las camas se actualizan solos.</p>
      </div>
    </aside>
  );
}
