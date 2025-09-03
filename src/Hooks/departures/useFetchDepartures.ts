import { useState, useEffect, useCallback } from "react";
import type { Departure } from "../../Types/Departures";
import { useAuthStore } from "../../Hooks/UseAuth";

const API_BASE = "https://localhost:7064/Api/Departures";

export const useFetchDepartures = (serviceId: string) => {
  const [departures, setDepartures] = useState<Departure[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { token } = useAuthStore();

  const fetchDepartures = useCallback(async () => {
    if (!serviceId) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`${API_BASE}/service/${serviceId}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Error al obtener las salidas');
      }

      const data = await response.json();
      setDepartures(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    } finally {
      setLoading(false);
    }
  }, [serviceId, token]);

  useEffect(() => {
    fetchDepartures();
  }, [fetchDepartures]);

  return { 
    departures, 
    setDepartures, 
    loading, 
    error, 
    refreshDepartures: fetchDepartures 
  };
};
