// Lógica de cierre de sesión, reutilizable en toda la app
import { useNavigate } from "react-router-dom";
import { authService } from "@/features/auth/services/authService";

export const useAuth = () => {
    const nav = useNavigate();

    const logout = () => {
        authService.logout();
        nav("/login", { replace: true });
    };

    return { logout, isAuthenticated: authService.isAuthenticated };
};
