// src/features/auth/services/authService.tsx
import axios from "axios";
import { API_ROOT, clearTokens, hasSession, setTokens } from "../../../lib/apiClient";

interface UserCredentials {
  username: string;
  password: string;
}

export const authService = {
  login: async ({ username, password }: UserCredentials): Promise<boolean> => {
    try {
      const response = await axios.post(`${API_ROOT}/api/login/`, { username, password });
      const { access, refresh } = response.data;
      if (access && refresh) {
        setTokens(access, refresh);
        return true;
      }
      return false;
    } catch (err) {
      console.error("Error en login:", err);
      return false;
    }
  },

  logout: () => {
    clearTokens();
  },

  /** Hay sesión guardada. Si el access token venció, el interceptor lo renueva solo. */
  isAuthenticated: (): boolean => hasSession(),
};
