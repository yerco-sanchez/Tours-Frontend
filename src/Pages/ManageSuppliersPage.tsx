import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFetchSuppliers } from '../Hooks/suppliers/useFetchSuppliers';
import { useCreateSupplier } from '../Hooks/suppliers/useCreateSupplier';
import { useUpdateSupplier } from '../Hooks/suppliers/useUpdateSupplier';
import { useDeleteSupplier } from '../Hooks/suppliers/useDeleteSupplier';
import { useFetchSupplierTypes } from '../Hooks/suppliers/useFetchSupplierTypes';
import SupplierCard from '../Components/suppliers/SupplierCard';
import SupplierFormModal from '../Components/suppliers/SupplierFormModal';
import type { Supplier, CreateSupplierDto, UpdateSupplierDto } from '../Types/Suppliers.ts';

const ManageSuppliersPage: React.FC = () => {
  const navigate = useNavigate();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);

  const { suppliers, loading: fetchLoading, error: fetchError, refreshSuppliers } = useFetchSuppliers();
  const { createSupplier, loading: createLoading, error: createError } = useCreateSupplier();
  const { updateSupplier, loading: updateLoading, error: updateError } = useUpdateSupplier();
  const { deleteSupplier, loading: deleteLoading, error: deleteError } = useDeleteSupplier();
  const { types: supplierTypes, loading: typesLoading } = useFetchSupplierTypes();

  const handleCreateSupplier = async (data: CreateSupplierDto) => {
    const result = await createSupplier(data);
    if (result) {
      setIsModalOpen(false);
      refreshSuppliers();
    }
  };

  const handleUpdateSupplier = async (data: UpdateSupplierDto) => {
    const result = await updateSupplier(data);
    if (result) {
      setIsModalOpen(false);
      setEditingSupplier(null);
      refreshSuppliers();
    }
  };

  const handleDeleteSupplier = async (supplierId: string) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este proveedor?')) {
      const success = await deleteSupplier(supplierId);
      if (success) {
        refreshSuppliers();
      }
    }
  };

  const handleEditSupplier = (supplier: Supplier) => {
    setEditingSupplier(supplier);
    setIsModalOpen(true);
  };

  const handleManageContacts = (supplier: Supplier) => {
    navigate(`/ManageSupplierContactsPage/${supplier.id}`);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingSupplier(null);
  };

  const handleSubmit = (data: CreateSupplierDto | UpdateSupplierDto) => {
    if (editingSupplier) {
      handleUpdateSupplier(data as UpdateSupplierDto);
    } else {
      handleCreateSupplier(data as CreateSupplierDto);
    }
  };

  const getStatusStats = () => {
    const stats = {
      total: suppliers.length,
      active: suppliers.filter(s => s.status === 'Active').length,
      inactive: suppliers.filter(s => s.status === 'Inactive').length,
      suspended: suppliers.filter(s => s.status === 'Suspended').length,
      pending: suppliers.filter(s => s.status === 'PendingApproval').length
    };
    return stats;
  };

  const stats = getStatusStats();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                Gestión de Proveedores
              </h1>
              <p className="text-gray-600">
                Administra los proveedores de servicios turísticos
              </p>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-colors flex items-center space-x-2"
            >
              <span>+</span>
              <span>Nuevo Proveedor</span>
            </button>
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
              <p className="text-gray-600">Cargando proveedores...</p>
            </div>
          </div>
        )}

        {/* Content */}
        {!fetchLoading && (
          <>
            {/* Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Total</h3>
                <p className="text-3xl font-bold text-emerald-600">{stats.total}</p>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Activos</h3>
                <p className="text-3xl font-bold text-green-600">{stats.active}</p>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Inactivos</h3>
                <p className="text-3xl font-bold text-gray-600">{stats.inactive}</p>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Suspendidos</h3>
                <p className="text-3xl font-bold text-red-600">{stats.suspended}</p>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Pendientes</h3>
                <p className="text-3xl font-bold text-yellow-600">{stats.pending}</p>
              </div>
            </div>

            {/* Suppliers List */}
            {suppliers.length === 0 ? (
              <div className="bg-white rounded-lg shadow p-12 text-center">
                <div className="text-gray-400 mb-4">
                  <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No hay proveedores registrados</h3>
                <p className="text-gray-500 mb-4">
                  Comienza creando el primer proveedor.
                </p>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="px-4 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-colors"
                >
                  Crear Primer Proveedor
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {suppliers.map((supplier) => (
                  <SupplierCard
                    key={supplier.id}
                    supplier={supplier}
                    onEdit={handleEditSupplier}
                    onDelete={handleDeleteSupplier}
                    onManageContacts={handleManageContacts}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Modal */}
      <SupplierFormModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
        supplier={editingSupplier}
        supplierTypes={supplierTypes}
        loading={createLoading || updateLoading || typesLoading}
      />
    </div>
  );
};

export default ManageSuppliersPage;
