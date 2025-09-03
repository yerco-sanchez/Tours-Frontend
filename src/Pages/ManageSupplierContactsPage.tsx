import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useFetchSuppliers } from '../Hooks/suppliers/useFetchSuppliers';
import { useCreateSupplierContact } from '../Hooks/suppliers/useCreateSupplierContact';
import { useUpdateSupplierContact } from '../Hooks/suppliers/useUpdateSupplierContact';
import { useDeleteSupplierContact } from '../Hooks/suppliers/useDeleteSupplierContact';
import { useFetchPersons } from '../Hooks/suppliers/useFetchPersons';
import type { Supplier, SupplierContact, CreateSupplierContactDto, UpdateSupplierContactDto, Person } from '../Types/Suppliers.ts';

const ManageSupplierContactsPage: React.FC = () => {
  const { supplierId } = useParams<{ supplierId: string }>();
  const navigate = useNavigate();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<SupplierContact | null>(null);
  const [currentSupplier, setCurrentSupplier] = useState<Supplier | null>(null);

  const { suppliers, loading: fetchLoading, error: fetchError, refreshSuppliers } = useFetchSuppliers();
  const { createSupplierContact, loading: createLoading, error: createError } = useCreateSupplierContact();
  const { updateSupplierContact, loading: updateLoading, error: updateError } = useUpdateSupplierContact();
  const { deleteSupplierContact, loading: deleteLoading, error: deleteError } = useDeleteSupplierContact();
  const { persons, loading: personsLoading } = useFetchPersons();

  useEffect(() => {
    if (supplierId && suppliers.length > 0) {
      const supplier = suppliers.find(s => s.id === supplierId);
      setCurrentSupplier(supplier || null);
    }
  }, [supplierId, suppliers]);

  const handleCreateContact = async (data: CreateSupplierContactDto) => {
    const result = await createSupplierContact(data);
    if (result) {
      setIsModalOpen(false);
      refreshSuppliers();
    }
  };

  const handleUpdateContact = async (data: UpdateSupplierContactDto) => {
    const result = await updateSupplierContact(data);
    if (result) {
      setIsModalOpen(false);
      setEditingContact(null);
      refreshSuppliers();
    }
  };

  const handleDeleteContact = async (contactId: string) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este contacto?')) {
      const success = await deleteSupplierContact(contactId);
      if (success) {
        refreshSuppliers();
      }
    }
  };

  const handleEditContact = (contact: SupplierContact) => {
    setEditingContact(contact);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingContact(null);
  };

  const handleSubmit = (data: CreateSupplierContactDto | UpdateSupplierContactDto) => {
    if (editingContact) {
      handleUpdateContact(data as UpdateSupplierContactDto);
    } else {
      handleCreateContact(data as CreateSupplierContactDto);
    }
  };

  // Filter out persons that are already contacts of this supplier
  const availablePersons = persons.filter(person => 
    !currentSupplier?.contacts.some(contact => contact.personId === person.id)
  );

  if (!supplierId) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">ID de Proveedor no válido</h1>
          <button
            onClick={() => navigate('/ManageSuppliersPage')}
            className="px-4 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-colors"
          >
            Volver a Proveedores
          </button>
        </div>
      </div>
    );
  }

  if (!currentSupplier) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando proveedor...</p>
        </div>
      </div>
    );
  }

  const activeContacts = currentSupplier.contacts.filter(contact => contact.status === 'Active');
  const inactiveContacts = currentSupplier.contacts.filter(contact => contact.status === 'Inactive');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                Contactos de {currentSupplier.name}
              </h1>
              <p className="text-gray-600">
                Administra los contactos asociados a este proveedor
              </p>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => navigate('/ManageSuppliersPage')}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
              >
                Volver a Proveedores
              </button>
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-4 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-colors flex items-center space-x-2"
              >
                <span>+</span>
                <span>Nuevo Contacto</span>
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
              <p className="text-gray-600">Cargando contactos...</p>
            </div>
          </div>
        )}

        {/* Content */}
        {!fetchLoading && (
          <>
            {/* Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Total Contactos</h3>
                <p className="text-3xl font-bold text-emerald-600">{currentSupplier.contacts.length}</p>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Activos</h3>
                <p className="text-3xl font-bold text-green-600">{activeContacts.length}</p>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Inactivos</h3>
                <p className="text-3xl font-bold text-gray-600">{inactiveContacts.length}</p>
              </div>
            </div>

            {/* Contacts List */}
            {currentSupplier.contacts.length === 0 ? (
              <div className="bg-white rounded-lg shadow p-12 text-center">
                <div className="text-gray-400 mb-4">
                  <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No hay contactos registrados</h3>
                <p className="text-gray-500 mb-4">
                  Comienza agregando el primer contacto para este proveedor.
                </p>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="px-4 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-colors"
                >
                  Agregar Primer Contacto
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {currentSupplier.contacts.map((contact) => (
                  <div key={contact.id} className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">
                          {contact.personFullName}
                        </h3>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          contact.position === 'Encargado' 
                            ? 'bg-blue-100 text-blue-800' 
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {contact.position}
                        </span>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        contact.status === 'Active' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {contact.status === 'Active' ? 'Activo' : 'Inactivo'}
                      </span>
                    </div>

                    <div className="flex justify-end space-x-2 pt-4 border-t">
                      <button
                        onClick={() => handleEditContact(contact)}
                        className="px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleDeleteContact(contact.id)}
                        className="px-3 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors text-sm"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Contact Form Modal */}
      <ContactFormModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
        contact={editingContact}
        supplierId={supplierId}
        availablePersons={availablePersons}
        loading={createLoading || updateLoading || personsLoading}
      />
    </div>
  );
};

// Contact Form Modal Component
interface ContactFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateSupplierContactDto | UpdateSupplierContactDto) => void;
  contact?: SupplierContact | null;
  supplierId: string;
  availablePersons: Person[];
  loading: boolean;
}

const ContactFormModal: React.FC<ContactFormModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  contact,
  supplierId,
  availablePersons,
  loading
}) => {
  const [formData, setFormData] = useState({
    personId: '',
    position: 'Contacto' as const,
    status: 'Active' as const
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (contact) {
      setFormData({
        personId: contact.personId,
        position: contact.position,
        status: contact.status
      });
    } else {
      setFormData({
        personId: '',
        position: 'Contacto',
        status: 'Active'
      });
    }
    setErrors({});
  }, [contact, isOpen]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!contact && !formData.personId) {
      newErrors.personId = 'La persona es requerida';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    const submitData = contact 
      ? {
          id: contact.id,
          position: formData.position,
          status: formData.status
        } as UpdateSupplierContactDto
      : {
          supplierId,
          personId: formData.personId,
          position: formData.position,
          status: formData.status
        } as CreateSupplierContactDto;

    onSubmit(submitData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              {contact ? 'Editar Contacto' : 'Nuevo Contacto'}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-2xl"
            >
              ×
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!contact && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Persona *
                </label>
                <select
                  value={formData.personId}
                  onChange={(e) => setFormData({ ...formData, personId: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                    errors.personId ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Seleccione una persona...</option>
                  {availablePersons.map((person) => (
                    <option key={person.id} value={person.id}>
                      {person.fullName}
                    </option>
                  ))}
                </select>
                {errors.personId && (
                  <p className="text-red-500 text-sm mt-1">{errors.personId}</p>
                )}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Posición
              </label>
              <select
                value={formData.position}
                onChange={(e) => setFormData({ ...formData, position: e.target.value as any })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="Contacto">Contacto</option>
                <option value="Encargado">Encargado</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Estado
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="Active">Activo</option>
                <option value="Inactive">Inactivo</option>
              </select>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                disabled={loading}
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-colors disabled:opacity-50"
              >
                {loading ? 'Guardando...' : (contact ? 'Actualizar' : 'Crear')}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ManageSupplierContactsPage;
