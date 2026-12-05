import apiClient from "../../../lib/apiClient"
import type { BedApiStatus, BedData, BedStatus } from "../types/beds"

type ReservaActual = {
  reserva_id: number
  estado: string
  cliente_nombre: string
  /** "YYYY-MM-DD HH:MM" en hora local del hostel */
  check_in: string
  check_out: string
}

type BedApiModel = {
  id: number
  numero: number
  estado: BedApiStatus
  estado_actual?: BedApiStatus
  necesita_limpieza?: boolean
  reserva_actual?: ReservaActual | null
}

const API_TO_UI_STATUS: Record<BedApiStatus, BedStatus> = {
  LIBRE: "libre",
  OCUPADA: "ocupada",
  PARA_LIMPIAR: "limpieza",
  EN_PROCESO: "proceso",
}

/** "2026-12-04 15:00" -> "04/12 15:00" */
const formatShort = (value: string) => {
  const m = value.match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/)
  return m ? `${m[3]}/${m[2]} ${m[4]}:${m[5]}` : value
}

// El estado lo calcula el backend a partir de las reservas; acá solo se traduce.
const mapBedFromApi = (bed: BedApiModel): BedData => {
  const rawStatus = bed.estado_actual ?? bed.estado
  const r = bed.reserva_actual
  return {
    id: bed.numero,
    backendId: bed.id,
    status: API_TO_UI_STATUS[rawStatus] ?? "libre",
    backendStatus: rawStatus,
    needsCleaning: Boolean(bed.necesita_limpieza),
    guest: r
      ? {
          reservationId: r.reserva_id,
          name: r.cliente_nombre,
          checkIn: formatShort(r.check_in),
          checkOut: formatShort(r.check_out),
        }
      : undefined,
  }
}

export const fetchBeds = async (): Promise<BedData[]> => {
  const { data } = await apiClient.get<BedApiModel[]>("camas/")
  return (Array.isArray(data) ? data : []).map(mapBedFromApi).sort((a, b) => a.id - b.id)
}

export const cleanBed = async (backendId: number): Promise<BedData> => {
  const { data } = await apiClient.post<{ cama: BedApiModel }>(`camas/${backendId}/limpiar/`)
  return mapBedFromApi(data.cama)
}

export const markBedForCleaning = async (backendId: number): Promise<BedData> => {
  const { data } = await apiClient.post<{ cama: BedApiModel }>(`camas/${backendId}/marcar-para-limpiar/`)
  return mapBedFromApi(data.cama)
}
