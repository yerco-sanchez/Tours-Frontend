import { useState, useEffect, useCallback } from "react";
import type { ServiceAllDataDto } from "../../Types/Services";

const API_BASE = "https://localhost:7064/Api/Services";

export const useFetchServices = () => {
  const [services, setServices] = useState<ServiceAllDataDto[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchServices = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(API_BASE);
      if (!res.ok) throw new Error("Error al obtener servicios");
      const data = (await res.json()) as ServiceAllDataDto[];
      setServices(data);
    (console.log(data))
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  return { services, setServices, loading, error, refreshServices: fetchServices };
};
