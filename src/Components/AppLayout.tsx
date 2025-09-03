import React from 'react';
import type { ReactNode } from 'react';
import Navbar from './Navbar'; 

interface AppLayoutProps {
  children?: ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* El Navbar ahora es de ancho completo */}
      <Navbar />
      
      {/* El contenido de la página se renderiza aquí, con su propio contenedor */}
      <main className="flex-grow">
        {children}
      </main>
    </div>
  );
};

export default AppLayout;