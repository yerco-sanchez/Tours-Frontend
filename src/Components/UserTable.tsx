import React from "react";
import type { UserDto } from "../Types/User";

interface Props {
  users: UserDto[];
  onRoleChange: (userId: string, newRole: string) => void;
  onDeactivate: (id: string) => void;
  onRestore: (id: string) => void;
  onResetPassword: (id: string) => void;
}

const UserTable: React.FC<Props> = ({ users, onRoleChange, onDeactivate, onRestore, onResetPassword }) => {
  return (
    <table className="min-w-full border rounded-lg shadow-md bg-white">
      <thead className="bg-gray-50">
        <tr>
          <th className="p-2 text-gray-900">Usuario</th>
          <th className="p-2 text-gray-900">Email</th>
          <th className="p-2 text-gray-900">Rol</th>
          <th className="p-2 text-gray-900">Estado</th>
          <th className="p-2 text-gray-900">Acciones</th>
        </tr>
      </thead>
      <tbody>
        {users.map((u) => (
          <tr key={u.id} className="border-t">
            <td className="p-2 text-gray-900">{u.userName}</td>
            <td className="p-2 text-gray-900">{u.email}</td>
            <td className="p-2">
              <select
                value={u.role}
                onChange={(e) => onRoleChange(u.id, e.target.value)}
                className="border border-gray-300 p-1 rounded bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="Administrador">Administrador</option>
                <option value="Cliente">Cliente</option>
                <option value="Proveedor">Proveedor</option>
              </select>
            </td>
            <td className="p-2 text-gray-900">{u.isActive ? "Activo ✅" : "Inactivo ❌"}</td>
            <td className="p-2 flex gap-2">
              {u.isActive ? (
                <button
                  onClick={() => onDeactivate(u.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded transition-colors"
                >
                  Desactivar
                </button>
              ) : (
                <button
                  onClick={() => onRestore(u.id)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-2 py-1 rounded transition-colors"
                >
                  Restaurar
                </button>
              )}
              <button
                onClick={() => onResetPassword(u.id)}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-2 py-1 rounded transition-colors"
              >
                Reset Pass
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default UserTable;
