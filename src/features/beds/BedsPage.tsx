import { Button } from "@/components/ui/Button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/Dialog";
import { ConfirmModal } from "@/features/reservations/resComponents/ConfirmModal";
import { HostelSection } from "@/features/beds/bedComponents/HostelSection";
import { useBeds } from "@/features/beds/hooks/useBeds";
import type { BedStatus } from "@/features/beds/types/beds";
import { HOSTEL_LAYOUT, statusColors, statusLabels, statusSoftColors } from "@/lib/bedsConst";
import { BedDouble, Clock3, RefreshCw, Sparkles, UserRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useState } from "react";

const STATUS_ORDER: BedStatus[] = ["libre", "ocupada", "limpieza", "proceso"];

const STATUS_HELP: Record<BedStatus, string> = {
  libre: "Disponible.",
  ocupada: "Hay un huésped con check-in hecho. Se libera al registrar el check-out.",
  limpieza: "Pendiente de limpieza (se marca sola al hacer el check-out).",
  proceso: "Hay un huésped por llegar (check-in en menos de 20 minutos o todavía no llegó).",
};

const STATUS_ICONS: Record<BedStatus, LucideIcon> = {
  libre: BedDouble,
  ocupada: UserRound,
  limpieza: Sparkles,
  proceso: Clock3,
};

type PendingAction = "clean" | "dirty" | null;

