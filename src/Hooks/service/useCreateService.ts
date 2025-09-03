import { useState } from "react";
import type { CreateTourServiceDto } from "../../Types/Services";
import { useAuthStore } from "../UseAuth";

const API_BASE = "https://localhost:7064/Api/Services";

export const useCreateService = () => {
  const { token } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createService = async (data: CreateTourServiceDto) => {
    setLoading(true);
    setError(null);
    try {
      const formData = new FormData();

      formData.append("tourServiceTypeId", data.tourServiceTypeId);
      formData.append("supplierId", data.supplierId);
      formData.append("name", data.name);

      if (data.description) {
        formData.append("description", data.description);
      }
      if (data.location) {
        formData.append("location", data.location);
      }
      data.photos.forEach((photoDto, index) => {
        if (photoDto.photo) {
          formData.append(`photos[${index}].photo`, photoDto.photo);
          if (photoDto.description) {
            formData.append(`photos[${index}].description`, photoDto.description);
          }
        }
      });
      const response = await fetch(`${API_BASE}/register`, {
        method: "POST",
       headers: {
        Authorization: `Bearer ${token}`,
      },
        body: formData,
      });
      if (!response.ok) {
        (console.log(response))
        const errorData = await response.json().catch(() => ({ message: "Error desconocido del servidor" }));
        throw new Error(errorData.title || errorData.message || "Error al crear el servicio");
      }

      const resJson = await response.json();
      return resJson;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
      console.error(err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { createService, loading, error };
};
