import { useState, useCallback } from "react";
import type { UpdateDepartureDto, Departure } from "../../Types/Departures";
import { useAuthStore } from "../../Hooks/UseAuth";

const API_BASE = "https://localhost:7064/Api/Departures";

export const useUpdateDeparture = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { token } = useAuthStore();

  const updateDeparture = useCallback(async (departureData: UpdateDepartureDto): Promise<Departure | null> => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(API_BASE, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(departureData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Error al actualizar la salida');
      }

      const data = await response.json();
      return data;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Error desconocido";
      setError(errorMessage);
      return null;
    } finally {
      setLoading(false);
    }
  }, [token]);

  return { updateDeparture, loading, error, setError };
};
