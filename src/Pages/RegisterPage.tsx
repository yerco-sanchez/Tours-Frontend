import React, { useState } from 'react';
import { useRegister } from '../Hooks/UseRegister';
import type { RegisterUserDto } from '../Types/User';
import { Link } from 'react-router-dom';

const RegisterPage: React.FC = () => {
  const { registerUser, loading, error, success } = useRegister();
  const [formData, setFormData] = useState<RegisterUserDto>({
    userName: '',
    email: '',
    password: '',
    firstNames: '',
    paternalLastName: '',
    maternalLastName: '',
    dateOfBirth: '',
    gender: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const dataToSend = {
      ...formData,
      dateOfBirth: formData.dateOfBirth ? `${formData.dateOfBirth}T00:00:00.000Z` : null,
    };
    await registerUser(dataToSend as RegisterUserDto);
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-gray-50" style={{ backgroundColor: '#E8F5E9' }}>
      <div className="flex w-full max-w-4xl bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Panel izquierdo con imagen y contenido decorativo */}
        <div 
          className="hidden md:flex flex-col items-center justify-center w-1/2 p-8 bg-cover bg-center" 
          style={{ backgroundImage: "linear-gradient(rgba(189, 214, 189, 0.1), rgba(189, 214, 189, 0.6)), url('https://i.pinimg.com/originals/d5/68/14/d568147af1468a3febd73e2d9d58a86c.jpg')" }}
        >
          <div className="p-6 bg-white bg-opacity-30 backdrop-blur-sm rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
        </div>

        {/* Panel derecho con formulario de registro */}
        <div className="w-full md:w-1/2 p-8 md:p-12">
          <div className="flex items-center justify-center mb-6">
            <h2 className="text-3xl font-bold text-gray-800 text-center">Crear Cuenta</h2>
          </div>
          
          {/* Mensaje de éxito */}
          {success && (
            <div className="mb-4 px-4 py-3 rounded-lg bg-green-100 border border-green-200 text-green-700 text-sm">
              ¡Registro exitoso! Ahora puedes <Link to="/login" className="font-semibold underline">iniciar sesión</Link>.
            </div>
          )}

          {error && (
            <div className="mb-4 px-4 py-3 rounded-lg bg-red-100 border border-red-200 text-red-700 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-1">Nombre de Usuario</label>
                <input 
                  type="text" name="userName" value={formData.userName} onChange={handleChange}
                  placeholder="Usuario"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-400 transition"
                  required 
                />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-1">Email</label>
                <input 
                  type="email" name="email" value={formData.email} onChange={handleChange}
                  placeholder="correo@ejemplo.com"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-400 transition"
                  required 
                />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-1">Contraseña</label>
                <input 
                  type="password" name="password" value={formData.password} onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-400 transition"
                  required 
                />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-1">Nombres</label>
                <input 
                  type="text" name="firstNames" value={formData.firstNames} onChange={handleChange}
                  placeholder="Nombres"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-400 transition"
                  required 
                />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-1">Apellido Paterno</label>
                <input 
                  type="text" name="paternalLastName" value={formData.paternalLastName} onChange={handleChange}
                  placeholder="Apellido Paterno"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-400 transition"
                />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-1">Apellido Materno</label>
                <input 
                  type="text" name="maternalLastName" value={formData.maternalLastName} onChange={handleChange}
                  placeholder="Apellido Materno"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-400 transition"
                  required 
                />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-1">Fecha de Nacimiento</label>
                <input 
                  type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
                />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-1">Género</label>
                <input 
                  type="text" name="gender" value={formData.gender} onChange={handleChange}
                  placeholder="Masculino / Femenino"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg shadow-md transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Registrando...' : 'Crear Cuenta'}
            </button>
          </form>

          <div className="mt-6 text-center text-gray-500 text-sm">
            ¿Ya tienes una cuenta?{' '}
            <Link to="/login" className="text-emerald-600 hover:underline font-medium">
              Inicia sesión aquí
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;