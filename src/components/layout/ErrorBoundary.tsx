// Atrapa errores de render para que una página rota no deje toda la pantalla en blanco.
import { Component, type ErrorInfo, type ReactNode } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

interface Props {
  children: ReactNode;
}

interface State {
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Error al mostrar la página:", error, info.componentStack);
  }

  private reintentar = () => this.setState({ error: null });

  render() {
    if (!this.state.error) return this.props.children;

    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center gap-4 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-coral/15 text-coral">
          <AlertTriangle className="h-7 w-7" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-ocean-900">Algo salió mal en esta sección</h3>
          <p className="mt-1 max-w-sm text-sm text-muted-foreground">
            No pudimos mostrar la información. Probá de nuevo; si sigue pasando, recargá la página o avisá al
            administrador.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={this.reintentar}
            className="inline-flex items-center gap-2 rounded-xl bg-ocean-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-ocean-800"
          >
            <RotateCcw className="h-4 w-4" />
            Reintentar
          </button>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-xl px-4 py-2.5 text-sm font-semibold text-ocean-900 ring-1 ring-border hover:bg-accent"
          >
            Recargar página
          </button>
        </div>
      </div>
    );
  }
}
