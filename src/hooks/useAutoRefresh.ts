import { useEffect, useRef } from "react"

/**
 * Intervalos de refresco automático. Con 2–3 recepcionistas, lo que haga uno
 * aparece en la pantalla del otro en como mucho estos segundos (o al instante
 * al volver a la pestaña). La protección real contra reservas superpuestas está
 * en el backend; esto es para que la información en pantalla no quede vieja.
 */
export const REFRESH_MS = {
  beds: 5_000,
  reservations: 10_000,
  availableBeds: 10_000,
} as const

/**
 * Ejecuta `refresh` cada `intervalMs` mientras la pestaña está visible, y de
 * inmediato cuando el usuario vuelve a la pestaña o a la ventana. Nunca corre
 * dos refrescos superpuestos.
 */
export function useAutoRefresh(refresh: () => unknown, intervalMs: number, enabled = true) {
  const refreshRef = useRef(refresh)
  useEffect(() => {
    refreshRef.current = refresh
  })

  useEffect(() => {
    if (!enabled) return
    let running = false
    const tick = async () => {
      if (running || document.visibilityState !== "visible") return
      running = true
      try {
        await refreshRef.current()
      } catch {
        // cada pantalla maneja sus propios errores; el próximo tick reintenta
      } finally {
        running = false
      }
    }
    const onVisible = () => {
      if (document.visibilityState === "visible") void tick()
    }

    const id = window.setInterval(tick, intervalMs)
    document.addEventListener("visibilitychange", onVisible)
    window.addEventListener("focus", onVisible)
    return () => {
      window.clearInterval(id)
      document.removeEventListener("visibilitychange", onVisible)
      window.removeEventListener("focus", onVisible)
    }
  }, [intervalMs, enabled])
}
