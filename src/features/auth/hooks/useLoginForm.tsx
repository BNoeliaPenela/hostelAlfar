// Lógica del formulario de login (estado de los campos, manejo de errores, envío)
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { authService } from "../services/authService";

export const useLoginForm = () => {
    const [error, setError] = useState("");
    const [credentials, setCredentials] = useState({ username: "", password: "" });
    const [submitting, setSubmitting] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const state = location.state as { from?: string; expired?: boolean } | null;
    const sessionExpired = Boolean(state?.expired);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        if (submitting) return;
        setError("");
        setSubmitting(true);
        const success = await authService.login(credentials);
        setSubmitting(false);
        if (success) {
            // Volver a la pantalla donde estaba al vencer la sesión
            const from = state?.from;
            navigate(from && from.startsWith("/home") ? from : "/home", { replace: true });
        } else {
            setError("Usuario o contraseña incorrectos");
        }
    };

    return {
        error,
        credentials,
        setCredentials,
        handleLogin,
        submitting,
        sessionExpired,
    };
};
