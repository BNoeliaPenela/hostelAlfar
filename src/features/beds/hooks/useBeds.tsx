import { useCallback, useEffect, useRef, useState } from "react";
import { REFRESH_MS, useAutoRefresh } from "@/hooks/useAutoRefresh";
import type { BedData, BedStatus } from "../types/beds";
import { cleanBed, fetchBeds, markBedForCleaning } from "../services/bedService";

type ActionResult = { ok: boolean; message?: string };

export const useBeds = () => {
  const [beds, setBeds] = useState<BedData[]>([]);
  const [selectedBedId, setSelectedBedId] = useState<number | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [loadingBeds, setLoadingBeds] = useState(false);
  const [statusUpdating, setStatusUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  // Cada carga lleva un número; solo se aplica la respuesta de la más reciente,
  // así un refresco lento no pisa el resultado de una acción posterior.
  const requestSeq = useRef(0);

  const loadBeds = useCallback(async (options?: { silent?: boolean }) => {
    const seq = ++requestSeq.current;
    if (!options?.silent) setLoadingBeds(true);
    try {
      const data = await fetchBeds();
      if (seq !== requestSeq.current) return;
      setBeds(data);
      setLastUpdated(new Date());
      setError(null);
    } catch (err) {
      if (seq !== requestSeq.current) return;
      console.error("Error cargando camas:", err);
      setError(
        options?.silent
          ? "Sin conexión con el servidor. Los datos pueden estar desactualizados; reintentando…"
          : "No pudimos cargar las camas. Intenta nuevamente.",
      );
    } finally {
      if (!options?.silent) setLoadingBeds(false);
    }
  }, []);

  useEffect(() => {
    loadBeds();
  }, [loadBeds]);

  // Tiempo real: refresca solo mientras la pantalla está visible.
  useAutoRefresh(() => loadBeds({ silent: true }), REFRESH_MS.beds);

  // Refresco inmediato cuando esta misma pestaña hace una acción en Reservas.
  useEffect(() => {
    const handler = () => loadBeds({ silent: true });
    window.addEventListener("beds:reload", handler);
    return () => window.removeEventListener("beds:reload", handler);
  }, [loadBeds]);

  // La cama seleccionada se deriva de la lista, así el modal se actualiza solo
  // si otro recepcionista cambia algo mientras está abierto.
  const selectedBed = beds.find((bed) => bed.backendId === selectedBedId) ?? null;

  const handleBedClick = (bed: BedData) => {
    if (bed.backendId <= 0) return;
    setSelectedBedId(bed.backendId);
    setIsDialogOpen(true);
  };

  const runBedAction = useCallback(
    async (action: (backendId: number) => Promise<BedData>, failMessage: string): Promise<ActionResult> => {
      if (selectedBedId == null) return { ok: false, message: "No hay cama seleccionada." };
      setStatusUpdating(true);
      try {
        await action(selectedBedId);
        await loadBeds({ silent: true });
        return { ok: true };
      } catch (err) {
        console.error(failMessage, err);
        return { ok: false, message: failMessage };
      } finally {
        setStatusUpdating(false);
      }
    },
    [selectedBedId, loadBeds],
  );

  const handleCleanSelected = useCallback(
    () => runBedAction(cleanBed, "No pudimos marcar la cama como limpia. Intenta nuevamente."),
    [runBedAction],
  );

  const handleMarkForCleaning = useCallback(
    () => runBedAction(markBedForCleaning, "No pudimos marcar la cama para limpiar. Intenta nuevamente."),
    [runBedAction],
  );

  const getStatusCount = (status: BedStatus) => beds.filter((bed) => bed.status === status).length;

  return {
    beds,
    selectedBed,
    isDialogOpen,
    handleBedClick,
    getStatusCount,
    setIsDialogOpen,
    reloadBeds: () => loadBeds(),
    loadingBeds,
    statusUpdating,
    error,
    lastUpdated,
    handleCleanSelected,
    handleMarkForCleaning,
  };
};
