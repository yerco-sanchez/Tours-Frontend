import { useState, useEffect } from "react";
import type { TourServiceType } from "../../Types/Services";

const API_BASE = "https://localhost:7064/Api/TourServiceTypes";

export const useFetchServiceTypes = () => {
  const [types, setTypes] = useState<TourServiceType[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTypes = async () => {
      setLoading(true);
      try {
        const res = await fetch(API_BASE);
        if (!res.ok) throw new Error("Error al obtener tipos de servicio");
        const data = (await res.json()) as TourServiceType[];
        setTypes(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error desconocido");
      } finally {
        setLoading(false);
      }
    };

    fetchTypes();
  }, []);

  return { types, loading, error };
};
