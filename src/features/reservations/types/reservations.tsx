export interface reservation {
  id: number
  checkIn: Date
  checkOut: Date
  status: "activa" | "completada" | "cancelada" | "en_progreso"|"ocupada"
  guests: number
  guestDetails: GuestData[]
  realCheckInDateTime?: Date | null  // Fecha/hora real del check-in
  realCheckOutDateTime?: Date | null  // Fecha/hora real del check-out
  notas?: string
}
export interface GuestData {
  name: string
  lastName: string
  dni: string
  email: string
  telefono: string
  direccion: string
  origin: string
  license: string
  notes: string
  breakfast?: boolean
  bedNumber: number | null
}   

export interface AvailableBed {
  bedNumber: number
  isAvailable: boolean
}
