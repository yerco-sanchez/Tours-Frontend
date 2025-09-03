import { useState, useEffect, useCallback } from "react";
import type { SupplierType } from "../../Types/Suppliers.ts";
import { useAuthStore } from "../../Hooks/UseAuth";

const API_BASE = "https://localhost:7064/Api/SupplierTypes";

export const useFetchSupplierTypes = () => {
  const [types, setTypes] = useState<SupplierType[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { token } = useAuthStore();

  const fetchTypes = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(API_BASE, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Error al obtener los tipos de proveedores');
      }

      const data = await response.json();
      setTypes(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchTypes();
  }, [fetchTypes]);

  return { 
    types, 
    setTypes, 
    loading, 
    error, 
    refreshTypes: fetchTypes 
  };
};
