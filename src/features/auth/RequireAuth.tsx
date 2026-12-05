import { useEffect, type ReactNode } from "react"
import { Navigate, useLocation, useNavigate } from "react-router-dom"
import { SESSION_EXPIRED_EVENT } from "@/lib/apiClient"
import { authService } from "./services/authService"

/**
 * Protege las rutas internas: sin sesión redirige al login, y si la sesión
 * vence mientras se usa la app (no se pudo renovar el token) también.
 */
export function RequireAuth({ children }: { children: ReactNode }) {
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onExpired = () => navigate("/login", { replace: true, state: { expired: true } })
    window.addEventListener(SESSION_EXPIRED_EVENT, onExpired)
    return () => window.removeEventListener(SESSION_EXPIRED_EVENT, onExpired)
  }, [navigate])

  if (!authService.isAuthenticated()) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }
  return <>{children}</>
}
