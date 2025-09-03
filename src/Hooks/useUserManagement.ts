import { useState, useCallback } from "react";
import { useAuthStore } from "./UseAuth";
import type { UserDto, SetRoleDto, ResetPasswordResponse, UserActionResponse } from "../Types/UserManagement";

export const useUserManagement = () => {
  const { token } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getUsers = useCallback(async (): Promise<UserDto[]> => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("https://localhost:7064/api/User", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error(await res.text());
      return await res.json();
    } catch (err: any) {
      setError(err.message);
      return [];
    } finally {
      setLoading(false);
    }
  }, [token]);

  const setRole = useCallback(async (dto: SetRoleDto): Promise<UserDto | null> => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("https://localhost:7064/api/User/set-role", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(dto),
      });
      if (!res.ok) throw new Error(await res.text());
      return await res.json();
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, [token]);

  const resetPassword = useCallback(async (userId: string): Promise<ResetPasswordResponse | null> => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`https://localhost:7064/api/User/reset-password/${userId}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error(await res.text());
      return await res.json();
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, [token]);

  const deactivateUser = useCallback(async (userId: string): Promise<UserActionResponse | null> => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`https://localhost:7064/api/User/${userId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error(await res.text());
      return await res.json();
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, [token]);

  const restoreUser = useCallback(async (userId: string): Promise<UserActionResponse | null> => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`https://localhost:7064/api/User/restore/${userId}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error(await res.text());
      return await res.json();
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, [token]);

  return {
    getUsers,
    setRole,
    resetPassword,
    deactivateUser,
    restoreUser,
    loading,
    error,
  };
};