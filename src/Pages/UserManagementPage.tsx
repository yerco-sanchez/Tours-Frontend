import React, { useEffect, useState } from "react";
import { useUserManagement } from "../Hooks/useUserManagement";
import type { UserDto } from "../Types/UserManagement";
import {
  User,
  Mail,
  CheckCircle,
  Ban,
  RefreshCcw,
} from "lucide-react";

// Componentes reutilizables para el estilo consistente
const Card = ({ children }) => (
  <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">{children}</div>
);

const Button = ({ onClick, className, children }) => (
  <button onClick={onClick} className={`p-2 rounded-full font-bold shadow-sm flex items-center justify-center transition-colors duration-200 ${className}`}>
    {children}
  </button>
);

const UserManagementPage: React.FC = () => {
  const {
    getUsers,
    setRole,
    resetPassword,
    deactivateUser,
    restoreUser,
    loading,
    error,
  } = useUserManagement();
  const [users, setUsers] = useState<UserDto[]>([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const data = await getUsers();
      setUsers(data);
    };
    fetchUsers();
  }, [getUsers]);

  const handleRoleChange = async (userId: string, newRole: string) => {
    const updated = await setRole({ userId, newRole });
    if (updated) {
      setUsers((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, role: updated.role } : u))
      );
    }
  };

  const handleResetPassword = async (userId: string) => {
    const result = await resetPassword(userId);
    if (result) alert(result.message || "Contraseña reiniciada correctamente");
  };

  const handleDeactivate = async (userId: string) => {
    const result = await deactivateUser(userId);
    if (result?.success) {
      setUsers((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, isActive: false } : u))
      );
    }
  };

  const handleRestore = async (userId: string) => {
    const result = await restoreUser(userId);
    if (result?.success) {
      setUsers((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, isActive: true } : u))
      );
    }
  };

  if (loading) return <div className="p-4 text-center text-gray-700">Cargando usuarios...</div>;
  if (error) return <div className="p-4 text-center text-red-500">Error: {error}</div>;

  return (
    <section className="bg-gray-100 py-10 min-h-screen font-sans">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold text-emerald-600 text-center mb-8">Gestión de Usuarios</h1>
        
        {users.length === 0 ? (
          <p className="text-lg text-gray-500 text-center">No hay usuarios registrados.</p>
        ) : (
          <Card>
            <div className="overflow-x-auto">
              <table className="min-w-full table-auto text-left">
                <thead className="border-b-2 border-gray-200">
                  <tr>
                    <th className="px-4 py-2 font-semibold text-gray-600">Usuario</th>
                    <th className="px-4 py-2 font-semibold text-gray-600">Email</th>
                    <th className="px-4 py-2 font-semibold text-gray-600">Nombre Completo</th>
                    <th className="px-4 py-2 font-semibold text-gray-600">Rol</th>
                    <th className="px-4 py-2 font-semibold text-gray-600">Activo</th>
                    <th className="px-4 py-2 font-semibold text-gray-600 text-center">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id} className="border-b border-gray-200 last:border-b-0">
                      <td className="px-4 py-3 text-gray-800">
                        <div className="flex items-center space-x-2 mb-1">
                          <User className="w-5 h-5 text-purple-600" />
                          <span className="font-semibold">{user.userName}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-500">
                          <Mail className="w-4 h-4" />
                          <span>{user.email}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {user.email}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {user.fullName}
                      </td>
                      <td className="px-4 py-3 text-gray-600 capitalize">
                        <select
                          value={user.role}
                          onChange={(e) => handleRoleChange(user.id, e.target.value)}
                          className="bg-gray-100 border border-gray-300 text-gray-700 rounded-md px-2 py-1 focus:ring-2 focus:ring-emerald-500 transition-colors duration-200"
                        >
                          <option value="Cliente">Cliente</option>
                          <option value="Proveedor">Proveedor</option>
                          <option value="Administrador">Administrador</option>
                        </select>
                      </td>
                      <td className="px-4 py-3 text-center">
                        {user.isActive ? (
                          <CheckCircle className="w-6 h-6 text-green-500 mx-auto" />
                        ) : (
                          <Ban className="w-6 h-6 text-red-500 mx-auto" />
                        )}
                      </td>
                      <td className="px-4 py-3 flex justify-center space-x-2">
                        <Button onClick={() => handleResetPassword(user.id)} className="bg-orange-500 text-white hover:bg-orange-600">
                          <RefreshCcw className="w-4 h-4" />
                        </Button>
                        {user.isActive ? (
                          <Button onClick={() => handleDeactivate(user.id)} className="bg-red-500 text-white hover:bg-red-600">
                            <Ban className="w-4 h-4" />
                          </Button>
                        ) : (
                          <Button onClick={() => handleRestore(user.id)} className="bg-green-500 text-white hover:bg-green-600">
                            <CheckCircle className="w-4 h-4" />
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}
      </div>
    </section>
  );
};

export default UserManagementPage;
