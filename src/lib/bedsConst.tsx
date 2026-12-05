// El primer token de cada valor es el color base (se usa también para los puntos de la leyenda).
export const statusColors = {
    libre: "bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/30",
    ocupada: "bg-coral hover:bg-coral-dark shadow-coral/30",
    limpieza: "bg-amber-400 hover:bg-amber-500 shadow-amber-400/30",
    proceso: "bg-sea hover:bg-primary shadow-sea/30",
}

// Fondo suave por estado, para tarjetas de resumen y etiquetas.
export const statusSoftColors = {
    libre: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    ocupada: "bg-orange-50 text-coral-dark ring-orange-200",
    limpieza: "bg-amber-50 text-amber-700 ring-amber-200",
    proceso: "bg-cyan-50 text-primary ring-cyan-200",
}

export const statusLabels = {
    libre: "Libre",
    ocupada: "Ocupada",
    limpieza: "Para Limpiar",
    proceso: "En Proceso",
}

// Configuración escalable del layout del hostel
export const HOSTEL_LAYOUT = [
    { sectionId: 1, bunkBeds: 2, startBedId: 1 },   // Sección 1: 2 cuchetas (camas 1-4)
    { sectionId: 2, bunkBeds: 4, startBedId: 5 },   // Sección 2: 4 cuchetas (camas 5-12)  
    { sectionId: 3, bunkBeds: 4, startBedId: 13 },  // Sección 3: 4 cuchetas (camas 13-20)
    { sectionId: 4, bunkBeds: 2, startBedId: 21 },  // Sección 4: 2 cuchetas (camas 21-24)
]

// Lista de nombres realistas para huéspedes
export const GUEST_NAMES = [
    "Ana García", "Carlos López", "María Rodriguez", "Juan Pérez", "Laura Martín",
    "Diego Silva", "Carmen Ruiz", "Fernando Castro", "Elena Morales", "Roberto Díaz",
    "Patricia Vega", "Miguel Torres", "Sofía Herrera", "Andrés Jiménez", "Valentina Cruz",
    "Gabriel Mendez", "Lucía Vargas", "Mateo Ramos", "Isabella Santos", "Nicolás Flores",
    "Camila Ortiz", "Santiago Reyes", "Martina Guzmán", "Tomás Guerrero"
]