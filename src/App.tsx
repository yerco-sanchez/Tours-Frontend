import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import LoginPage from './Pages/LoginPage';
import Dashboard from './Pages/Dashboard';
import RegisterPage from './Pages/RegisterPage';
import TourServicesListPage from './Pages/TourServicesListPage';
import AppLayout from './Components/AppLayout';
import ProtectedRoute from './Components/ProtectedRoute';
import UserManagementPage from './Pages/UserManagementPage';
import ManageServicesPage from './Pages/ManageServicesPage';
import ManageDeparturesPage from './Pages/ManageDeparturesPage';
import LandingPage from './Pages/LandingPage';
import ProfilePage from './Pages/ProfilePage';
import ManageSuppliersPage from './Pages/ManageSuppliersPage';
import ManageSupplierContactsPage from './Pages/ManageSupplierContactsPage';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      {/* El AppLayout ahora envuelve a todas las rutas para que el Navbar sea universal */}
      <AppLayout>
        <Routes>
          {/* Rutas Públicas (accesibles sin iniciar sesión) */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/services" element={<TourServicesListPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/profile" element={<ProfilePage />} /> 
          {/* Rutas Privadas (solo accesibles con sesión iniciada) */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/ManageServicesPage"
            element={
              <ProtectedRoute>
                <ManageServicesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/ManageSuppliersPage"
            element={
              <ProtectedRoute>
                <ManageSuppliersPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/ManageSupplierContactsPage/:supplierId"
            element={
              <ProtectedRoute>
                <ManageSupplierContactsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/ManageDeparturesPage/:serviceId"
            element={
              <ProtectedRoute>
                <ManageDeparturesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/UserManagementPage"
            element={
              <ProtectedRoute>
                <UserManagementPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </AppLayout>
    </BrowserRouter>
  );
};

export default App;