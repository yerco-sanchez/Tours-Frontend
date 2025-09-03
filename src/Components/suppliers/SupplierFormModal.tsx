import React, { useState, useEffect } from 'react';
import type { Supplier, CreateSupplierDto, UpdateSupplierDto, SupplierType } from '../../Types/Suppliers.ts';

interface SupplierFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateSupplierDto | UpdateSupplierDto) => void;
  supplier?: Supplier | null;
  supplierTypes: SupplierType[];
  loading: boolean;
}

const SupplierFormModal: React.FC<SupplierFormModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  supplier,
  supplierTypes,
  loading
}) => {
  const [formData, setFormData] = useState({
    name: '',
    supplierTypeId: '',
    taxId: '',
    status: 'Active' as const
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (supplier) {
      setFormData({
        name: supplier.name,
        supplierTypeId: '', // We'll need to map this from supplierTypeName
        taxId: supplier.taxId,
        status: supplier.status
      });
    } else {
      setFormData({
        name: '',
        supplierTypeId: '',
        taxId: '',
        status: 'Active'
      });
    }
    setErrors({});
  }, [supplier, isOpen]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es requerido';
    }

    if (!formData.supplierTypeId) {
      newErrors.supplierTypeId = 'El tipo de proveedor es requerido';
    }

    if (!formData.taxId.trim()) {
      newErrors.taxId = 'El Tax ID es requerido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    const submitData = supplier 
      ? {
          id: supplier.id,
          name: formData.name,
          supplierTypeId: formData.supplierTypeId,
          taxId: formData.taxId,
          status: formData.status
        } as UpdateSupplierDto
      : {
          name: formData.name,
          supplierTypeId: formData.supplierTypeId,
          taxId: formData.taxId,
          status: formData.status
        } as CreateSupplierDto;

    onSubmit(submitData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              {supplier ? 'Editar Proveedor' : 'Nuevo Proveedor'}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-2xl"
            >
              ×
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nombre del Proveedor *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={`w-full px-3 py-2 border rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                  errors.name ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Ingrese el nombre del proveedor"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tipo de Proveedor *
              </label>
              <select
                value={formData.supplierTypeId}
                onChange={(e) => setFormData({ ...formData, supplierTypeId: e.target.value })}
                className={`w-full px-3 py-2 border rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                  errors.supplierTypeId ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">Seleccione un tipo...</option>
                {supplierTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.name}
                  </option>
                ))}
              </select>
              {errors.supplierTypeId && (
                <p className="text-red-500 text-sm mt-1">{errors.supplierTypeId}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tax ID *
              </label>
              <input
                type="text"
                value={formData.taxId}
                onChange={(e) => setFormData({ ...formData, taxId: e.target.value })}
                className={`w-full px-3 py-2 border rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                  errors.taxId ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Ej: 12345678-9"
              />
              {errors.taxId && (
                <p className="text-red-500 text-sm mt-1">{errors.taxId}</p>
              )}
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
                <option value="Suspended">Suspendido</option>
                <option value="PendingApproval">Pendiente de Aprobación</option>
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
                {loading ? 'Guardando...' : (supplier ? 'Actualizar' : 'Crear')}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SupplierFormModal;
