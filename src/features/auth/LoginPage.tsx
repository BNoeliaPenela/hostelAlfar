//import { useState } from "react";
//import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/Card";
import { Label } from "../../components/ui/Label";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { useLoginForm } from "./hooks/useLoginForm";
import { Waves } from "lucide-react";

/*const fakeUsers = [
  { username: "noe", password: "1234" },
  { username: "shei", password: "abcd" },
];*/

function LoginPage() {
  const { error, credentials, setCredentials, handleLogin, submitting, sessionExpired } = useLoginForm();
  /*const [error, setError] = useState("");
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const nav = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    const user = fakeUsers.find(
      (u) => u.username === credentials.username && u.password === credentials.password
    );

    if (user) {
      setError("");
      sessionStorage.setItem("authed", "true"); // guardamos estado de login
      nav("/home"); // redirigimos al dashboard
    } else {
      setError("Usuario o contraseña incorrectos");
    }
  };*/

  return (
    <div className="flex min-h-screen bg-background">
      {/* Panel de marca (solo escritorio) */}
      <div className="relative hidden flex-1 flex-col justify-between overflow-hidden bg-gradient-to-br from-ocean-800 via-ocean-900 to-ocean-950 p-12 text-white lg:flex">
        <div className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full bg-gradient-to-br from-sun to-coral opacity-80 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-sea/30 blur-3xl" />
        {/* Olas */}
        <svg className="pointer-events-none absolute inset-x-0 bottom-0 w-full text-sea/25" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden>
          <path fill="currentColor" d="M0,128L60,138.7C120,149,240,171,360,160C480,149,600,107,720,101.3C840,96,960,128,1080,144C1200,160,1320,160,1380,160L1440,160L1440,220L0,220Z" />
        </svg>
        <svg className="pointer-events-none absolute inset-x-0 bottom-0 w-full text-white/10" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden>
          <path fill="currentColor" d="M0,176L80,165.3C160,155,320,133,480,138.7C640,144,800,176,960,181.3C1120,187,1280,165,1360,154.7L1440,144L1440,220L0,220Z" />
        </svg>

        <div className="relative flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-coral to-sun shadow-lg shadow-coral/30">
            <Waves className="h-7 w-7" />
          </div>
          <span className="text-xl font-extrabold tracking-tight">Hostel Alfar</span>
        </div>

        <div className="relative max-w-md">
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight">
            Recepción a un paso <span className="text-sun">del mar</span>.
          </h1>
          <p className="mt-4 text-cyan-100/80">
            Camas, reservas y huéspedes del hostel en un solo lugar.
          </p>
        </div>

        <p className="relative text-sm text-cyan-100/60">Mar del Plata · Argentina</p>
      </div>

      {/* Formulario */}
      <div className="relative flex flex-1 items-center justify-center p-4 sm:p-8">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan-100/60 via-sand to-orange-100/60 lg:hidden" />
        <Card className="relative w-full max-w-md rounded-3xl border-border bg-card shadow-xl shadow-ocean-900/10">
          <CardHeader className="text-center">
            <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-coral to-sun text-white shadow-lg shadow-coral/30 lg:hidden">
              <Waves className="h-7 w-7" />
            </div>
            <CardTitle className="text-2xl font-extrabold text-ocean-900">Bienvenido</CardTitle>
            <CardDescription>Ingresá con tu usuario de recepción</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Usuario</Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Ingresa tu usuario"
                  value={credentials.username}
                  onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Contraseña</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Ingresa tu contraseña"
                  value={credentials.password}
                  onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                  required
                />
              </div>
              {sessionExpired && !error && (
                <p className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-700">Tu sesión expiró. Volvé a iniciar sesión.</p>
              )}
              {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}
              <Button
                type="submit"
                disabled={submitting}
                className="h-11 w-full rounded-xl bg-gradient-to-r from-coral to-coral-dark text-base font-semibold text-white shadow-lg shadow-coral/30 hover:brightness-105"
              >
                {submitting ? "Ingresando…" : "Iniciar sesión"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default LoginPage;
