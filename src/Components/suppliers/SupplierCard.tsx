import React from 'react';
import { Users, Building2, MapPin, Calendar, Edit, Trash2 } from 'lucide-react';
import type { Supplier } from '../../Types/Suppliers.ts';

interface SupplierCardProps {
  supplier: Supplier;
  onEdit: (supplier: Supplier) => void;
  onDelete: (supplierId: string) => void;
  onManageContacts: (supplier: Supplier) => void;
}

const SupplierCard: React.FC<SupplierCardProps> = ({ supplier, onEdit, onDelete, onManageContacts }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800';
      case 'Inactive':
        return 'bg-gray-100 text-gray-800';
      case 'Suspended':
        return 'bg-red-100 text-red-800';
      case 'PendingApproval':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'Active':
        return 'Activo';
      case 'Inactive':
        return 'Inactivo';
      case 'Suspended':
        return 'Suspendido';
      case 'PendingApproval':
        return 'Pendiente';
      default:
        return status;
    }
  };

  const activeContacts = supplier.contacts.filter(contact => contact.status === 'Active');
  const activeServices = supplier.services.length;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            {supplier.name}
          </h3>
          <div className="flex items-center space-x-2 text-gray-600 mb-1">
            <Building2 className="w-4 h-4" />
            <span className="text-sm">{supplier.supplierTypeName}</span>
          </div>
          <p className="text-gray-600 text-sm mb-2">
            <span className="font-medium">Tax ID:</span> {supplier.taxId}
          </p>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(supplier.status)}`}>
          {getStatusText(supplier.status)}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 text-blue-600 mb-1">
            <Users className="w-5 h-5" />
            <span className="text-lg font-bold">{activeContacts.length}</span>
          </div>
          <p className="text-sm text-gray-600">Contactos Activos</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 text-emerald-600 mb-1">
            <Calendar className="w-5 h-5" />
            <span className="text-lg font-bold">{activeServices}</span>
          </div>
          <p className="text-sm text-gray-600">Servicios</p>
        </div>
      </div>

      {activeContacts.length > 0 && (
        <div className="border-t pt-4 mb-4">
          <p className="text-gray-600 mb-2 text-sm font-medium">
            Contactos principales:
          </p>
          <div className="space-y-1">
            {activeContacts.slice(0, 2).map((contact) => (
              <div key={contact.id} className="flex justify-between items-center text-sm">
                <span className="text-gray-700">{contact.personFullName}</span>
                <span className={`px-2 py-1 rounded text-xs ${
                  contact.position === 'Encargado' 
                    ? 'bg-blue-100 text-blue-800' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {contact.position}
                </span>
              </div>
            ))}
            {activeContacts.length > 2 && (
              <p className="text-sm text-gray-500 italic">
                +{activeContacts.length - 2} contactos más
              </p>
            )}
          </div>
        </div>
      )}

      <div className="flex justify-end space-x-2 pt-4 border-t">
        <button
          onClick={() => onManageContacts(supplier)}
          className="px-3 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors text-sm flex items-center space-x-1"
        >
          <Users className="w-4 h-4" />
          <span>Contactos</span>
        </button>
        <button
          onClick={() => onEdit(supplier)}
          className="px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm flex items-center space-x-1"
        >
          <Edit className="w-4 h-4" />
          <span>Editar</span>
        </button>
        <button
          onClick={() => onDelete(supplier.id)}
          className="px-3 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors text-sm flex items-center space-x-1"
        >
          <Trash2 className="w-4 h-4" />
          <span>Eliminar</span>
        </button>
      </div>
    </div>
  );
};

export default SupplierCard;
