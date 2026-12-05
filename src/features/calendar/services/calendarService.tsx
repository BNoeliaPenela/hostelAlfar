// src/features/calendar/services/calendarService.ts
import { addDays, eachDayOfInterval, format, isBefore, parseISO, startOfDay } from "date-fns";
import apiClient from "../../../lib/apiClient";

// Lo que usa el calendario de cada reserva del backend
export interface Reservation {
  id: number;
  estado?: string | null;
  check_in: string; // formato "YYYY-MM-DD HH:MM"
  check_out: string;
  camas_detalle?: { cama_numero: number; cliente_nombre: string }[];
}

export interface DayData {
  date: string;
  occupied: number;
  total: number;
  reservations: {
    name: string;
    bed: number;
    from: string;
    to: string;
  }[];
}

export const calendarService = {
  async fetchReservations(): Promise<Reservation[]> {
    const res = await apiClient.get("/reservas/");
    return res.data;
  },

  // Convierte reservas en un mapa de días -> camas ocupadas + detalle.
  // Cuenta camas (no reservas), ignora canceladas y no-shows, y toma las noches
  // de la estadía: el día del check-out no ocupa la cama (salvo estadías del mismo día).
  mapReservationsByDay(reservations: Reservation[], totalBeds: number = 24): Record<string, DayData> {
    const map: Record<string, DayData> = {};
    const anuladas = new Set(["CANCELADA", "NO_SHOW"]);

    reservations.forEach((r) => {
      if (anuladas.has((r.estado || "").toUpperCase())) return;
      const camas = r.camas_detalle || [];
      if (camas.length === 0) return;

      const checkInDate = startOfDay(parseISO(r.check_in.replace(" ", "T")));
      const checkOutDate = startOfDay(parseISO(r.check_out.replace(" ", "T")));
      const ultimaNoche = addDays(checkOutDate, -1);
      const days = eachDayOfInterval({
        start: checkInDate,
        end: isBefore(ultimaNoche, checkInDate) ? checkInDate : ultimaNoche,
      });

      days.forEach((day) => {
        const dateKey = format(day, "yyyy-MM-dd");
        if (!map[dateKey]) {
          map[dateKey] = { date: dateKey, occupied: 0, total: totalBeds, reservations: [] };
        }
        camas.forEach((c) => {
          map[dateKey].occupied += 1;
          map[dateKey].reservations.push({
            name: c.cliente_nombre,
            bed: c.cama_numero,
            from: r.check_in,
            to: r.check_out,
          });
        });
      });
    });

    return map;
  },
};
