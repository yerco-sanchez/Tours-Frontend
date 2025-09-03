import React from "react";
import type { ServiceAllDataDto } from "../Types/Services";
import Card from "../ui/Card";
import Button from "../ui/Button";

interface ServiceCardProps {
  service: ServiceAllDataDto;
  onEdit: () => void;
  onDelete: () => void;
  onViewPhotos: () => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  onEdit,
  onDelete,
  onViewPhotos,
}) => {
  return (
    <Card className="flex flex-col justify-between">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">{service.name}</h2>
        <p className="text-gray-600 text-sm">{service.description}</p>
        <p className="mt-2 text-gray-800 text-sm">
          <span className="font-medium">Proveedor:</span> {service.supplierName}
        </p>
        <p className="text-gray-800 text-sm">
          <span className="font-medium">Tipo:</span> {service.serviceTypeName}
        </p>
      </div>

      <div className="flex gap-2 mt-4">
        <Button className="bg-emerald-600 hover:bg-emerald-700 text-white transition-colors" onClick={onEdit}>
          Editar
        </Button>
        <Button className="bg-red-600 hover:bg-red-700 text-white transition-colors" onClick={onDelete}>
          Eliminar
        </Button>
        <Button className="bg-emerald-600 hover:bg-emerald-700 text-white transition-colors" onClick={onViewPhotos}>
          Ver Fotos
        </Button>
      </div>
    </Card>
  );
};

export default ServiceCard;
