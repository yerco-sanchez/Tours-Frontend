import { useState } from "react";
import { useAuthStore } from "./UseAuth";
import type { CreateTourServiceDto, ServiceAllDataDto } from "../Types/Services";

const API_BASE = "https://localhost:7064/Api/Services";

export const useCreateService = () => {
  const { token } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createService = async (service: CreateTourServiceDto): Promise<ServiceAllDataDto> => {
    setLoading(true);
    setError(null);

    try {
      // Construimos headers dinámicamente para que Authorization solo exista si hay token
      const headers: HeadersInit = {
        "Content-Type": "application/json",
      };
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      const response = await fetch(`${API_BASE}/register`, {
        method: "POST",
        headers,
        body: JSON.stringify(service),
      });

      // Leer la respuesta correctamente
      const responseBody = await response.json().catch(async () => {
        const text = await response.text();
        return { title: text };
      });

      if (!response.ok) {
        throw new Error(responseBody?.title || "Error al crear el servicio");
      }

      return responseBody as ServiceAllDataDto;
    } catch (err: any) {
      console.error("Error al crear servicio:", err);
      setError(err.message || "Error desconocido");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { createService, loading, error };
};
