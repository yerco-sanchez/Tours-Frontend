import { useState } from "react";

export const useReverseGeocoding = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getAddress = async (lat: number, lng: number): Promise<string> => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
      );
      if (!response.ok) {
        throw new Error("No se pudo obtener la dirección.");
      }
      const data = await response.json();
      const address = data.display_name;
      setLoading(false);
      return address;
    } catch (err: any) {
      setLoading(false);
      setError(err.message);
      return "Dirección no encontrada";
    }
  };

  return { getAddress, loading, error };
};