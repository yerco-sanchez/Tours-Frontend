import React from 'react';
import { useAuthStore } from '../Hooks/UseAuth';

const Dashboard: React.FC = () => {
  const { isAuthenticated, role, token, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
  };

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <h2 className="text-xl font-bold text-red-500">Acceso Denegado. Por favor, inicia sesión.</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-6">Panel de Control</h1>
        <p className="text-gray-600 text-lg mb-8">Bienvenido de nuevo, ¡listo para tus próximas aventuras!</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-blue-800 mb-2">Estado de la Cuenta</h3>
            <p className="text-gray-700">Autenticado: <span className="font-medium text-green-600">Sí</span></p>
            <p className="text-gray-700">Rol de Usuario: <span className="font-medium text-blue-600 capitalize">{role || 'Usuario'}</span></p>
          </div>
          
          <div className="bg-purple-50 border-l-4 border-purple-500 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-purple-800 mb-2">Información del Token</h3>
            <p className="text-sm text-gray-700 break-words">Token: {token ? token.substring(0, 30) + '...' : 'N/A'}</p>
          </div>
        </div>

        {/* Sección condicional para el rol de administrador */}
        {role === 'Administrador' && (
          <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-6 mt-8">
            <h3 className="text-xl font-semibold text-red-800 mb-2">Funciones de Administrador</h3>
            <p className="text-gray-700">Tienes acceso completo al panel de administración.</p>
            <button 
              className="mt-4 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition duration-200"
              onClick={() => alert('Dirigiendo al panel de administración...')}
            >
              Ir a Panel de Admin
            </button>
          </div>
        )}

        <div className="mt-8 text-center">
          <button
            onClick={handleLogout}
            className="px-8 py-3 bg-gray-800 text-white rounded-lg shadow-md hover:bg-gray-700 transition duration-200"
          >
            Cerrar Sesión
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;