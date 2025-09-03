import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useFetchDepartures } from '../Hooks/departures/useFetchDepartures';
import { useCreateDeparture } from '../Hooks/departures/useCreateDeparture';
import { useUpdateDeparture } from '../Hooks/departures/useUpdateDeparture';
import { useDeleteDeparture } from '../Hooks/departures/useDeleteDeparture';
import DepartureCard from '../Components/departures/DepartureCard';
import DepartureFormModal from '../Components/departures/DepartureFormModal';
import type { Departure, CreateDepartureDto, UpdateDepartureDto } from '../Types/Departures';

const ManageDeparturesPage: React.FC = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const navigate = useNavigate();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDeparture, setEditingDeparture] = useState<Departure | null>(null);

  const { departures, loading: fetchLoading, error: fetchError, refreshDepartures } = useFetchDepartures(serviceId || '');
  const { createDeparture, loading: createLoading, error: createError } = useCreateDeparture();
  const { updateDeparture, loading: updateLoading, error: updateError } = useUpdateDeparture();
  const { deleteDeparture, loading: deleteLoading, error: deleteError } = useDeleteDeparture();

  const handleCreateDeparture = async (data: CreateDepartureDto) => {
    const result = await createDeparture(data);
    if (result) {
      setIsModalOpen(false);
      refreshDepartures();
    }
  };

  const handleUpdateDeparture = async (data: UpdateDepartureDto) => {
    const result = await updateDeparture(data);
    if (result) {
      setIsModalOpen(false);
      setEditingDeparture(null);
      refreshDepartures();
    }
  };

  const handleDeleteDeparture = async (departureId: string) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta salida?')) {
      const success = await deleteDeparture(departureId);
      if (success) {
        refreshDepartures();
      }
    }
  };

  const handleEditDeparture = (departure: Departure) => {
    setEditingDeparture(departure);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingDeparture(null);
  };

  const handleSubmit = (data: CreateDepartureDto | UpdateDepartureDto) => {
    if (editingDeparture) {
      handleUpdateDeparture(data as UpdateDepartureDto);
    } else {
      handleCreateDeparture(data as CreateDepartureDto);
    }
  };

  if (!serviceId) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">ID de Servicio no válido</h1>
          <button
            onClick={() => navigate('/ManageServicesPage')}
            className="px-4 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-colors"
          >
            Volver a Servicios
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                Gestión de Salidas
              </h1>
              <p className="text-gray-600">
                Administra las salidas programadas para este servicio
              </p>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => navigate('/ManageServicesPage')}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
              >
                Volver a Servicios
              </button>
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-4 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-colors flex items-center space-x-2"
              >
                <span>+</span>
                <span>Nueva Salida</span>
              </button>
            </div>
          </div>

          {/* Error Messages */}
          {(fetchError || createError || updateError || deleteError) && (
            <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-4">
              <p className="text-red-800">
                {fetchError || createError || updateError || deleteError}
              </p>
            </div>
          )}
        </div>

        {/* Loading State */}
        {fetchLoading && (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Cargando salidas...</p>
            </div>
          </div>
        )}

        {/* Content */}
        {!fetchLoading && (
          <>
            {/* Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Total Salidas</h3>
                <p className="text-3xl font-bold text-emerald-600">{departures.length}</p>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Disponibles</h3>
                <p className="text-3xl font-bold text-green-600">
                  {departures.filter(d => d.status === 'Available').length}
                </p>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Completas</h3>
                <p className="text-3xl font-bold text-red-600">
                  {departures.filter(d => d.status === 'Full').length}
                </p>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">En Progreso</h3>
                <p className="text-3xl font-bold text-blue-600">
                  {departures.filter(d => d.status === 'InProgress').length}
                </p>
              </div>
            </div>

            {/* Departures List */}
            {departures.length === 0 ? (
              <div className="bg-white rounded-lg shadow p-12 text-center">
                <div className="text-gray-400 mb-4">
                  <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No hay salidas programadas</h3>
                <p className="text-gray-500 mb-4">
                  Comienza creando la primera salida para este servicio.
                </p>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="px-4 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-colors"
                >
                  Crear Primera Salida
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {departures.map((departure) => (
                  <DepartureCard
                    key={departure.departureId}
                    departure={departure}
                    onEdit={handleEditDeparture}
                    onDelete={handleDeleteDeparture}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Modal */}
      <DepartureFormModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
        departure={editingDeparture}
        serviceId={serviceId}
        loading={createLoading || updateLoading}
      />
    </div>
  );
};

export default ManageDeparturesPage;
