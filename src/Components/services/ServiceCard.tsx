import React from "react";
import { Trash2, Edit, Image as ImageIcon, Tag, Globe, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { ServiceAllDataDto } from "../../Types/Services";

interface ServiceCardProps {
  service: ServiceAllDataDto;
  onEdit: (service: ServiceAllDataDto) => void;
  onDelete: (id: string) => void;
  onGallery: (service: ServiceAllDataDto) => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, onEdit, onDelete, onGallery }) => {
  const navigate = useNavigate();

  const handleManageDepartures = () => {
    navigate(`/ManageDeparturesPage/${service.id}`);
  };

  return (
  <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 flex flex-col h-full">
    <div className="flex-grow">
      <h3 className="text-xl font-bold mb-2">{service.name}</h3>
      <div className="flex items-center space-x-2 text-gray-600 mb-2">
        <Tag className="w-4 h-4" />
        <span>{service.tourServiceType}</span>
      </div>
      <div className="flex items-center space-x-2 text-gray-600 mb-2">
        <Globe className="w-4 h-4" />
        <span>{service.location}</span>
      </div>
      <p className="text-gray-600 truncate">{service.description || "Sin descripción"}</p>
    </div>
    <div className="mt-4 flex flex-wrap gap-2">
      <button
        className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm transition-colors"
        onClick={() => onEdit(service)}
      >
        <Edit className="w-4 h-4" /> <span>Editar</span>
      </button>
      <button
        className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm transition-colors"
        onClick={() => onDelete(service.id)}
      >
        <Trash2 className="w-4 h-4" /> <span>Eliminar</span>
      </button>
      <button
        className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm transition-colors"
        onClick={() => onGallery(service)}
      >
        <ImageIcon className="w-4 h-4" /> <span>Galería</span>
      </button>
      <button
        className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm transition-colors"
        onClick={handleManageDepartures}
      >
        <Calendar className="w-4 h-4" /> <span>Salidas</span>
      </button>
    </div>
  </div>
  );
};

export default ServiceCard;
