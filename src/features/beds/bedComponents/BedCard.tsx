import { Bed, User } from "lucide-react"
import type { BedData } from "../types/beds"
import { statusColors, statusLabels } from "../../../lib/bedsConst"

export const BedCard = ({ bed, onClick }: { bed: BedData, onClick: (bed: BedData) => void }) => {
    const isInteractive = bed.backendId > 0
    const statusClass = isInteractive
        ? `${statusColors[bed.status]} text-white shadow-lg hover:-translate-y-0.5 hover:shadow-xl cursor-pointer`
        : "bg-muted text-muted-foreground cursor-default opacity-70"

    const handleClick = () => {
        if (!isInteractive) return
        onClick(bed)
    }

    return (
        <button
            type="button"
            disabled={!isInteractive}
            onClick={handleClick}
            title={isInteractive ? `Cama ${bed.id} · ${statusLabels[bed.status]}` : undefined}
            className={`relative flex h-16 w-16 flex-col items-center justify-center rounded-2xl p-2 sm:p-3 transition-all duration-150 focus:outline-none focus-visible:ring-4 focus-visible:ring-ring/40 sm:h-[4.5rem] sm:w-[4.5rem] xl:h-20 xl:w-20 ${statusClass}`}
        >
            {/* Reflejo sutil para dar volumen */}
            <span className="pointer-events-none absolute inset-x-2 top-1 h-1/3 rounded-xl bg-white/15" />
            <Bed className="relative mb-1 h-6 w-6 xl:h-7 xl:w-7" />
            <span className="relative text-sm font-extrabold tracking-tight sm:text-base">C{bed.id}</span>
            {bed.guest && isInteractive && (
                <span className="absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-white text-ocean-900 shadow-md ring-2 ring-white">
                    <User className="h-3.5 w-3.5" />
                </span>
            )}
        </button>
    )
}
