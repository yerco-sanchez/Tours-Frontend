// src/Hooks/service/useFetchSuppliers.ts
import { useState, useEffect } from "react";
import type { Supplier } from "../../Types/Services";
import { useAuthStore } from "../UseAuth";


const API_BASE = "https://localhost:7064/Api/Suppliers/supliers-by-manager";

export const useFetchSuppliers = () => {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { token } = useAuthStore();

  useEffect(() => {
    const fetchSuppliers = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${API_BASE}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) throw new Error("Error al obtener proveedores");
        const data = (await res.json()) as Supplier[];
        setSuppliers(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error desconocido");
      } finally {
        setLoading(false);
      }
    };

    fetchSuppliers();
  }, []);

  return { suppliers, loading, error };
};
