export type BedStatus = "libre" | "ocupada" | "limpieza" | "proceso"

export type BedApiStatus = "LIBRE" | "OCUPADA" | "PARA_LIMPIAR" | "EN_PROCESO"

export interface BedData {
    /** Numero visible para la cama (coincide con el layout) */
    id: number
    /** Identificador interno del backend */
    backendId: number
    /** Estado normalizado que usa la UI (lo calcula el backend desde las reservas) */
    status: BedStatus
    /** Estado original devuelto por el backend */
    backendStatus: BedApiStatus
    /** Marca manual de limpieza pendiente */
    needsCleaning?: boolean
    /** Huésped alojado (OCUPADA) o por llegar (EN_PROCESO) */
    guest?: {
        reservationId: number
        name: string
        checkIn: string
        checkOut: string
    }
}
