import React from 'react';
import type { Departure } from '../../Types/Departures';

interface DepartureCardProps {
  departure: Departure;
  onEdit: (departure: Departure) => void;
  onDelete: (departureId: string) => void;
}

const DepartureCard: React.FC<DepartureCardProps> = ({ departure, onEdit, onDelete }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available':
        return 'bg-green-100 text-green-800';
      case 'Full':
        return 'bg-red-100 text-red-800';
      case 'Cancelled':
        return 'bg-gray-100 text-gray-800';
      case 'InProgress':
        return 'bg-blue-100 text-blue-800';
      case 'Completed':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const totalReservations = departure.reservations.length;
  const totalPeople = departure.reservations.reduce((sum, res) => sum + res.peopleCount, 0);
  const occupancyRate = ((totalPeople / departure.maxCapacity) * 100).toFixed(1);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            {departure.serviceName}
          </h3>
          <p className="text-gray-600 mb-1">
            <span className="font-medium">Ubicación:</span> {departure.location}
          </p>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(departure.status)}`}>
          {departure.status}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-gray-600 mb-1">
            <span className="font-medium">Inicio:</span>
          </p>
          <p className="text-gray-800">{formatDate(departure.startDate)}</p>
        </div>
        <div>
          <p className="text-gray-600 mb-1">
            <span className="font-medium">Fin:</span>
          </p>
          <p className="text-gray-800">{formatDate(departure.endDate)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="text-center">
          <p className="text-2xl font-bold text-emerald-600">${departure.price}</p>
          <p className="text-sm text-gray-600">Precio por persona</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-blue-600">{totalPeople}/{departure.maxCapacity}</p>
          <p className="text-sm text-gray-600">Personas reservadas</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-orange-600">{occupancyRate}%</p>
          <p className="text-sm text-gray-600">Ocupación</p>
        </div>
      </div>

      <div className="border-t pt-4">
        <p className="text-gray-600 mb-2">
          <span className="font-medium">Reservas:</span> {totalReservations}
        </p>
        
        {departure.reservations.length > 0 && (
          <div className="max-h-32 overflow-y-auto">
            {departure.reservations.slice(0, 3).map((reservation) => (
              <div key={reservation.reservationId} className="flex justify-between items-center py-1 text-sm">
                <span className="text-gray-700">{reservation.customerFullName}</span>
                <span className="text-gray-500">{reservation.peopleCount} personas</span>
              </div>
            ))}
            {departure.reservations.length > 3 && (
              <p className="text-sm text-gray-500 italic">
                +{departure.reservations.length - 3} reservas más
              </p>
            )}
          </div>
        )}
      </div>

      <div className="flex justify-end space-x-2 mt-4 pt-4 border-t">
        <button
          onClick={() => onEdit(departure)}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm"
        >
          Editar
        </button>
        <button
          onClick={() => onDelete(departure.departureId)}
          className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors text-sm"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
};

export default DepartureCard;
