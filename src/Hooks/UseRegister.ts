import { useState } from "react";
import type { RegisterUserDto, UserCreatedDto } from "../Types/User";

export const useRegister = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  const registerUser = async (data: RegisterUserDto): Promise<boolean> => {
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const response = await fetch("https://localhost:7064/api/User/autoregister", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
console.log(JSON.stringify(data))
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Error en el registro");
      }

      const result: UserCreatedDto = await response.json();

      console.log("Registro exitoso:", result);

      setSuccess(true);

      return true;
    } catch (err) {
      console.error("Fallo en el registro:", err);

      setError(
        err instanceof Error ? err.message : "Error desconocido en el registro"
      );

      return false;
    } finally {
      setLoading(false);
    }
  };

  return { registerUser, loading, error, success };
};
