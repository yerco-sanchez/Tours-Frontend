import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { LoginDto } from "../Types/Auth";
import type { AuthenticatedUser } from "../Types/Auth";

interface AuthState extends AuthenticatedUser {
  isAuthenticated: boolean;
  login: (data: LoginDto) => Promise<boolean>;
  logout: () => void;
  loading: boolean;
  error: string | null;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      role: null,
      isAuthenticated: false,
      loading: false,
      error: null,
      email: null,
      firstNames: null,
      fullName: null,
      id: null,
      personId: null,
      userName: null,

      login: async (data) => {
        set({ loading: true, error: null });
        try {
          const response = await fetch(
            "https://localhost:7064/api/Auth/login",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(data),
            }
          );

          if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText || "Error en la autenticación");
          }

          const authenticatedUser: AuthenticatedUser = await response.json();

          set({ ...authenticatedUser, isAuthenticated: true, loading: false });

          return true;
        } catch (error) {
          console.error("Login failed:", error);

          set({
            isAuthenticated: false,
            loading: false,
            error: error instanceof Error ? error.message : "Error desconocido",
          });

          return false;
        }
      },

      logout: () => {
        set({ token: null, role: null, isAuthenticated: false });
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        token: state.token,
        role: state.role,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
