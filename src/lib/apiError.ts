// Lectura tipada de los errores que devuelve axios/DRF, sin recurrir a `any`.

type ErrorConRespuesta = {
  message?: unknown
  response?: { status?: number; data?: unknown }
}

/** Status HTTP y cuerpo de la respuesta de error, si los hay. */
export function datosDeError(error: unknown): { status?: number; data?: unknown } {
  if (!error || typeof error !== "object") return {}
  const { response } = error as ErrorConRespuesta
  return { status: response?.status, data: response?.data }
}

/** Convierte un valor de error de DRF (texto o lista de textos) en un mensaje. */
export function textoDeCampo(valor: unknown): string {
  if (typeof valor === "string") return valor
  if (Array.isArray(valor)) return valor.filter((v): v is string => typeof v === "string" && v !== "").join(" / ")
  return ""
}

/**
 * Primer mensaje útil del error: busca en los campos indicados del cuerpo de la respuesta,
 * después en `error.message` y, si no hay nada, devuelve `fallback`.
 */
export function mensajeDeError(
  error: unknown,
  fallback: string,
  campos: string[] = ["detail", "error", "message"],
): string {
  const { data } = datosDeError(error)
  if (data && typeof data === "object") {
    for (const campo of campos) {
      const texto = textoDeCampo((data as Record<string, unknown>)[campo])
      if (texto) return texto
    }
  }
  if (error && typeof error === "object") {
    const texto = textoDeCampo((error as ErrorConRespuesta).message)
    if (texto) return texto
  }
  return fallback
}
