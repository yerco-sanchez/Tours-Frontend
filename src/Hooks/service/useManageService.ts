import type { UpdateServiceDto } from "../../Types/Services";
import { useAuthStore } from "../UseAuth";

const API_BASE = "https://localhost:7064/Api/Services/manage";

export const useManageService = () => {
  const { token } = useAuthStore();

  const updateService = async (data: UpdateServiceDto) => {
    const res = await fetch(`${API_BASE}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Error al actualizar servicio");
    return res.json();
  };

  const deleteService = async (serviceId: string) => {
    const res = await fetch(`${API_BASE}/${serviceId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Error al eliminar servicio");
    return true;
  };

  return { updateService, deleteService };
};
