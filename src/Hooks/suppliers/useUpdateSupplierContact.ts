import { useState, useCallback } from "react";
import type { UpdateSupplierContactDto, SupplierContact } from "../../Types/Suppliers.ts";
import { useAuthStore } from "../../Hooks/UseAuth";

const API_BASE = "https://localhost:7064/Api/Suppliers/contacts";

export const useUpdateSupplierContact = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { token } = useAuthStore();

  const updateSupplierContact = useCallback(async (contactData: UpdateSupplierContactDto): Promise<SupplierContact | null> => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(API_BASE, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contactData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Error al actualizar el contacto');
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

  return { updateSupplierContact, loading, error, setError };
};