export function BedsPage() {
  const {
    beds,
    selectedBed,
    isDialogOpen,
    handleBedClick,
    getStatusCount,
    setIsDialogOpen,
    reloadBeds,
    loadingBeds,
    statusUpdating,
    error,
    lastUpdated,
    handleCleanSelected,
    handleMarkForCleaning,
  } = useBeds();

  const totalBeds = beds.length;
  const occupancy = totalBeds ? Math.round((getStatusCount("ocupada") / totalBeds) * 100) : 0;

  const [pendingAction, setPendingAction] = useState<PendingAction>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const openConfirm = (action: Exclude<PendingAction, null>) => {
    setActionError(null);
    setPendingAction(action);
  };

  const confirmAction = async () => {
    setActionError(null);
    const result = pendingAction === "clean" ? await handleCleanSelected() : await handleMarkForCleaning();
    if (result.ok) {
      setPendingAction(null);
    } else {
      setActionError(result.message || "No se pudo completar la acción. Intenta nuevamente.");
    }
  };

  return (
    <div className="space-y-6 p-4 lg:p-0">
      {/* Encabezado */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-bold text-ocean-900">Mapa del dormitorio</h3>
          <p className="text-sm text-muted-foreground">
            {totalBeds} camas · {occupancy}% ocupado
            {lastUpdated && (
              <span title="Se actualiza sola cada pocos segundos">
                {" "}· actualizado {lastUpdated.toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit" })}
              </span>
            )}
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={reloadBeds} disabled={loadingBeds} className="gap-2 self-start sm:self-auto">
          <RefreshCw className={`h-4 w-4 ${loadingBeds ? "animate-spin" : ""}`} />
          Actualizar
        </Button>
      </div>

      {/* Resumen por estado */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {STATUS_ORDER.map((status) => {
          const Icon = STATUS_ICONS[status];
          return (
            <div key={status} className={`flex items-center gap-3 rounded-2xl p-3 ring-1 sm:p-4 ${statusSoftColors[status]}`}>
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white shadow-md sm:h-10 sm:w-10 ${statusColors[status].split(" ")[0]}`}>
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-2xl font-extrabold leading-none text-ocean-900">{getStatusCount(status)}</p>
                <p className="mt-1 text-xs font-semibold leading-tight">{statusLabels[status]}</p>
              </div>
            </div>
          );
        })}
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 flex items-start justify-between gap-4">
          <span>{error}</span>
          <Button variant="outline" size="sm" onClick={reloadBeds} disabled={loadingBeds}>
            Reintentar
          </Button>
        </div>
      )}

      {/* Layout horizontal del hostel */}
      <div className="w-full overflow-x-auto rounded-2xl bg-gradient-to-br from-sand via-background to-cyan-50 p-4 ring-1 ring-border lg:p-6">
        {loadingBeds && beds.length === 0 ? (
          <p className="text-sm text-muted-foreground">Cargando estado de las camas...</p>
        ) : beds.length === 0 ? (
          <p className="text-sm text-muted-foreground">No hay información de camas disponible.</p>
        ) : (
          <div className="flex flex-col lg:flex-row items-center justify-center space-y-8 lg:space-y-0 lg:space-x-2 lg:min-w-max py-2">
            {HOSTEL_LAYOUT.map((section, index) => (
              <div key={section.sectionId} className="flex items-center w-full lg:w-auto">
                <HostelSection section={section} beds={beds} onBedClick={handleBedClick} />

                {index < HOSTEL_LAYOUT.length - 1 && (
                  <div className="hidden lg:flex h-28 w-8 mx-3 items-center justify-center rounded-full border-2 border-dashed border-input bg-white/60">
                    <span className="-rotate-90 whitespace-nowrap text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Pasillo</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal de detalles: se actualiza solo si otro recepcionista cambia la cama */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cama {selectedBed?.id} - Detalles</DialogTitle>
          </DialogHeader>
          {selectedBed && (
            <div className="space-y-4 p-6">
              <div className="space-y-1">
                <span className="text-sm font-medium">Estado actual:</span>
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold text-white ${statusColors[selectedBed.status].split(" ")[0]}`}
                  >
                    {statusLabels[selectedBed.status]}
                  </span>
                </div>
                <p className="text-xs text-gray-500">{STATUS_HELP[selectedBed.status]}</p>
                {selectedBed.needsCleaning && selectedBed.status === "ocupada" && (
                  <p className="text-xs text-amber-700">También está marcada para limpiar.</p>
                )}
              </div>

              {selectedBed.guest && (
                <div className="space-y-1 rounded-xl bg-accent p-4 text-sm ring-1 ring-cyan-100">
                  <h4 className="font-medium mb-1">
                    {selectedBed.status === "ocupada" ? "Huésped actual" : "Próximo huésped"}
                    <span className="ml-2 text-xs font-normal text-gray-500">
                      Reserva #{selectedBed.guest.reservationId}
                    </span>
                  </h4>
                  <p>
                    <strong>Nombre:</strong> {selectedBed.guest.name}
                  </p>
                  <p>
                    <strong>Check-in:</strong> {selectedBed.guest.checkIn}
                  </p>
                  <p>
                    <strong>Check-out:</strong> {selectedBed.guest.checkOut}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-end gap-2">
                {selectedBed.needsCleaning ? (
                  <Button variant="outline" size="sm" disabled={statusUpdating} onClick={() => openConfirm("clean")}>
                    Marcar como limpia
                  </Button>
                ) : (
                  <Button variant="outline" size="sm" disabled={statusUpdating} onClick={() => openConfirm("dirty")}>
                    Marcar para limpiar
                  </Button>
                )}
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cerrar
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <ConfirmModal
        open={pendingAction !== null}
        title={pendingAction === "clean" ? "Confirmar limpieza" : "Marcar para limpiar"}
        message={
          <div className="space-y-2">
            <p>
              {pendingAction === "clean"
                ? `¿Marcar la cama ${selectedBed?.id ?? ""} como limpia?`
                : `¿Marcar la cama ${selectedBed?.id ?? ""} como pendiente de limpieza?`}
            </p>
            {selectedBed && (
              <div className="rounded-md bg-muted/40 px-3 py-2 text-xs text-muted-foreground space-y-1">
                <p>
                  <span className="font-medium text-foreground">Estado actual:</span> {statusLabels[selectedBed.status]}
                </p>
              </div>
            )}
          </div>
        }
        cancelText="Cancelar"
        confirmText="Confirmar"
        loading={statusUpdating}
        error={actionError}
        onClose={() => (!statusUpdating ? setPendingAction(null) : null)}
        onConfirm={confirmAction}
      />
    </div>
  );
}
