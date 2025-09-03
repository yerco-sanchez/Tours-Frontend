import React, { useState, useEffect } from 'react';
import type { Departure, CreateDepartureDto, UpdateDepartureDto, SubDepartureDto } from '../../Types/Departures';

interface DepartureFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateDepartureDto | UpdateDepartureDto) => void;
  departure?: Departure | null;
  serviceId: string;
  loading: boolean;
}

const DepartureFormModal: React.FC<DepartureFormModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  departure,
  serviceId,
  loading
}) => {
  const [formData, setFormData] = useState({
    startDate: '',
    endDate: '',
    maxCapacity: 1,
    price: 0,
    status: 'Available' as const,
    subDepartures: [] as SubDepartureDto[]
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (departure) {
      setFormData({
        startDate: departure.startDate.slice(0, 16), // Format for datetime-local input
        endDate: departure.endDate.slice(0, 16),
        maxCapacity: departure.maxCapacity,
        price: departure.price,
        status: departure.status,
        subDepartures: []
      });
    } else {
      setFormData({
        startDate: '',
        endDate: '',
        maxCapacity: 1,
        price: 0,
        status: 'Available',
        subDepartures: []
      });
    }
    setErrors({});
  }, [departure, isOpen]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.startDate) {
      newErrors.startDate = 'La fecha de inicio es requerida';
    } else if (new Date(formData.startDate) <= new Date()) {
      newErrors.startDate = 'La fecha de inicio debe ser futura';
    }

    if (!formData.endDate) {
      newErrors.endDate = 'La fecha de fin es requerida';
    } else if (new Date(formData.endDate) <= new Date(formData.startDate)) {
      newErrors.endDate = 'La fecha de fin debe ser posterior a la fecha de inicio';
    }

    if (formData.maxCapacity < 1) {
      newErrors.maxCapacity = 'La capacidad debe ser al menos 1';
    }

    if (formData.price < 0) {
      newErrors.price = 'El precio no puede ser negativo';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    const submitData = departure 
      ? {
          departureId: departure.departureId,
          startDate: new Date(formData.startDate).toISOString(),
          endDate: new Date(formData.endDate).toISOString(),
          maxCapacity: formData.maxCapacity,
          price: formData.price,
          status: formData.status,
          subDepartures: formData.subDepartures
        } as UpdateDepartureDto
      : {
          tourServiceId: serviceId,
          startDate: new Date(formData.startDate).toISOString(),
          endDate: new Date(formData.endDate).toISOString(),
          maxCapacity: formData.maxCapacity,
          price: formData.price,
          subDepartures: formData.subDepartures
        } as CreateDepartureDto;

    onSubmit(submitData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              {departure ? 'Editar Salida' : 'Nueva Salida'}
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
                Fecha de Inicio *
              </label>
              <input
                type="datetime-local"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                className={`w-full px-3 py-2 border rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                  errors.startDate ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.startDate && (
                <p className="text-red-500 text-sm mt-1">{errors.startDate}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Fecha de Fin *
              </label>
              <input
                type="datetime-local"
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                className={`w-full px-3 py-2 border rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                  errors.endDate ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.endDate && (
                <p className="text-red-500 text-sm mt-1">{errors.endDate}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Capacidad Máxima *
              </label>
              <input
                type="number"
                min="1"
                value={formData.maxCapacity}
                onChange={(e) => setFormData({ ...formData, maxCapacity: parseInt(e.target.value) || 1 })}
                className={`w-full px-3 py-2 border rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                  errors.maxCapacity ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.maxCapacity && (
                <p className="text-red-500 text-sm mt-1">{errors.maxCapacity}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Precio por Persona *
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-gray-500">$</span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                  className={`w-full pl-8 pr-3 py-2 border rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                    errors.price ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
              </div>
              {errors.price && (
                <p className="text-red-500 text-sm mt-1">{errors.price}</p>
              )}
            </div>

            {departure && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Estado
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="Available">Disponible</option>
                  <option value="Full">Completo</option>
                  <option value="Cancelled">Cancelado</option>
                  <option value="InProgress">En Progreso</option>
                  <option value="Completed">Completado</option>
                </select>
              </div>
            )}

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
                {loading ? 'Guardando...' : (departure ? 'Actualizar' : 'Crear')}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DepartureFormModal;
